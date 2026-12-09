import type { MetadataRoute } from "next";
import { catalogue } from "@/data/catalogue";
import { navigation } from "@/data/content";
import { siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...navigation.map(({ href }) => href),
    ...catalogue.map(({ href }) => href),
  ];
  return paths.map((path) => ({ url: new URL(path, siteUrl).href }));
}
