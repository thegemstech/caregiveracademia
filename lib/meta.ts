import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage, getSite, type PageContent } from "./content";
import { preview } from "./flags";

export const origin = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://butwal.caregiveracademia.com"
).replace(/\/$/, "");
export const absolute = (src: string) =>
  src.startsWith("/") ? origin + src : src;

export async function meta(
  path: string,
  title: string,
  description: string,
  photo = "/cover.jpg",
): Promise<Metadata> {
  const { name } = (await getSite()).branch;
  const url = origin + path + (path === "/" ? "" : "/");
  const label = title + " | " + name;
  const images = [absolute(photo)];
  return {
    title: label,
    description,
    alternates: { canonical: url },
    robots: { index: !preview, follow: !preview },
    openGraph: {
      title: label,
      description,
      url,
      siteName: name,
      type: "website",
      images,
    },
    twitter: { card: "summary_large_image", title: label, description, images },
  };
}
/** The page for this address, or the "page not found" screen. */
export async function need(slug: string): Promise<PageContent> {
  const page = await getPage(slug);
  if (!page) {
    if (slug === "home") throw new Error("Publish the Home page in the CMS.");
    notFound();
  }
  return page;
}
export async function pageMeta(slug: string, photo?: string) {
  const page = await need(slug);
  return meta(
    slug === "home" ? "/" : "/" + slug,
    page.seoTitle,
    page.seoDesc,
    photo,
  );
}
