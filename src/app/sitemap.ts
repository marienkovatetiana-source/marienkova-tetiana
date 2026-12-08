import type { MetadataRoute } from "next";

// A new page goes into this list too. The slash at the end matches
// `trailingSlash` in next.config.ts.
const paths = [
  "/",
  "/work/",
  "/work/plantin-beauty/",
  "/work/okvada/",
  "/work/viseori/",
  "/about/",
  "/contact/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: `https://www.bytetiana.com${path}` }));
}
