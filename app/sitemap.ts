import { getGuides, getPage, getSite } from "@/lib/content";
import { detail } from "@/lib/courses";
import { origin } from "@/lib/meta";
export const dynamic = "force-static";
export const revalidate = 1800;
const pages =
  "courses admissions contact about campus faq fees privacy terms job-placement education-consultant".split(
    " ",
  );
export default async function sitemap() {
  const [{ courses }, guides, ...found] = await Promise.all([
    getSite(),
    getGuides(),
    ...pages.map(getPage),
  ]);
  const paths = [
    "",
    ...pages.filter((_, i) => found[i]).map((slug) => "/" + slug),
    ...courses.map(detail),
    ...(guides.length
      ? ["/guides", ...guides.map((g) => "/guides/" + g.slug)]
      : []),
  ];
  return paths.map((path) => ({ url: origin + path + "/" }));
}
