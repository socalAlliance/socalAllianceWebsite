import type { MetadataRoute } from "next";
import { pages, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...pages.map((page) => page.href)].map((path) => ({
    url: site.url + path,
  }));
}
