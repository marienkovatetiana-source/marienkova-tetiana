import type { MetadataRoute } from "next";
import { getWorks } from "@/lib/work";

// A new static page goes into this list. The cases come from the Keystatic
// admin: only published ones, so a draft is not offered to search engines.
// The slash at the end matches `trailingSlash` in next.config.ts.
const before = ["/", "/work/"];
const after = ["/about/", "/contact/"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const works = await getWorks();
  const paths = [
    ...before,
    ...works.map((work) => `/work/${work.slug}/`),
    ...after,
  ];
  return paths.map((path) => ({ url: `https://www.bytetiana.com${path}` }));
}
