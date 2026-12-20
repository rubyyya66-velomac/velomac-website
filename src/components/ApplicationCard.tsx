import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Application } from "@/types/content";
import styles from "./HomepageApplications.module.css";

type ApplicationCardProps = {
  application: Application;
  sequence: number;
  summary: string;
  position: string;
  image: Application["image"];
};

export function ApplicationCard({ application, sequence, summary, position, image }: ApplicationCardProps) {
  const titleId = `home-application-${application.slug}-title`;
  const descriptionId = `home-application-${application.slug}-summary`;

  return (
    <Link
      href={`/applications/${application.slug}`}
      prefetch={false}
      className={styles.card}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        loading="lazy"
        sizes="(min-width: 1360px) 406px, (min-width: 1280px) calc((100vw - 144px) / 3), (min-width: 1024px) calc((100vw - 128px) / 3), (min-width: 640px) calc((100vw - 78px) / 2), (min-width: 360px) calc(100vw - 40px), calc(100vw - 32px)"
        className={styles.image}
        style={{ objectPosition: position }}
      />

      <span className={styles.index} aria-hidden="true">{String(sequence).padStart(2, "0")}</span>
      <div className={styles.caption}>
        <div>
          <h3 id={titleId}>{application.title}</h3>
          <p id={descriptionId}>{summary}</p>
        </div>
        <ArrowUpRight className={styles.arrow} size={21} strokeWidth={1.75} aria-hidden="true" />
      </div>
    </Link>
  );
}
