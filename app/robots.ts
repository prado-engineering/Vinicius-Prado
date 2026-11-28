import type { MetadataRoute } from "next";
import { liveSite } from "../lib/portfolio";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${liveSite}/sitemap.xml` };
}
