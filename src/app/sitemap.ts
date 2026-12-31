import type { MetadataRoute } from "next";
import { products } from "@/content/products";
import { thermalDualOutput } from "@/content/thermalDualOutput";
import { applications } from "@/content/applications";
import { resources } from "@/content/resources";
import { technologyArticles, technologyCategories } from "@/content/technology";
import { absoluteUrl } from "@/lib/seo";
import { steamApplicationRevision } from "@/content/steamApplication";

export default function sitemap(): MetadataRoute.Sitemap {
  // The hub changes when a published resource is added or updated, not on every build.
  const resourcesLastModified = resources.reduce((latest, resource) => {
    const revision = (resource.modifiedDate || resource.publishedDate).slice(0, 10);
    return /^\d{4}-\d{2}-\d{2}$/.test(revision) && revision > latest ? revision : latest;
  }, "2026-11-05");
  const staticPages = ["", "/products", "/applications", "/application-review", "/technology", "/resources", "/about", "/quality-innovation", "/contact"];
  const productPages = products.map((product) => `/products/${product.slug}`);
  const featuredProductPages = ["/products/vortex-flowmeter/wide-turndown-anti-vibration", thermalDualOutput.path];
  const applicationPages = applications.map((application) => `/applications/${application.slug}`);
  const technologyCategoryPages = technologyCategories.map((category) => `/technology/${category.slug}`);
  const technologyPages = technologyArticles.map((article) => `/technology/${article.slug}`);
  const standardPages = [
    ...staticPages,
    ...productPages,
    ...featuredProductPages,
    ...applicationPages,
    ...technologyCategoryPages,
    ...technologyPages
  ].map((path) => ({
    url: absoluteUrl(path),
    ...(path === "/resources" ? { lastModified: resourcesLastModified } : {}),
    ...(path === "/applications/steam-measurement" ? { lastModified: steamApplicationRevision } : {})
  }));

  const publishedResourcePages = resources.map((resource) => ({
    url: absoluteUrl(`/resources/${resource.slug}`),
    lastModified: new Date(resource.modifiedDate || resource.publishedDate)
  }));

  return [...standardPages, ...publishedResourcePages];
}
