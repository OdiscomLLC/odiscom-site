import type { MetadataRoute } from "next";
import pages from "@/lib/site-pages.json";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...Object.keys(pages), "/events"].map(path => ({
    url: "https://www.odiscom.com" + path,
    changeFrequency: path === "/events" ? "daily" : "monthly"
  }));
}
