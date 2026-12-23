import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { homepage } from "@/content/homepage";
import { HeroMotion } from "@/components/HeroMotion";
import styles from "./HeroSection.module.css";

export function HeroSection() {
  const { hero, featuredVortex } = homepage;

  return (
    <section id="homepage-hero" aria-labelledby="homepage-hero-title" className={styles.hero}>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{hero.label}</p>
          <h1 id="homepage-hero-title" className={styles.title}>
            {hero.headline}
          </h1>
          <p className={styles.lead}>{hero.subheadline}</p>
          <div className={styles.actions}>
            <Link href={hero.primaryCta.href} className={`focus-ring ${styles.primary}`}>
              {hero.primaryCta.label}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href={hero.secondaryCta.href} className={`focus-ring ${styles.secondary}`}>
              {hero.secondaryCta.label}
              <ArrowDownRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <figure className={styles.figure}>
          <div className={styles.stage} data-hero-stage>
            <div aria-hidden="true" className={styles.backplate} />
            <div className={styles.productTravel} data-hero-product>
              <div className={styles.productEntry}>
                <Image
                  src={featuredVortex.image.src}
                  alt={featuredVortex.image.alt}
                  fill
                  priority
                  sizes="(min-width: 1280px) 470px, (min-width: 768px) 41vw, (min-width: 640px) 320px, 70vw"
                  className={styles.poster}
                />
              </div>
            </div>
          </div>
          <figcaption className={styles.caption}>
            <Link href={featuredVortex.ctaHref} className={`focus-ring ${styles.productLink}`}>
              {featuredVortex.title}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </figcaption>
        </figure>

        <nav aria-label="Measurement applications" className={styles.applications}>
          {hero.applicationChips.map(({ href, label }) => (
            <Link key={href} href={href} prefetch={false} className="focus-ring">{label}</Link>
          ))}
        </nav>
      </div>
      <HeroMotion heroId="homepage-hero" />
    </section>
  );
}
