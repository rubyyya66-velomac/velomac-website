import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { applications } from "@/content/applications";
import { homepage } from "@/content/homepage";
import { ApplicationCard } from "./ApplicationCard";
import frame from "./HomepageFrame.module.css";
import styles from "./HomepageApplications.module.css";

export function HomepageApplications() {
  const preview = homepage.applicationsPreview;
  const cards = preview.cards.flatMap(({ slug, summary, imageSrc, imageAlt, position }) => {
    const application = applications.find((entry) => entry.slug === slug);
    return application ? [{
      application,
      summary,
      position,
      image: {
        src: imageSrc ?? application.image.src,
        alt: imageAlt ?? application.image.alt
      }
    }] : [];
  });

  return (
    <section id="homepage-applications" className={styles.section} aria-labelledby="homepage-applications-title">
      <div className={frame.frame}>
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>{preview.eyebrow}</p>
            <h2 id="homepage-applications-title">{preview.title}</h2>
            <p className={styles.intro}>{preview.description}</p>
          </div>
          <Link href="/applications" className={`focus-ring ${styles.catalog}`}>
            Explore All Applications <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </header>

        <ul className={styles.grid}>
          {cards.map((card, index) => (
            <li key={card.application.slug}>
              <ApplicationCard {...card} sequence={index + 1} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
