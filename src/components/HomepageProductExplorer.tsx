import { homepage } from "@/content/homepage";
import { products } from "@/content/products";
import { thermalDualOutput } from "@/content/thermalDualOutput";
import { ProductExplorer, type ExplorerProduct } from "./ProductExplorer";

type Presentation = Pick<ExplorerProduct, "label" | "technology" | "selection" | "finish" | "proportions" | "featured" | "isNew" | "dualOutput"> & {
  image?: ExplorerProduct["image"];
};

const presentation: Record<string, Presentation> = {
  "electromagnetic-flowmeter": {
    label: "Electromagnetic", technology: "Electromagnetic measurement",
    selection: "Confirm liquid conductivity, liner and electrode compatibility.",
    finish: "blue", proportions: "full",
    image: {
      src: "/images/products/showroom/electromagnetic-flowmeter.webp",
      alt: "Velomac electromagnetic flowmeter with a white lined bore, steel flanges and integrated display"
    }
  },
  "vortex-flowmeter": {
    label: "Vortex", technology: "Vortex shedding",
    selection: "Check the actual flow range, operating conditions and pipe vibration.",
    finish: "steel", proportions: "upright",
    image: {
      src: "/images/products/vortex-flowmeter.jpg",
      alt: "Velomac vortex flowmeter with two metal flanges and a raised green transmitter"
    }
  },
  "thermal-mass-flowmeter": {
    label: "Thermal Mass", technology: "Direct gas mass flow",
    featured: true,
    isNew: true,
    dualOutput: {
      description: "Optional dual 4–20 mA outputs for gas flow and temperature.",
      href: thermalDualOutput.path,
      label: "Explore the Configuration"
    },
    selection: "Confirm gas composition and compare inline and insertion configurations.",
    finish: "cyan", proportions: "slim",
    image: thermalDualOutput.image
  },
  "liquid-turbine-flowmeter": {
    label: "Liquid Turbine", technology: "Turbine measurement",
    selection: "Check flow range and liquid viscosity at operating temperature.",
    finish: "blue", proportions: "full"
  },
  "gas-turbine-flowmeter": {
    label: "Gas Turbine", technology: "Turbine measurement",
    selection: "Confirm the gas condition and the required reporting basis.",
    finish: "steel", proportions: "full"
  },
  "swirl-flowmeter": {
    label: "Swirl", technology: "Swirl measurement",
    selection: "Confirm installation space and whether pressure and temperature compensation is needed.",
    finish: "cyan", proportions: "wide"
  },
  "v-cone-flowmeter": {
    label: "V-Cone", technology: "Differential pressure",
    selection: "Check the pressure taps, pipe layout and allowable permanent pressure loss.",
    finish: "steel", proportions: "full",
    image: {
      src: "/images/products/showroom/flanged-v-cone-flowmeter.webp",
      alt: "Angled view of a Velomac flanged V-Cone flowmeter with an attached differential pressure transmitter"
    }
  },
  "balanced-differential-pressure-flowmeter": {
    label: "Balanced DP", technology: "Differential pressure",
    selection: "Confirm the primary element, pressure transmitter and pipe or duct arrangement.",
    finish: "blue", proportions: "upright"
  },
  "ultrasonic-flowmeter": {
    label: "Ultrasonic", technology: "Acoustic measurement",
    selection: "Review the medium and mounting arrangement before choosing an installation style.",
    finish: "cyan", proportions: "full",
    image: {
      src: "/images/products/ultrasonic-flowmeter.jpg",
      alt: "Velomac clamp-on ultrasonic flowmeter transducers mounted to a pipe and wired to a wall display"
    }
  },
  "radar-level-transmitter": {
    label: "Radar Level", technology: "Non-contact radar",
    selection: "Confirm vessel geometry, measuring range and the medium.",
    finish: "blue", proportions: "upright"
  },
  "magnetic-level-gauge": {
    label: "Magnetic Level", technology: "Local level indication",
    selection: "Confirm chamber connections, process conditions and material compatibility.",
    finish: "steel", proportions: "slim"
  }
};

export function HomepageProductExplorer() {
  const catalog = [
    ...Object.keys(presentation).flatMap((slug) => products.filter((product) => product.slug === slug)),
    ...products.filter(({ slug }) => !Object.hasOwn(presentation, slug))
  ].map((product): ExplorerProduct => {
    const display = presentation[product.slug];
    return {
      id: product.slug,
      name: product.name,
      featured: display?.featured,
      isNew: display?.isNew,
      dualOutput: display?.dualOutput,
      label: display?.label ?? product.name,
      technology: display?.technology ?? product.category,
      description: homepage.productsPreview.cardSummaries[product.slug] || product.shortDescription,
      selection: display?.selection ?? product.coreCapabilities?.[0]?.text,
      finish: display?.finish ?? "steel",
      proportions: display?.proportions ?? "full",
      href: `/products/${product.slug}`,
      image: display?.image ?? { src: product.image, alt: product.imageAlt },
      related: product.slug === "vortex-flowmeter" ? {
        href: homepage.featuredVortex.ctaHref,
        label: "Anti-vibration configuration"
      } : undefined
    };
  });
  const configuredLinks = homepage.productsPreview.additionalProductLinks.filter(
    ({ href }) => !catalog.some((product) => product.href === href || product.related?.href === href)
  );

  return (
    <ProductExplorer
      heading={homepage.productsPreview.title}
      eyebrow={homepage.productsPreview.eyebrow}
      intro={homepage.productsPreview.description}
      catalogLabel={homepage.productsPreview.buttonLabel}
      products={catalog}
      catalogHref={homepage.productsPreview.buttonHref}
      additionalLinks={configuredLinks}
    />
  );
}
