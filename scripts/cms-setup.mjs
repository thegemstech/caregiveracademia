/**
 * Fills the CMS with this site's current wording and photos, once.
 *
 *   npm run cms:setup                 sign in with a CMS login that already exists
 *   npm run cms:setup -- --new-login  a superadmin creates the login and the website
 *
 * Anything already in the CMS is left as it is, so it is safe to run again.
 */
import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { basename } from "node:path";
import { createInterface } from "node:readline";
import { Writable } from "node:stream";
import {
  courses,
  footer,
  guides,
  menus,
  pages,
  settings,
  team,
} from "../content/index.ts";

const flag = (name) => process.argv.includes("--" + name);
const option = (name) => {
  const i = process.argv.indexOf("--" + name);
  return i > 0 ? process.argv[i + 1] : undefined;
};
const api = (
  option("api") ||
  process.env.NEXT_PUBLIC_CMS_API_URL ||
  "https://api.thegemstech.com/api"
).replace(/\/$/, "");
const domain = "butwal.caregiveracademia.com";
let token = "";

// Everything typed is echoed through this stream, so a password can be hidden.
let hide = false;
const screen = new Writable({
  write(text, _, done) {
    if (!hide) process.stdout.write(text);
    done();
  },
});
const line = createInterface({
  input: process.stdin,
  output: screen,
  terminal: process.stdin.isTTY,
});
const typed = line[Symbol.asyncIterator]();
line.on("SIGINT", () => process.exit(1));
async function question(text, hidden = false) {
  line.setPrompt(text);
  line.prompt();
  hide = hidden;
  const { value = "" } = await typed.next();
  hide = false;
  if (hidden) process.stdout.write("\n");
  return hidden ? value : value.trim();
}
async function call(method, path, body) {
  const form = body instanceof FormData;
  const response = await fetch(api + path, {
    method,
    headers: {
      ...(token && { Authorization: "Bearer " + token }),
      ...(body && !form && { "Content-Type": "application/json" }),
    },
    body: form ? body : body && JSON.stringify(body),
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(
      method + " " + path + ": " + (json.message || response.status),
    );
    error.status = response.status;
    error.code = json.code;
    throw error;
  }
  return json.data;
}
const rows = (data) =>
  Array.isArray(data) ? data : data?.data || data?.items || [];
async function all(path) {
  const found = [];
  for (let page = 1; page < 50; page++) {
    const batch = rows(await call("GET", path + "?limit=100&page=" + page));
    found.push(...batch);
    if (batch.length < 100) break;
  }
  return found;
}
async function signIn(email, password) {
  token = "";
  const data = await call("POST", "/auth/login", { email, password });
  token = data.token;
  return data.user;
}

async function openWebsite() {
  if (flag("new-login")) {
    console.log("Sign in as the CMS superadmin first.");
    await signIn(
      await question("Superadmin email: "),
      await question("Superadmin password (hidden): ", true),
    );
    const email =
      (await question("New login email [" + settings.email + "]: ")) ||
      settings.email;
    const password = await question(
      "Password for the new login (hidden): ",
      true,
    );
    const made = await call("POST", "/website/with-admin", {
      website: { name: settings.siteName, domain },
      admin: { email, password, name: settings.siteName },
    });
    console.log("Created the login and the website.");
    await signIn(email, password);
    return made.website || made;
  }
  const email =
    (await question("CMS email [" + settings.email + "]: ")) || settings.email;
  const user = await signIn(
    email,
    await question("CMS password (hidden): ", true),
  );
  if (user.role === "SUPERADMIN" && !option("website"))
    throw new Error(
      "This is the superadmin account. Run with --new-login, or sign in with the site's own login.",
    );
  if (option("website")) return call("GET", "/website/" + option("website"));
  const mine = rows(await call("GET", "/website"));
  const found = mine.find(
    (w) => w.domain === domain || w.name === settings.siteName,
  );
  if (found) return found;
  const made = await call("POST", "/website", {
    name: settings.siteName,
    domain,
  });
  console.log("Created the website.");
  return made;
}

const help = {
  EMAIL_NOT_VERIFIED:
    "This login still needs the 6-digit code from its email. Enter it at https://cms.thegemstech.com, then run this again.",
  401: "The CMS did not accept that email and password. If the login does not exist yet, create it at https://cms.thegemstech.com, or run: npm run cms:setup -- --new-login",
};
process.on("uncaughtException", (error) => {
  console.error(
    "\n" + (help[error.code] || help[error.status] || error.message),
  );
  console.error(
    "Nothing already in the CMS was changed. It is safe to run this again.",
  );
  process.exit(1);
});
const website = await openWebsite();
line.close();
const site = "/website/" + website.id;
console.log("Website: " + (website.name || domain) + ", number " + website.id);

const uploaded = new Map();
async function upload(path) {
  if (!uploaded.has(path)) {
    const form = new FormData();
    form.append(
      "file",
      new Blob([readFileSync("public" + path)], { type: "image/webp" }),
      basename(path),
    );
    const media = await call("POST", site + "/media/image", form);
    uploaded.set(path, media.url || media.secureUrl);
  }
  return uploaded.get(path);
}
/** Photos in the text move to the CMS media library too. */
async function withPhotos(html) {
  for (const [, path] of [...html.matchAll(/src="(\/images\/[^"]+)"/g)])
    html = html.replaceAll('"' + path + '"', '"' + (await upload(path)) + '"');
  return html;
}
function report(kind, added, kept) {
  console.log(kind + ": " + added + " added, " + kept + " already there");
}

// Contact details. Only empty fields are filled.
const current = (await call("GET", site + "/settings").catch(() => null)) || {};
const missing = Object.fromEntries(
  Object.entries(settings).filter(
    // An unsaved site name comes back as the website name.
    ([key, value]) =>
      !current[key] || (key === "siteName" && current[key] === value),
  ),
);
if (Object.keys(missing).length) await call("PUT", site + "/settings", missing);
report(
  "Contact details",
  Object.keys(missing).length,
  Object.keys(settings).length - Object.keys(missing).length,
);

// Categories and posts.
const categories = await all(site + "/category");
const posts = new Set((await all(site + "/post")).map((p) => p.slug));
for (const [name, slug, list] of [
  ["Courses", "courses", courses],
  ["Team", "team", team],
  ["Guides", "guides", guides],
]) {
  const category =
    categories.find((c) => c.slug === slug) ||
    (await call("POST", site + "/category", { name, slug }));
  let added = 0;
  for (const post of list) {
    if (posts.has(post.slug)) continue;
    await call("POST", site + "/post", {
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      featureImage: await upload(post.image),
      content: { type: "html", html: await withPhotos(post.html) },
      contentType: "html",
      status: post.draft ? "DRAFT" : "PUBLISHED",
      categoryIds: [category.id],
      ...(post.seoTitle && { seoTitle: post.seoTitle }),
      ...(post.seoDesc && { seoDesc: post.seoDesc }),
    });
    added++;
  }
  report(name, added, list.length - added);
}

// Pages.
const existing = new Set((await all(site + "/page")).map((p) => p.slug));
let added = 0;
for (const page of pages) {
  if (existing.has(page.slug)) continue;
  await call("POST", site + "/page", {
    title: page.title,
    slug: page.slug,
    ...(page.seoTitle && { seoTitle: page.seoTitle }),
    ...(page.seoDesc && { seoDesc: page.seoDesc }),
    isPublished: true,
    content: {
      type: "blocks",
      designSource: "default",
      sidebarLayout: "none",
      blocks: [
        {
          id: page.slug + "-text",
          type: "rich_editor",
          html: await withPhotos(page.html),
        },
      ],
    },
  });
  added++;
}
report("Pages", added, pages.length - added);

// Menus and footer.
const saved = await all(site + "/menu");
added = 0;
for (const menu of menus) {
  if (saved.some((m) => m.location === menu.location)) continue;
  const { id } = await call("POST", site + "/menu", {
    name: menu.name,
    location: menu.location,
  });
  const add = (item, order, parentId) =>
    call("POST", "/menu/" + id + "/nav-item", {
      label: item.label,
      url: item.url,
      order,
      openInNew: /^https?:/.test(item.url),
      ...(parentId && { parentId }),
    });
  for (const [i, item] of menu.items.entries()) {
    const parent = await add(item, i);
    for (const [n, child] of (item.children || []).entries())
      await add(child, n, parent.id);
  }
  added++;
}
report("Menus", added, menus.length - added);
const footers = rows(await call("GET", site + "/footer"));
if (!footers.length)
  await call("POST", site + "/footer", {
    name: "Main footer",
    isDefault: true,
    sections: [
      {
        type: "links",
        heading: footer.heading,
        row: 1,
        column: 1,
        items: footer.links.map((link) => ({
          label: link.label,
          href: link.url,
        })),
      },
    ],
    footerBottom: { copyright: footer.copyright },
    copyrightText: footer.copyright,
  });
report("Footer", footers.length ? 0 : 1, footers.length ? 1 : 0);

const setting = "NEXT_PUBLIC_CMS_WEBSITE_ID=" + website.id;
const env = existsSync(".env.local") ? readFileSync(".env.local", "utf8") : "";
if (option("api") || env.includes("NEXT_PUBLIC_CMS_WEBSITE_ID="))
  console.log("\nSet this where the site is built and hosted:\n" + setting);
else {
  appendFileSync(
    ".env.local",
    (env && !env.endsWith("\n") ? "\n" : "") + setting + "\n",
  );
  console.log(
    "\nSaved to .env.local. Set the same value where the site is hosted:\n" +
      setting,
  );
}
