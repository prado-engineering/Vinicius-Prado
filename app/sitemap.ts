import type { MetadataRoute } from "next";
import { locales } from "../i18n/config";
import { canonicalUrl, caseSlugs } from "../lib/portfolio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...caseSlugs.map((slug) => `projects/${slug}/`)];
  return locales.flatMap((locale) => paths.map((path) => ({ url: canonicalUrl(locale, path) })));
}
