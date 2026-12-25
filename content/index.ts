/**
 * The site's original wording. It fills the CMS once (npm run cms:setup), and
 * the site shows it until NEXT_PUBLIC_CMS_WEBSITE_ID is set.
 */
export { courses } from "./courses.ts";
export { team } from "./team.ts";
export { guides } from "./guides.ts";
export { pages } from "./pages.ts";
export { settings, menus, footer } from "./site.ts";
export type { Page, Post, MenuItem } from "./types.ts";
