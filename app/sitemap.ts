import type { MetadataRoute } from "next";
import { absoluteUrl } from "./_lib/seo";
import { servicePages } from "./_lib/servicePages";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/services", "/about", "/contact", ...servicePages.map((p) => `/services/${p.slug}`)];
  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
