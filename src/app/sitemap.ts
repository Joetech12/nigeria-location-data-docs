import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/docs", "/docs/api", "/docs/guides", "/docs/coverage", "/explorer"].map((path) => ({
    url: `${site.url}${path || "/"}`,
  }));
}
