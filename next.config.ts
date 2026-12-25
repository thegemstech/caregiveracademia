import type { NextConfig } from "next";
import legacy from "./lib/redirects.json";

/**
 * The normal build runs on a Next.js server and picks up CMS changes by itself.
 * STATIC_EXPORT=true writes plain files to out/ instead. Those only change when
 * the site is built and uploaded again.
 */
const files = process.env.STATIC_EXPORT === "true";
const config: NextConfig = {
  ...(files
    ? { output: "export" }
    : {
        // A folder with everything the server needs, used by scripts/deploy.mjs.
        ...(process.env.STANDALONE === "true" && { output: "standalone" }),
        // Returning visitors keep fonts and built-in pictures instead of asking again.
        headers: async () => [
          {
            // Browsers always ask for the newest page, so nobody sees an old fee.
            source: "/((?!_next/|fonts/|images/).*)",
            headers: [
              {
                key: "Cache-Control",
                value: "public, max-age=0, must-revalidate",
              },
            ],
          },
          {
            source: "/fonts/:file*",
            headers: [
              {
                key: "Cache-Control",
                value: "public, max-age=31536000, immutable",
              },
            ],
          },
          {
            source: "/images/:file*",
            headers: [
              {
                key: "Cache-Control",
                value: "public, max-age=604800, stale-while-revalidate=2592000",
              },
            ],
          },
        ],
        redirects: async () =>
          Object.entries(legacy).map(([source, destination]) => ({
            source,
            destination,
            permanent: true,
          })),
      }),
  trailingSlash: true,
  devIndicators: false,
  images: { unoptimized: true },
  // The styles travel inside each page, so phones can draw it without a second request.
  experimental: { cpus: 3, inlineCss: true },
};
export default config;
