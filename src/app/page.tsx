import type { Metadata } from "next";
import Image from "next/image";
import { HomepageResources } from "@/components/HomepageResources";
import { ApplicationReviewLink } from "@/components/ApplicationReviewLink";
import { SectionHeader } from "@/components/Layout";
import { HomepageProductExplorer } from "@/components/HomepageProductExplorer";
import { HomepageApplications } from "@/components/HomepageApplications";
import { HomepageInquiry } from "@/components/HomepageInquiry";
import { FeaturedVortexSection } from "@/components/FeaturedVortexSection";
import { HeroSection } from "@/components/HeroSection";
import { HomepageManufacturing } from "@/components/HomepageManufacturing";
import { TrustStrip } from "@/components/TrustStrip";
import { homepage } from "@/content/homepage";
import { buildPageMetadata } from "@/lib/seo";
import frame from "@/components/HomepageFrame.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: homepage.metadata.title,
  description: homepage.metadata.description,
  path: "/",
  image: homepage.hero.image.src,
  imageAlt: homepage.hero.image.alt
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />

      <FeaturedVortexSection />

      <section className={frame.band}>
        <div className={`${frame.frame} grid gap-6 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-12`}>
          <div>
            <SectionHeader
              title={homepage.siteConditions.title}
              description={homepage.siteConditions.description}
            />
            <div className="mt-5 overflow-hidden rounded-[5px] bg-navy-950">
              <div className="relative aspect-[16/9]">
                <Image
                  src={homepage.siteConditions.image.src}
                  alt={homepage.siteConditions.image.alt}
                  fill
                  sizes="(min-width: 1360px) 612px, (min-width: 1024px) 46vw, 92vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          <div className="lg:self-stretch lg:content-center">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-industrial-700">{homepage.siteConditions.detailLabel}</p>
            <div className="mt-4 grid gap-x-8 border-y border-metal-200 sm:grid-cols-2">
              {homepage.siteConditions.inputs.map((item, index) => (
                <ApplicationReviewLink
                  key={item}
                  href={homepage.siteConditions.detailHref}
                  sourceType="homepage"
                  sourceSection="site-conditions"
                  className={`focus-ring group flex min-h-12 items-center justify-between gap-3 border-t border-metal-200 py-3 text-base font-semibold leading-6 text-navy-950 transition hover:text-industrial-700 sm:py-5 lg:py-6 lg:text-lg xl:text-xl ${
                    index === 0 ? "border-t-0" : ""
                  } ${index === 1 ? "sm:border-t-0" : ""}`}
                >
                  <span>{item}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-industrial-600"
                  >&#8594;</span>
                </ApplicationReviewLink>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-metal-100 bg-metal-50 pb-3 pt-9 md:pb-5 md:pt-14">
        <div className={frame.frame}>
          <HomepageProductExplorer />
        </div>
      </section>

      <HomepageApplications />

      <HomepageManufacturing />

      <HomepageResources />

      <HomepageInquiry />
    </>
  );
}
