import type { Product } from "@/types/content";
import type { ResourceArticle } from "@/content/articles";
import { site } from "@/content/site";
import { featuredVortexSolution as vortex } from "@/content/featuredVortexSolution";
import { thermalDualOutput } from "@/content/thermalDualOutput";
import { absoluteUrl } from "@/lib/seo";

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export function organizationStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    alternateName: "Velomac",
    foundingDate: site.foundingDate,
    url: absoluteUrl("/"),
    logo: absoluteUrl(site.logos.header),
    email: site.email,
    telephone: site.whatsapp,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Weihai",
      addressCountry: "CN"
    },
    sameAs: [
      site.footer.social.linkedin,
      site.footer.social.facebook,
      site.footer.social.tiktok
    ]
  };
}

export function websiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: site.name,
    url: absoluteUrl("/"),
    publisher: {
      "@id": absoluteUrl("/#organization")
    },
    inLanguage: "en"
  };
}

export function breadcrumbStructuredData(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}

const featuredVariants = new Map([
  [vortex.parentProductSlug, {
    path: `/products/${vortex.parentProductSlug}/${vortex.slug}`,
    name: vortex.hero.title,
    description: vortex.metadata.description,
    image: vortex.hero.image.src
  }],
  [thermalDualOutput.parentSlug, {
    path: thermalDualOutput.path,
    name: thermalDualOutput.name,
    description: thermalDualOutput.description,
    image: thermalDualOutput.image.src
  }]
]);

function productEntities(product: Product) {
  const variant = featuredVariants.get(product.slug);
  const url = absoluteUrl(`/products/${product.slug}`);
  const family = {
    "@type": variant ? "ProductGroup" : "Product",
    "@id": `${url}#${variant ? "product-group" : "product"}`,
    ...(variant ? { productGroupID: product.slug } : {}),
    name: product.name,
    description: product.seo.description,
    image: absoluteUrl(product.image),
    url,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: "Velomac"
    },
    manufacturer: {
      "@id": absoluteUrl("/#organization")
    }
  };

  if (!variant) return { family };

  const configuration = {
    "@type": "Product",
    "@id": absoluteUrl(`${variant.path}#product`),
    url: absoluteUrl(variant.path),
    name: variant.name,
    description: variant.description,
    image: absoluteUrl(variant.image),
    category: family.category,
    brand: family.brand,
    manufacturer: family.manufacturer
  };
  return { family, configuration };
}

// Each page describes both ends of the relationship, but only its own primary entity.
export function productStructuredData(product: Product) {
  const { family, configuration } = productEntities(product);
  return {
    "@context": "https://schema.org",
    ...family,
    mainEntityOfPage: family.url,
    ...(configuration ? { hasVariant: configuration } : {})
  };
}

export function productVariantStructuredData(parentProduct: Product) {
  const { family, configuration } = productEntities(parentProduct);
  if (!configuration) throw new Error(`Missing featured configuration for ${parentProduct.slug}`);
  return {
    "@context": "https://schema.org",
    ...configuration,
    mainEntityOfPage: configuration.url,
    isVariantOf: family
  };
}

export function articleStructuredData(article: ResourceArticle) {
  const articleUrl = absoluteUrl(`/resources/${article.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${articleUrl}#article`,
    headline: article.title,
    description: article.description,
    image: absoluteUrl(article.coverImage),
    datePublished: article.publishedDate,
    dateModified: article.modifiedDate || article.publishedDate,
    author: {
      "@id": absoluteUrl("/#organization")
    },
    publisher: {
      "@id": absoluteUrl("/#organization")
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl
    }
  };
}
