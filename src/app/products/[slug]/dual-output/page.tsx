import { ArrowRight, ChevronLeft, Thermometer, Wind } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ApplicationReview } from "@/components/ApplicationReview";
import { ApplicationReviewLink } from "@/components/ApplicationReviewLink";
import { JsonLd } from "@/components/JsonLd";
import { Container } from "@/components/Layout";
import { getArticleBySlug } from "@/content/articles";
import { getProductBySlug } from "@/content/products";
import { thermalDualOutput as meter } from "@/content/thermalDualOutput";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbStructuredData, productVariantStructuredData } from "@/lib/structuredData";

const familyPath = `/products/${meter.parentSlug}`;

export function generateStaticParams() {
  return [{ slug: meter.parentSlug }];
}

export const metadata = buildPageMetadata({
  title: `${meter.name} | Two 4–20 mA Signals | Velomac`,
  description: meter.description,
  path: meter.path,
  image: meter.image.src,
  imageAlt: meter.image.alt
});

const signals = [
  { name: "Gas flow", icon: Wind, color: "text-industrial-600" },
  { name: "Temperature", icon: Thermometer, color: "text-teal-700" }
];

const checks = [
  {
    title: "Analogue inputs",
    text: "Confirm that two 4–20 mA inputs are available. Assign one to gas flow and the other to gas temperature."
  },
  {
    title: "Signal scaling",
    text: "For each input, match the units and values at 4 mA and 20 mA to the meter configuration. Check the flow and temperature settings separately."
  },
  {
    title: "Wiring and commissioning",
    text: "Use the terminal assignments supplied with your meter. Verify that each reading appears under the correct tag in the control system."
  }
];

export default async function DualOutputPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const family = getProductBySlug(slug);
  if (slug !== meter.parentSlug || !family) notFound();
  const signalGuide = getArticleBySlug("plc-flowmeter-signal-integration");

  return (
    <>
      <JsonLd data={productVariantStructuredData(family)} />
      <JsonLd data={breadcrumbStructuredData([
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: family.name, path: familyPath },
        { name: meter.name, path: meter.path }
      ])} />

      <section className="border-b border-metal-200 bg-metal-50">
        <Container className="grid items-center gap-x-8 gap-y-5 py-8 sm:py-12 lg:grid-cols-[1.1fr_1fr] lg:py-16">
          <div className="lg:self-end">
            <Link href={familyPath} className="focus-ring -ml-1 inline-flex items-center gap-1 py-2 text-sm font-semibold text-industrial-700 hover:underline">
              <ChevronLeft size={16} aria-hidden="true" /> {family.name} family
            </Link>
            <h1 className="mt-4 text-[2rem] font-semibold leading-[1.1] text-navy-950 sm:text-5xl xl:text-[3.5rem]">
              <span className="block text-industrial-600">Dual-Output</span>{" "}
              Thermal Mass Flowmeter
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Measure gas flow and temperature at the same point. This optional insertion configuration provides two independent 4–20 mA outputs, one for each reading.
            </p>
          </div>

          <figure className="relative isolate flex items-center justify-center gap-4 bg-metal-50 sm:gap-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div aria-hidden="true" className="absolute inset-x-0 inset-y-[12%] -z-10 bg-[#e1eef5]" />
            <Image
              src={meter.image.src}
              alt={meter.image.alt}
              width={meter.image.width}
              height={meter.image.height}
              priority
              sizes="(min-width: 1280px) 192px, (min-width: 640px) 158px, 102px"
              className="h-72 w-auto shrink-0 object-contain mix-blend-multiply sm:h-[28rem] xl:h-[34rem]"
            />
            <figcaption className="flex flex-col gap-5 sm:gap-9">
              {signals.map(({ name, icon: Icon, color }) => (
                <div key={name}>
                  <Icon className={color} size={24} strokeWidth={1.7} aria-hidden="true" />
                  <p className="mt-1 text-sm font-medium text-slate-600 sm:text-base">{name}</p>
                  <p className="text-xl font-semibold text-navy-950 sm:text-3xl">4–20 mA</p>
                </div>
              ))}
            </figcaption>
          </figure>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 lg:self-start lg:pt-2">
            <ApplicationReviewLink
              href="#application-review"
              sourceType="product"
              sourceSection="product-hero"
              productSlug={meter.slug}
              className="focus-ring inline-flex min-h-12 w-full items-center justify-center gap-3 bg-industrial-600 px-5 py-3 text-sm font-semibold text-white hover:bg-industrial-700 sm:w-fit sm:text-base"
            >
              Discuss Your Application <ArrowRight size={18} aria-hidden="true" />
            </ApplicationReviewLink>
            <Link href="/applications/gas-flow-measurement" className="focus-ring inline-flex min-h-11 w-full items-center justify-center gap-2 text-sm font-semibold text-industrial-700 hover:underline sm:w-fit">
              Gas flow selection guide <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      <nav aria-label="Dual-output configuration sections" className="border-b border-metal-200 text-sm font-semibold text-slate-600">
        <Container className="flex flex-wrap items-center justify-between gap-x-2 sm:justify-start sm:gap-x-6">
          <span className="hidden text-xs uppercase text-industrial-700 sm:block">On this page</span>
          <a className="focus-ring py-4 hover:text-industrial-700" href="#signal-configuration">Signal configuration</a>
          <a className="focus-ring py-4 hover:text-industrial-700" href="#application-review">Application review</a>
        </Container>
      </nav>

      <section id="signal-configuration" className="scroll-mt-28 py-10 sm:py-16 lg:py-20">
        <Container className="grid gap-7 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase text-industrial-700">Signal configuration</p>
            <h2 className="mt-3 text-2xl font-semibold leading-tight text-navy-950 sm:text-4xl">Connecting both signals to your control system</h2>
            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              If your control system needs two analogue inputs, specify dual 4–20 mA outputs. A single 4–20 mA output with RS485 provides only one analogue signal. RS485 carries digital data.
            </p>
            {signalGuide && (
              <Link href={`/resources/${signalGuide.slug}`} className="focus-ring mt-4 inline-block font-semibold text-industrial-700 underline underline-offset-4">
                How to check flowmeter signals at the PLC
              </Link>
            )}
          </div>
          <div className="divide-y divide-metal-200">
            {checks.map(({ title, text }, index) => (
              <div key={title} className="flex gap-4 py-5 first:pt-0 last:pb-0 sm:gap-6">
                <span className="text-lg font-semibold text-industrial-600" aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3 className="text-lg font-semibold text-navy-950 sm:text-xl">{title}</h3>
                  <p className="mt-2 leading-7 text-slate-600">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ApplicationReview
        productName={meter.name}
        productSlug={meter.slug}
        productCategory={family.category}
        sourcePath={meter.path}
        sourceContext={{ sourceType: "product", sourceSection: "dual-output-configuration" }}
        initialMediumType="gas"
      />
    </>
  );
}
