/** The same two settings as the Gems Tech website. Both are public. */
const api = (
  process.env.NEXT_PUBLIC_CMS_API_URL || "https://api.thegemstech.com/api"
).replace(/\/$/, "");
const id = process.env.NEXT_PUBLIC_CMS_WEBSITE_ID?.trim();
/** This site's address in the CMS. Undefined while no website number is set. */
export const cmsSite = id ? api + "/website/" + id : undefined;
