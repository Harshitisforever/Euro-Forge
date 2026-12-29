import type { MetadataRoute } from "next";
import { newlyDevelopedHref, newlyDevelopedPages } from "@/data/newly-developed";
import { products, productSlug } from "@/data/products";
import { toolCategories, toolListings, toolSlug } from "@/data/tool-categories";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.euroforge.co.in";
  const staticPages = ["", "/about", "/display-room", "/products", "/manufacturing", "/quality", "/catalogue", "/trade-fairs", "/csr", "/contact"];
  return [
    ...staticPages.map((route) => ({ url: `${baseUrl}${route}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: route === "" ? 1 : 0.7 })),
    ...products.map((product) => ({ url: `${baseUrl}/products/${productSlug(product)}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...newlyDevelopedPages.map((product) => ({ url: `${baseUrl}${newlyDevelopedHref(product)}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...toolCategories.map((category) => ({ url: `${baseUrl}/tools/${category.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...toolCategories.flatMap((category) => toolListings(category).filter((listing) => listing.name).map((listing) => ({ url: `${baseUrl}/tools/${category.slug}/${toolSlug(listing)}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.6 }))),
  ];
}
