import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cable, FlaskConical, Gauge } from "lucide-react";
import { Container } from "@/components/Layout";
import { MobileDisclosure } from "@/components/MobileDisclosure";
import type { ResourceArticle } from "@/content/resources";
import type { Product } from "@/types/content";

export const gasApplicationHero = {
  src: "/images/applications/industrial-gas-line.jpg",
  alt: "Illustration of a flowmeter mounted on a flanged gas pipeline at an industrial plant",
  width: 1672,
  height: 941
};

export const gasResourceSlugs = [
  "lng-feed-gas-composition-flow-measurement-review",
  "hydrogen-flowmeter-selection-electrolyzer-load",
  "gas-flow-measurement-commissioning-commercial-delivery",
  "industrial-off-gas-fermentation-flow-measurement",
  "flowmeter-quote-site-details"
];

const gasResourceCoverAlts: Record<string, string> = {
  "lng-feed-gas-composition-flow-measurement-review": "Flowmeter on a steel pipeline in front of an LNG tank and processing equipment",
  "hydrogen-flowmeter-selection-electrolyzer-load": "Pipe marked H2 in front of a hydrogen facility and wind turbines",
  "gas-flow-measurement-commissioning-commercial-delivery": "Large gas pipelines and compressor equipment at an industrial facility",
  "industrial-off-gas-fermentation-flow-measurement": "Flowmeter on a pipeline leading toward a green-domed vessel",
  "flowmeter-quote-site-details": "Technician holding a site checklist beside a pipe-mounted flowmeter"
};

const measurementBases = [
  { title: "Mass Flow", unit: "kg/h · kg/min", context: "Mass per unit time", state: "Gas mass", text: "Use for mass balances or when the process needs a mass-based reading." },
  { title: "Actual Volumetric Flow", unit: "m³/h", context: "Actual operating conditions", state: "Operating pressure + temperature", text: "Use the volume at the measuring point when checking pipe velocity or meter sizing." },
  { title: "Standard / Normal Volumetric Flow", unit: "Nm³/h · Sm³/h", context: "Defined reference conditions", state: "Reference pressure + temperature", text: "Use for reporting or comparing gas volumes on an agreed reference basis." }
];

const conditionGroups = [
  { title: "Gas Properties", icon: FlaskConical, items: ["Gas type, composition and expected variation", "Molecular weight and density, if available", "Compressibility factor (Z), where applicable", "Moisture, condensate and contamination"] },
  { title: "Operating Range", icon: Gauge, items: ["Minimum / normal / maximum flow and units", "Startup and reduced-load conditions", "Operating pressure and gauge / absolute basis", "Operating temperature"] },
  { title: "Installation & Integration", icon: Cable, items: ["Pipe diameter and inline / insertion arrangement", "Upstream / downstream straight run", "Elbows, valves and reducers", "Compressor vibration or pulsation", "Signal output and PLC / DCS integration"] }
];

const technologies = [
  {
    slug: "thermal-mass-flowmeter",
    title: "Thermal Mass Flowmeter",
    imageAlt: "Thermal mass flowmeter with a green display above a stainless steel flanged body",
    direction: "Uses heat transfer to measure mass flow directly in compressed air and selected industrial gases.",
    checks: "Confirm the gas composition and calibration basis. Check moisture, contamination and whether an inline or insertion configuration suits the pipe."
  },
  {
    slug: "gas-turbine-flowmeter",
    title: "Gas Turbine Flowmeter",
    imageAlt: "Gas turbine flowmeter with a blue flanged body and rectangular electronic display",
    direction: "Uses rotor speed to measure actual volumetric flow in compatible clean, dry gases.",
    checks: "For natural gas flow measurement, check gas cleanliness and the full flow range at line pressure and temperature. For standard volume, confirm the reference conditions and compensation."
  },
  {
    slug: "vortex-flowmeter",
    title: "Vortex Flowmeter",
    imageAlt: "Flanged vortex flowmeter with a raised green transmitter and a looped lead",
    direction: "Uses vortex shedding frequency to measure actual volumetric flow within the meter's usable range.",
    checks: "Verify minimum measurable flow, available straight run, vibration and pulsation. Confirm compensation requirements for the requested output."
  }
];

const quoteDetails = [
  "Gas type",
  "Flow unit and measurement basis",
  "Minimum / normal / maximum flow",
  "Operating pressure and pressure reference",
  "Operating temperature",
  "Pipe diameter",
  "Installation details"
];

export function GasApplicationGuide({ products }: { products: Product[] }) {
  return (
    <>
      <section className="border-b border-metal-200 py-8 sm:py-12" aria-labelledby="gas-basis-title">
        <Container>
          <Heading id="gas-basis-title" eyebrow="Measurement Basis" title="Choose How to Report Gas Flow" />
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-700 sm:text-base">Gas flow measurement tells you how much gas passes a point in a given time. Choose mass flow, actual volumetric flow or reference volumetric flow according to how the reading will be used.</p>
          <figure className="mt-5 bg-metal-50 px-4 py-5 sm:px-6 sm:py-6" aria-labelledby="gas-basis-title" aria-describedby="gas-basis-note">
            <div className="text-center text-sm font-semibold text-navy-950">Gas at the measuring point</div>
            <div aria-hidden="true" className="mx-auto hidden h-4 w-px bg-metal-300 md:block" />
            <div aria-hidden="true" className="mx-auto hidden h-3 w-2/3 border-x border-t border-metal-300 md:block" />
            <div className="mt-4 grid gap-5 divide-y divide-metal-200 md:mt-0 md:grid-cols-3 md:gap-6 md:divide-y-0">
              {measurementBases.map((basis) => (
                <article key={basis.title} className="min-w-0 pt-5 first:pt-0 md:pt-2 md:first:pt-2">
                  <h3 className="text-lg font-semibold leading-6 text-navy-950 md:min-h-12">{basis.title}</h3>
                  <p className="mt-2 text-2xl font-semibold leading-tight text-industrial-700 sm:text-[1.75rem]">{basis.unit}</p>
                  <div className="mt-3 border-l-2 border-industrial-600 pl-3 text-sm leading-5">
                    <p className="font-semibold text-navy-950">{basis.context}</p>
                    <p className="mt-1 text-slate-600">{basis.state}</p>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-slate-700">{basis.text}</p>
                </article>
              ))}
            </div>
            <figcaption id="gas-basis-note" className="mt-4 border-t border-metal-200 pt-3 text-xs leading-5 text-slate-600">Comparison of measurement bases, not a conversion sequence or a meter configuration.</figcaption>
          </figure>
          <p className="mt-4 max-w-5xl text-sm leading-6 text-slate-700"><strong className="font-semibold text-navy-950">Actual volume is not standard volume.</strong> Specify the reference temperature and absolute pressure for Nm³/h or Sm³/h; the unit label alone does not define them. Conversion must use the relevant gas properties and compressibility correction where applicable.</p>
        </Container>
      </section>

      <section className="border-b border-metal-200 bg-metal-50 py-8 sm:py-12" aria-labelledby="gas-conditions-title">
        <Container>
          <Heading id="gas-conditions-title" eyebrow="Operating Conditions" title="What Conditions Affect Gas Flowmeter Selection?" />
          <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-700 sm:text-base">Gas composition affects density and how the gas transfers heat. A changing mixture can affect volume conversions and thermal mass readings, so share the expected blend and how much it varies.</p>
          <div className="mt-5 grid divide-y divide-metal-200 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {conditionGroups.map((group) => {
              const Icon = group.icon;
              return (
                <article key={group.title} className="min-w-0 py-4 first:pt-0 last:pb-0 lg:px-6 lg:py-0 lg:first:pl-0 lg:last:pr-0">
                  <h3 className="flex items-center gap-2 text-lg font-semibold leading-6 text-navy-950"><Icon aria-hidden="true" size={20} className="shrink-0 text-industrial-700" />{group.title}</h3>
                  <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-6 text-slate-700">
                    {group.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-b border-metal-200 py-8 sm:py-12" aria-labelledby="gas-technology-title">
        <Container>
          <Heading id="gas-technology-title" eyebrow="Technology & Related Products" title="Which Flowmeter Technology Fits Your Gas Application?" />
          <div className="mt-5 grid gap-7 lg:grid-cols-3 lg:gap-6">
            {technologies.map((technology) => {
              const product = products.find((item) => item.slug === technology.slug);
              return (
                <article key={technology.slug} className="flex min-w-0 flex-col border-b border-metal-200 pb-5 lg:border-b-0 lg:pb-0">
                  <div className="grid grid-cols-[100px_minmax(0,1fr)] items-center gap-4 md:grid-cols-[140px_minmax(0,1fr)] lg:block">
                    {product ? <Image src={product.image} alt={technology.imageAlt} width={900} height={900} loading="lazy" sizes="(min-width: 1024px) 224px, (min-width: 768px) 140px, 100px" className="h-auto w-full object-contain lg:mx-auto lg:max-w-[224px]" /> : null}
                    <h3 className="text-lg font-semibold leading-6 text-navy-950 lg:mt-4 lg:min-h-12">{technology.title}</h3>
                  </div>
                  <dl className="mt-3 text-sm leading-6 lg:flex-1">
                    <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-industrial-700">Suitable for</dt>
                    <dd className="mt-1 font-medium text-navy-950 lg:min-h-[4.5rem]">{technology.direction}</dd>
                    <dt className="mt-3 text-xs font-semibold uppercase tracking-[0.1em] text-industrial-700">Check before selection</dt>
                    <dd className="mt-1 text-slate-700">{technology.checks}</dd>
                  </dl>
                  <Link href={`/products/${technology.slug}`} className="focus-ring mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-industrial-700 underline underline-offset-4 hover:text-navy-950">Explore {technology.title}<ArrowRight aria-hidden="true" size={16} className="shrink-0" /></Link>
                </article>
              );
            })}
          </div>
          <div className="mt-5 border-l-2 border-metal-300 pl-4 text-sm leading-6 text-slate-700">
            <h3 className="font-semibold text-navy-950">Additional process-gas alternatives</h3>
            <p className="mt-1"><Link href="/products/v-cone-flowmeter" className="focus-ring font-semibold text-industrial-700 underline underline-offset-4 hover:text-navy-950">V-Cone Flowmeter</Link> and <Link href="/products/balanced-differential-pressure-flowmeter" className="focus-ring font-semibold text-industrial-700 underline underline-offset-4 hover:text-navy-950">Balanced Differential Pressure Flowmeter</Link> may suit selected process-gas lines after reviewing the DP system, pipe layout and allowable pressure loss.</p>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            For lines with changing flow or limited straight pipe, see the{" "}
            <Link href="/resources/vortex-flowmeter-complex-flow-challenges" className="focus-ring font-semibold text-industrial-700 underline underline-offset-4 hover:text-navy-950">
              vortex flowmeter selection guide for complex lines
            </Link>.
          </p>
          <Link href="#gas-inquiry" className="focus-ring mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-industrial-700 underline underline-offset-4 hover:text-navy-950">Prepare Your Gas Inquiry<ArrowRight aria-hidden="true" size={16} /></Link>
        </Container>
      </section>

      <section id="gas-inquiry" className="scroll-mt-32 border-b border-metal-200 bg-metal-50 py-8 sm:py-12 lg:scroll-mt-44" aria-labelledby="gas-quote-title">
        <Container>
          <Heading id="gas-quote-title" eyebrow="Engineering Information Checklist" title="What Information Should You Prepare Before Requesting a Quote?" />
          <p className="mt-3 text-sm leading-6 text-slate-700">Share what you know—missing details can be confirmed during review.</p>
          <ol className="mt-4 grid list-decimal gap-x-12 pl-5 text-sm leading-6 text-navy-950 md:grid-cols-2">
            {quoteDetails.map((detail) => <li key={detail} className="border-b border-metal-200 py-1.5 pl-1">{detail}</li>)}
          </ol>
          <p className="mt-4 text-sm leading-6 text-slate-700"><strong className="font-semibold text-navy-950">Helpful if available:</strong> gas composition, particularly for variable or mixed gases; pipe schedule; moisture, condensate or contamination; and required output signals.</p>
          <p className="mt-2 text-sm leading-6 text-slate-700">For Nm³/h or Sm³/h, include the reference pressure and temperature if known. One minimum, normal or maximum flow value is enough to start the review.</p>
          <Link href="/contact?application=gas-flow-measurement" className="focus-ring mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-industrial-700 underline underline-offset-4 hover:text-navy-950">Flow range not known yet? Contact us first<ArrowRight aria-hidden="true" size={16} className="shrink-0" /></Link>
        </Container>
      </section>
    </>
  );
}

export function GasApplicationResources({ articles }: { articles: ResourceArticle[] }) {
  return (
    <section className="py-8 sm:py-12" aria-labelledby="gas-resources-title">
      <Container>
        <Heading id="gas-resources-title" eyebrow="Related Resources" title="Gas Flow Measurement Resources" />
        <MobileDisclosure label="View related resources" className="pt-3 sm:pt-0">
        <div className="divide-y divide-metal-200 border-y border-metal-200 sm:mt-5">
          {articles.map((article) => (
            <Link key={article.slug} href={`/resources/${article.slug}`} aria-labelledby={`gas-resource-${article.slug}`} className="focus-ring group grid grid-cols-[88px_minmax(0,1fr)] items-center gap-3 py-3 sm:grid-cols-[128px_minmax(0,1fr)_auto] sm:gap-5">
              <div className="relative aspect-[16/10] bg-metal-50"><Image src={article.coverImage} alt={gasResourceCoverAlts[article.slug] ?? article.coverAlt} fill loading="lazy" sizes="(min-width: 640px) 128px, 88px" className="object-contain" /></div>
              <div className="min-w-0">
                <p className="text-[0.6875rem] font-semibold uppercase leading-4 tracking-[0.08em] text-industrial-700 sm:text-xs">{article.category}</p>
                <h3 id={`gas-resource-${article.slug}`} className="mt-1 text-sm font-semibold leading-5 text-navy-950 transition group-hover:text-industrial-700 sm:text-base sm:leading-6">{article.title}</h3>
              </div>
              <ArrowRight aria-hidden="true" size={18} className="hidden text-industrial-700 sm:block" />
            </Link>
          ))}
        </div>
        </MobileDisclosure>
      </Container>
    </section>
  );
}

function Heading({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  return (
    <div className="max-w-5xl">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-industrial-700">{eyebrow}</p>
      <h2 id={id} className="mt-2 scroll-mt-32 text-2xl font-semibold leading-tight text-navy-950 sm:text-3xl lg:scroll-mt-44">{title}</h2>
    </div>
  );
}
