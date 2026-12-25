import { origin } from "@/lib/meta";
import { preview } from "@/lib/flags";
export const dynamic = "force-static";
export default function robots() {
  return preview
    ? { rules: { userAgent: "*", disallow: "/" } }
    : {
        rules: { userAgent: "*", allow: "/" },
        sitemap: origin + "/sitemap.xml",
      };
}
