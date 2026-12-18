import type { MetadataRoute } from "next";
import { productPath, products } from "@/data/catalog";
import { legalNavigation, staticPages } from "@/data/site";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = staticPages.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));
  const productEntries = products.map((product) => ({
    url: absoluteUrl(productPath(product)),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));
  const legal = legalNavigation.map((item) => ({
    url: absoluteUrl(item.href),
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));
  return [...pages, ...productEntries, ...legal];
}
