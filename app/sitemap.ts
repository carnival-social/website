import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/privacy", "/terms", "/support", "/delete-account"].map((p) => ({
    url: `${SITE.url}${p}`,
    lastModified: new Date(),
  }));
}
