import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ApplicationReviewLink } from "@/components/ApplicationReviewLink";
import { homepage } from "@/content/homepage";
import vortexConfiguration from "@/content/data/featured-vortex-solution.json";
import styles from "./FeaturedVortexSection.module.css";

const sensorHref = "/technology/non-wetted-piezoelectric-vortex-sensor";
const originalMeter = "/images/products/wide-turndown-anti-vibration-vortex-flowmeter.png";
const chapters = [
  { id: "product", number: "01", label: "Product" },
  { id: "vibration", number: "02", label: "Vibration" },
  { id: "sensor", number: "03", label: "Sensor" },
  { id: "range", number: "04", label: "Flow Range" }
] as const;

export function FeaturedVortexSection() {
  const vortex = homepage.featuredVortex;

  return (
    <section id="featured-vortex" className={styles.section} aria-labelledby="featured-vortex-title">
      <fieldset className={styles.presentation}>
        <legend className="sr-only">Featured Vortex chapter selection</legend>
        {chapters.map(({ id }, index) => (
          <input
            key={id}
            id={`vortex-${id}-control`}
            type="radio"
            name="featured-vortex-chapter"
            className={`sr-only ${styles.control}`}
            data-stage={id}
            defaultChecked={index === 0}
          />
        ))}

        <header className={styles.identity}>
          <p className={styles.eyebrow}>{vortex.eyebrow}</p>
          <p className={styles.progress} aria-hidden="true">
            {chapters.map(({ id, number }) => <span key={id} data-stage={id}>{number}</span>)}
            <span> / 04</span>
          </p>
        </header>

        <div className={styles.composition}>
          <div className={styles.editorial}>
            <h2 id="featured-vortex-title" className={styles.productTitle}>{vortex.title}</h2>
            <div className={styles.chapters}>
              <section className={styles.chapter} data-stage="product" aria-labelledby="vortex-reveal-heading">
                <h3 id="vortex-reveal-heading">Beyond the Vibration.</h3>
                <div>
                  <p>{vortex.description}</p>
                </div>
              </section>
              <section className={styles.chapter} data-stage="vibration" aria-labelledby="vortex-vibration-heading">
                <h3 id="vortex-vibration-heading">Built for Challenging Pipelines.</h3>
                <div>
                  <p>Adaptive filtering and digital signal analysis help distinguish the vortex signal from pipe vibration.</p>
                  <p className={styles.note}>Conceptual vibration illustration, not test data.</p>
                </div>
              </section>
              <section className={styles.chapter} data-stage="sensor" aria-labelledby="vortex-sensor-heading">
                <h3 id="vortex-sensor-heading">Designed for Serviceability.</h3>
                <div>
                  <p>On compatible models, the non-wetted core can be serviced with the meter body in place.</p>
                  <p className={styles.note}>Follow approved isolation procedures. Do not assume live, hot or pressurized service is safe.</p>
                  <Link href={sensorHref} className={`focus-ring ${styles.textLink} ${styles.sensorLink}`}>
                    View sensor technology <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </section>
              <section className={styles.chapter} data-stage="range" aria-labelledby="vortex-range-heading">
                <h3 id="vortex-range-heading">Define Your Operating Range.</h3>
                <div>
                  <p className={styles.range}>Up to <strong>{vortexConfiguration.flowEnvelope.value}</strong> turndown</p>
                  <p className={styles.note}>Available on selected configurations.</p>
                  <p>Define the minimum, normal and maximum operating flow before selecting a flowmeter.</p>
                </div>
              </section>
            </div>
            <div className={styles.actions}>
              <Link href={vortex.ctaHref} className={`focus-ring ${styles.textLink}`}>
                {vortex.ctaLabel} <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <ApplicationReviewLink
                sourceType="homepage"
                sourceSection="featured-vortex"
                productSlug={vortexConfiguration.parentProductSlug}
                className={`focus-ring ${styles.textLink} ${styles.secondary}`}
              >
                Request Application Review <ArrowRight size={15} aria-hidden="true" />
              </ApplicationReviewLink>
            </div>
          </div>

          <div className={styles.scene} data-vortex-scene>
            <div className={styles.signals} data-stage="vibration" aria-hidden="true">
              <svg viewBox="0 0 660 195" fill="none" preserveAspectRatio="none" focusable="false">
                <path d="M0 52c50-64 106-64 157 0s108 64 165 0 106-64 162 0 113 64 176 0M0 97c50-64 106-64 157 0s108 64 165 0 106-64 162 0 113 64 176 0M0 142c50-64 106-64 157 0s108 64 165 0 106-64 162 0 113 64 176 0" />
              </svg>
            </div>
            <div className={styles.meter} data-vortex-meter>
              <div className={vortex.image.src === originalMeter ? styles.normalized : styles.imageFit}>
                <Image
                  src={vortex.image.src}
                  alt={vortex.image.alt}
                  fill
                  loading="lazy"
                  sizes="(min-width: 1280px) 470px, (min-width: 768px) 41vw, (min-width: 640px) 320px, 70vw"
                  className={styles.meterImage}
                />
              </div>
            </div>
            <div className={styles.callout} data-stage="product" aria-hidden="true">Vortex transmitter</div>
            <div className={styles.callout} data-stage="vibration" aria-hidden="true">Adaptive signal filtering</div>
            <figure className={styles.sensorInset} data-stage="sensor">
              <Image src="/images/technology/non-wetted-sensor-structure.png" alt="Section view of a removable non-wetted vortex sensor core" width={54} height={188} loading="lazy" />
              <figcaption>Compatible removable sensor core</figcaption>
            </figure>
            <div className={styles.callout} data-stage="range" aria-hidden="true">Variable-flow applications</div>
          </div>
        </div>

        <div className={styles.index}>
          {chapters.map(({ id, number, label }) => (
            <label key={id} htmlFor={`vortex-${id}-control`} data-stage={id}>
              <span>{number}</span> {label}
            </label>
          ))}
        </div>
      </fieldset>
    </section>
  );
}
