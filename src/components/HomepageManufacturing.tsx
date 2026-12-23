import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homepage } from "@/content/homepage";
import { site } from "@/content/site";
import { ApplicationReviewLink } from "./ApplicationReviewLink";
import { ManufacturingGallery } from "./ManufacturingGallery";
import frame from "./HomepageFrame.module.css";
import styles from "./HomepageManufacturing.module.css";

export function HomepageManufacturing() {
  const { manufacturing, technology, whyVelomac } = homepage;
  const configuration = whyVelomac.notes.find(({ title }) => title === "Factory-Close Configuration");
  const inspection = whyVelomac.notes.find(({ title }) => title === "In-House Calibration");

  return (
    <section id="technology" className={styles.section} aria-labelledby="homepage-manufacturing-title" data-application-review-entry>
      <div className={frame.frame}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>{manufacturing.eyebrow}</p>
            <h2 id="homepage-manufacturing-title">{manufacturing.title}</h2>
            <p className={styles.intro}>{manufacturing.description}</p>
          </div>
          <Link href={technology.ctaHref} className={`focus-ring ${styles.link}`}>
            {technology.ctaLabel} <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </header>

        <ManufacturingGallery processes={manufacturing.processes} initialId={manufacturing.defaultProcess} />

        <section className={styles.proof} aria-labelledby="manufacturing-figures">
          <div className={styles.proofHeader}>
            <h3 id="manufacturing-figures">{manufacturing.figuresHeading}</h3>
            <p>{site.timelineLine}</p>
          </div>
          <dl className={styles.figures}>
            {whyVelomac.stats.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.support}>
            <p>{inspection?.text} {configuration?.text}</p>
            <ApplicationReviewLink sourceType="homepage" sourceSection="manufacturing" className={`focus-ring ${styles.link}`}>
              {manufacturing.reviewLabel} <ArrowRight size={17} aria-hidden="true" />
            </ApplicationReviewLink>
          </div>
        </section>

        <nav className={styles.engineering} aria-labelledby="manufacturing-engineering">
          <h3 id="manufacturing-engineering">{technology.eyebrow}</h3>
          <ul>
            {technology.capabilities.map(({ number, title, description, href }) => (
              <li key={href}>
                <Link href={href} className={`focus-ring ${styles.entry}`}>
                  <span className={styles.number} aria-hidden="true">{number}</span>
                  <span><strong>{title}</strong><span>{description}</span></span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
