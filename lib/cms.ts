import "server-only";

/** The same two settings as the Gems Tech website. */
const api = (
  process.env.NEXT_PUBLIC_CMS_API_URL || "https://api.thegemstech.com/api"
).replace(/\/$/, "");
const id = process.env.NEXT_PUBLIC_CMS_WEBSITE_ID?.trim();
/** Without a website number the site shows the wording in the content folder. */
export const connected = !!id;
const refresh = Number(process.env.CMS_REFRESH_SECONDS) || 1800;

/**
 * Read one public CMS address. A failure throws on purpose: the visitor keeps
 * the last good copy of the page and never sees out-of-date built-in fees.
 */
async function get<T>(path: string): Promise<T> {
  const url = api + "/website/" + id + path;
  let problem = "";
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt) await new Promise((next) => setTimeout(next, 500 * attempt));
    try {
      const response = await fetch(url, {
        next: { revalidate: refresh },
        signal: AbortSignal.timeout(15000),
      });
      if (response.ok) return (await response.json()).data as T;
      problem = "status " + response.status;
      if (response.status < 500 && response.status !== 429) break;
    } catch (error) {
      problem = error instanceof Error ? error.message : String(error);
    }
  }
  throw new Error("The CMS did not answer " + path + " (" + problem + ")");
}

export type CmsSettings = {
  siteName?: string | null;
  email?: string | null;
  phoneNumber?: string | null;
  address?: string | null;
};
export type CmsMenuItem = {
  id: number;
  label: string;
  url: string;
  parentId: number | null;
  order: number;
};
type View = {
  view: { kind: string };
  content: {
    page?: {
      title: string;
      content: string;
      seoTitle?: string | null;
      seoDesc?: string | null;
    };
    post?: {
      title: string;
      content: string;
      excerpt?: string | null;
      featuredImage?: string | null;
      seoTitle?: string | null;
      seoDesc?: string | null;
    };
  };
};
type Summary = {
  id: number;
  slug: string;
  title: string;
  excerpt?: string | null;
  featuredImage?: string | null;
};
export const cmsSettings = () => get<CmsSettings>("/settings");
export const cmsMenus = () =>
  get<{ menus: Record<string, CmsMenuItem[]> }>("/menus").then((d) => d.menus);
export const cmsFooter = () =>
  get<{
    copyrightText?: string | null;
    content?: {
      sections?: {
        type: string;
        heading?: string;
        title?: string;
        items?: { label: string; href: string }[];
      }[];
    };
  } | null>("/footer/default");
/** Published posts, in the order they were added. */
export const cmsList = (category: string) =>
  get<{ items: Summary[] }>("/posts?category=" + category + "&limit=100").then(
    (d) => [...d.items].sort((a, b) => a.id - b.id),
  );
export const cmsPage = (slug: string) =>
  get<View>("/live-view?kind=page&slug=" + encodeURIComponent(slug)).then(
    (d) => (d.view.kind === "not_found" ? undefined : d.content.page),
  );
export const cmsPost = (slug: string) =>
  get<View>("/live-view?kind=post&slug=" + encodeURIComponent(slug)).then(
    (d) => (d.view.kind === "not_found" ? undefined : d.content.post),
  );
