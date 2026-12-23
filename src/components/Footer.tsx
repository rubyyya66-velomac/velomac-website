import Image from "next/image";
import Link from "next/link";
import { Facebook, Linkedin, Music2 } from "lucide-react";
import { ApplicationReviewLink } from "@/components/ApplicationReviewLink";
import { applications } from "@/content/applications";
import { products } from "@/content/products";
import { resourceCategories } from "@/content/resources";
import { getResourceCategoryByLabel } from "@/content/resourceCategories";
import { site } from "@/content/site";

export function Footer() {
  const flowProducts = products.filter((product) => product.category === "Flowmeters").slice(0, 5);
  const applicationLinks = applications.slice(0, 4);

  return (
    <footer className="border-t border-metal-200 bg-white text-navy-950">
      <div className="mx-auto grid w-full max-w-[1200px] gap-x-10 gap-y-9 px-5 py-[var(--editable-footer-spacing)] sm:px-6 lg:grid-cols-[1.25fr_0.95fr_0.95fr_0.85fr_1fr] lg:px-8">
        <div className="flex h-full flex-col items-start self-start">
          <Link href="/" className="focus-ring inline-flex items-center gap-3 rounded-sm">
            <Image
              src={site.logos.header}
              alt={site.logos.alt}
              width={900}
              height={638}
              className="h-[4.25rem] w-auto sm:h-[4.5rem]"
            />
          </Link>
          <p className="mt-3 max-w-sm text-[15px] leading-7 text-slate-600">
            {site.footer.description}
          </p>
          <p className="mt-4 text-[15px] leading-6 text-slate-500">Copyright © {new Date().getFullYear()} {site.footer.copyrightName}.</p>
        </div>
        <nav aria-label="Footer navigation" className="contents">
          <FooterColumn title={site.footer.columns.products}>
            {flowProducts.map((product) => (
              <FooterLink key={product.slug} href={`/products/${product.slug}`}>
                {product.name}
              </FooterLink>
            ))}
          </FooterColumn>
          <FooterColumn title={site.footer.columns.applications}>
            {applicationLinks.map((application) => (
              <FooterLink key={application.slug} href={`/applications/${application.slug}`}>
                {application.title}
              </FooterLink>
            ))}
          </FooterColumn>
          <FooterColumn title={site.footer.columns.resources}>
            {resourceCategories.slice(0, 4).map((category) => {
              const topic = getResourceCategoryByLabel(category);
              return (
                <FooterLink key={category} href={topic ? `/resources?category=${topic.slug}` : "/resources"}>
                  {category}
                </FooterLink>
              );
            })}
          </FooterColumn>
          <FooterColumn title={site.footer.columns.contact}>
            <p className="text-[15px] leading-7 text-slate-600">Location: {site.location}</p>
            <FooterLink href="/contact">{site.buttons.requestQuote}</FooterLink>
            <ApplicationReviewLink
              sourceType="footer"
              sourceSection="contact-column"
              className="focus-ring w-fit rounded-sm text-sm leading-6 text-slate-500 transition hover:text-industrial-700"
            >
              Review an application
            </ApplicationReviewLink>
            <div className="flex items-center gap-4 pt-1">
              <SocialLink href={site.footer.social.linkedin} label="Velomac on LinkedIn">
                <Linkedin aria-hidden="true" className="h-[25px] w-[25px]" strokeWidth={1.8} />
              </SocialLink>
              <SocialLink href={site.footer.social.facebook} label="Velomac on Facebook">
                <Facebook aria-hidden="true" className="h-[25px] w-[25px]" strokeWidth={1.8} />
              </SocialLink>
              <SocialLink href={site.footer.social.tiktok} label="Velomac on TikTok">
                <Music2 aria-hidden="true" className="h-[25px] w-[25px]" strokeWidth={1.8} />
              </SocialLink>
            </div>
          </FooterColumn>
        </nav>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-industrial-700">{title}</p>
      <div className="mt-5 flex flex-col gap-3.5">{children}</div>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="focus-ring rounded-sm text-[15px] leading-7 text-slate-600 transition hover:text-industrial-700">
      {children}
    </Link>
  );
}

function SocialLink({
  href,
  label,
  children
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="focus-ring rounded-sm text-slate-500 transition hover:text-industrial-700"
    >
      {children}
    </a>
  );
}
