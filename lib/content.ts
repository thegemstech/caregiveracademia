import "server-only";
import { cache } from "react";
import * as original from "@/content";
import {
  cmsFooter,
  cmsList,
  cmsMenus,
  cmsPage,
  cmsPost,
  cmsSettings,
  connected,
  type CmsMenuItem,
} from "./cms";
import { brief, readCourse, type CourseSource } from "./courses";
import { showDrafts } from "./flags";
import { parse } from "./parse";
import { items, sections, slugify, words, type Rich } from "./rich";
import { withHelpers, type NavItem, type SiteData } from "./site";

type Source = {
  title: string;
  html: string;
  seoTitle?: string;
  seoDesc?: string;
};
type PostSource = Source & { slug: string; excerpt: string; image: string };

const readPage = cache(async (slug: string): Promise<Source | undefined> => {
  if (!connected) return original.pages.find((p) => p.slug === slug);
  const page = await cmsPage(slug);
  return (
    page && {
      title: page.title,
      html: page.content,
      seoTitle: page.seoTitle || undefined,
      seoDesc: page.seoDesc || undefined,
    }
  );
});
const readPosts = cache(
  async (category: "courses" | "team" | "guides"): Promise<PostSource[]> => {
    if (!connected)
      return original[category].filter((p) => !p.draft || showDrafts);
    const list = await cmsList(category);
    const posts = await Promise.all(
      list.map(async ({ slug, excerpt, featuredImage }) => {
        const post = await cmsPost(slug);
        return (
          post && {
            slug,
            title: post.title,
            html: post.content,
            excerpt: post.excerpt || excerpt || "",
            image: post.featuredImage || featuredImage || "",
            seoTitle: post.seoTitle || undefined,
            seoDesc: post.seoDesc || undefined,
          }
        );
      }),
    );
    return posts.filter((p) => !!p);
  },
);

/** Phone numbers and addresses come from Theme & Layout. The rest is a page. */
const readDetails = cache(async () => {
  const [page, settings] = await Promise.all([
    readPage("site-details"),
    connected ? cmsSettings() : original.settings,
  ]);
  if (!page)
    throw new Error(
      'Publish the "Site details" page in the CMS (site-details).',
    );
  const found = Object.fromEntries(
    items(parse(page.html)).map((i) => [slugify(i.title), words(i.body)]),
  );
  const need = (label: string, value?: string | null) => {
    if (!value?.trim()) throw new Error('The CMS has no "' + label + '" yet.');
    return value.trim();
  };
  const own = (label: string) => need(label, found[slugify(label)]);
  return {
    year: own("Course fee year"),
    branch: {
      name: settings.siteName || original.settings.siteName,
      admissions: need("Phone number", settings.phoneNumber),
      email: need("Email", settings.email),
      address: need("Address", settings.address),
      support: own("Student support phone"),
      hours: own("Opening hours"),
      closed: own("Closed"),
      operator: own("Operated by"),
      map: own("Map link"),
      portal: own("Admission portal link"),
      verify: own("Certificate check link"),
    },
  };
});
/** Replaces {phone}, {year} and the other shared details in page text. */
async function fill(text: string, html = false) {
  const { year, branch } = await readDetails();
  const values: Record<string, string> = {
    ...branch,
    year,
    phone: branch.admissions,
  };
  return text.replace(/\{(\w+)\}|%7B(\w+)%7D/gi, (all, a, b) => {
    const value = values[(a || b).toLowerCase()];
    if (value === undefined) return all;
    return html
      ? value
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/"/g, "&quot;")
      : value;
  });
}

const readCourses = cache(async () => {
  const posts = await readPosts("courses");
  if (!posts.length) throw new Error("The CMS has no published courses.");
  return Promise.all(
    posts.map(async ({ html, ...post }) => {
      const source: CourseSource = {
        ...post,
        body: parse(await fill(html, true)),
      };
      return readCourse(source);
    }),
  );
});
type Link = { name: string; path: string };
/** "/" links work with or without the site's own address in front. */
const local = (url: string) =>
  url
    .trim()
    .replace(/^https?:\/\/butwal\.caregiveracademia\.com(?=\/|$)/i, "") || "/";
const link = (item: { label: string; url: string }): Link => ({
  name: item.label,
  path: local(item.url),
});
function tree(rows: CmsMenuItem[]) {
  const under = (id: number | null) =>
    rows.filter((r) => r.parentId === id).sort((a, b) => a.order - b.order);
  return under(null).map((r) => ({ ...r, children: under(r.id) }));
}
async function readMenus() {
  if (!connected) {
    const menu = (place: string) =>
      original.menus.find((m) => m.location === place)!.items;
    return {
      header: menu("HEADER"),
      legal: menu("LEGAL"),
      footer: original.footer,
    };
  }
  const [menus, footer] = await Promise.all([cmsMenus(), cmsFooter()]);
  const column = footer?.content?.sections?.find(
    (s) => s.type === "links" && s.items?.length,
  );
  return {
    header: tree(menus.header || []),
    legal: tree(menus.legal || []),
    footer: {
      heading: column?.heading || column?.title || original.footer.heading,
      links: (column?.items || []).map((i) => ({
        label: i.label,
        url: i.href,
      })),
      copyright: footer?.copyrightText || "",
    },
  };
}

const readSite = cache(async (): Promise<SiteData> => {
  const [details, courses, team, guides, menus] = await Promise.all([
    readDetails(),
    readCourses(),
    readPosts("team"),
    readPosts("guides"),
    readMenus(),
  ]);
  // The guides page has nothing to show until a guide is published.
  const live = (l: Link) =>
    guides.length > 0 || l.path.replace(/\/$/, "") !== "/guides";
  const nav = menus.header.map((item): NavItem => {
    const own = link(item);
    const links = (item.children || []).map(link).filter(live);
    if (own.path.replace(/\/$/, "") === "/courses")
      links.push(
        ...courses.map((c) => ({ name: c.title, path: "/courses/" + c.slug })),
      );
    const path = live(own) ? own.path : links[0]?.path || "/";
    return { name: own.name, path, ...(links.length && { links }) };
  });
  return {
    ...details,
    courses: courses.map(brief),
    team: team.map((p) => ({
      slug: p.slug,
      name: p.title,
      role: p.excerpt,
      image: p.image,
      bio: parse(p.html),
    })),
    nav,
    legal: menus.legal.map(link),
    footer: {
      heading: menus.footer.heading,
      links: menus.footer.links.map(link).filter(live),
      credit: menus.footer.copyright,
    },
  };
});
/** For the browser: the shared team card only shows the lead trainer. */
export const getSiteData = cache(async (): Promise<SiteData> => {
  const site = await readSite();
  return { ...site, team: site.team.slice(0, 1) };
});
export const getCourse = cache(async (slug: string) =>
  (await readCourses()).find((c) => c.slug === slug),
);
export const getSite = cache(async () => withHelpers(await readSite()));

/** A page, split at its headings. Undefined when it is not published. */
export const getPage = cache(async (slug: string) => {
  const page = await readPage(slug);
  if (!page) return undefined;
  const body = parse(await fill(page.html, true));
  const head = body.find((n) => typeof n !== "string" && n.tag === "h1");
  const doc = sections(body.filter((n) => n !== head));
  return {
    title: (head && words([head])) || page.title,
    name: page.title,
    lead: doc.lead as Rich[],
    sections: doc.sections,
    seoTitle: await fill(page.seoTitle || page.title),
    seoDesc: await fill(page.seoDesc || words(doc.lead).slice(0, 160)),
  };
});
export type PageContent = NonNullable<Awaited<ReturnType<typeof getPage>>>;

export const getGuides = cache(async () =>
  Promise.all(
    (await readPosts("guides")).map(async (g) => {
      const doc = sections(parse(await fill(g.html, true)));
      return { ...g, ...doc };
    }),
  ),
);
