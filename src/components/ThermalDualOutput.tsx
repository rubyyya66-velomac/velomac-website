import { ArrowRight, Cable, ChevronDown, Thermometer, Wind } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { thermalDualOutput } from "@/content/thermalDualOutput";
import { ApplicationReviewLink } from "@/components/ApplicationReviewLink";
import { Container } from "@/components/Layout";

const signals = [
  { label: "Flow Output", icon: Wind, color: "text-industrial-600" },
  { label: "Temperature Output", icon: Thermometer, color: "text-teal-700" }
];

export function ThermalDualOutput() {
  return (
    <section
      id="dual-output-configuration"
      aria-labelledby="dual-output-title"
      data-application-review-entry
      className="scroll-mt-28 bg-metal-50 py-9 sm:py-14 lg:py-16"
    >
      <Container>
        <div className="grid items-center gap-y-5 md:grid-cols-[2fr_3fr] md:gap-x-9 lg:gap-x-16">
          <header className="md:col-start-2 md:self-end">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase text-industrial-700">
              <span className="bg-industrial-600 px-2 py-1 text-white">New</span>
              Featured thermal mass configuration
            </p>
            <h2 id="dual-output-title" className="mt-3 text-[1.625rem] font-semibold leading-tight text-navy-950 sm:text-3xl lg:text-4xl xl:text-[2.5rem]">
              One Meter. <span className="block text-industrial-600">Two Independent Outputs.</span>
            </h2>
          </header>

          <figure className="flex h-full flex-col items-center justify-center gap-3 rounded-md bg-white p-4 md:col-start-1 md:row-span-2 md:row-start-1 md:p-6">
            <Image
              src={thermalDualOutput.image.src}
              alt={thermalDualOutput.image.alt}
              width={thermalDualOutput.image.width}
              height={thermalDualOutput.image.height}
              sizes="(min-width: 768px) 158px, (min-width: 640px) 124px, 102px"
              className="h-72 w-auto object-contain sm:h-[22rem] md:h-[28rem]"
            />
            <figcaption className="text-center text-sm text-slate-600">Dual-output insertion thermal mass flowmeter</figcaption>
          </figure>

          <div className="md:col-start-2 md:self-start">
            <p className="max-w-xl text-base leading-7 text-slate-600 lg:text-lg lg:leading-8">
              Monitor gas flow and temperature at the same time. Each signal connects to a separate analogue input on your control system.
            </p>
            <h3 className="mt-6 text-base font-semibold text-navy-950 lg:mt-8">Optional Dual Output Configuration</h3>
            <dl className="mt-3 grid gap-3 border-t border-metal-200 pt-4 lg:grid-cols-2 lg:gap-6 lg:pt-5">
              {signals.map(({ label, icon: Icon, color }) => (
                <div key={label} className="grid grid-cols-[auto_1fr_auto] items-center gap-x-2 sm:gap-x-3 lg:grid-cols-[auto_1fr]">
                  <dt className="contents">
                    <Icon aria-hidden="true" strokeWidth={1.7} className={`h-6 w-6 sm:h-8 sm:w-8 lg:row-span-2 ${color}`} />
                    <span className="text-sm font-medium text-slate-600 lg:text-base">{label}:</span>
                  </dt>
                  <dd className="whitespace-nowrap text-lg font-semibold text-navy-950 sm:text-xl lg:text-2xl">4–20 mA</dd>
                </div>
              ))}
            </dl>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-1 lg:mt-8">
              <Link
                href={thermalDualOutput.path}
                className="focus-ring inline-flex min-h-12 w-full items-center justify-center gap-3 bg-industrial-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-industrial-700 sm:w-fit lg:text-base"
              >
                Explore the Configuration <ArrowRight aria-hidden="true" size={18} />
              </Link>
              <ApplicationReviewLink
                href="#application-review"
                sourceType="product"
                sourceSection="dual-output-configuration"
                productSlug={thermalDualOutput.parentSlug}
                className="focus-ring inline-flex min-h-12 w-full items-center justify-center text-sm font-semibold text-industrial-700 hover:underline sm:w-fit lg:text-base"
              >
                Discuss Your Application
              </ApplicationReviewLink>
            </div>
          </div>
        </div>

        <details className="group mt-7 border-y border-metal-200 md:mt-10">
          <summary className="focus-ring flex cursor-pointer list-none items-center gap-3 py-5 text-base font-semibold text-navy-950 hover:text-industrial-700 sm:text-lg [&::-webkit-details-marker]:hidden">
            <Cable className="shrink-0 text-industrial-600" aria-hidden="true" size={22} />
            Wiring &amp; Signal Configuration
            <ChevronDown className="ml-auto shrink-0 group-open:rotate-180" aria-hidden="true" size={20} />
          </summary>
          <p className="max-w-3xl pb-6 leading-7 text-slate-600 sm:pl-[34px]">
            The control system needs one analogue input for gas flow and another for temperature. Check the terminal assignments and signal scaling for each input against the documentation supplied with your meter.
          </p>
        </details>
      </Container>
    </section>
  );
}
