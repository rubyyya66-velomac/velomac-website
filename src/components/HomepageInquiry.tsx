import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homepage } from "@/content/homepage";
import { site } from "@/content/site";
import { ApplicationReviewLink } from "./ApplicationReviewLink";
import { TrackedContactLink } from "./TrackedContactLink";
import { InquiryEmailCopy } from "./InquiryEmailCopy";
import frame from "./HomepageFrame.module.css";
import styles from "./HomepageInquiry.module.css";

function PathContent({ heading, description, action }: {
  heading: string;
  description: string;
  action: string;
}) {
  return (
    <>
      <span className={styles.branch} aria-hidden="true">
        <svg viewBox="0 0 300 40" preserveAspectRatio="none" fill="none">
          <path d="M300 0 V8 Q300 18 290 18 H10 Q0 18 0 28 V40" vectorEffect="non-scaling-stroke" />
        </svg>
      </span>
      <h3>{heading}</h3>
      <p>{description}</p>
      <span className={styles.action}>{action}<ArrowRight size={18} aria-hidden /></span>
    </>
  );
}

export function HomepageInquiry() {
  const copy = homepage.bottomCta;
  return (
    <section id="inquiry" aria-labelledby="inquiry-title" data-application-review-entry
      className={`velomac-blue-surface ${styles.section}`}>
      <div className={frame.frame}>
        <p className={styles.eyebrow}>{copy.eyebrow}</p>
        <h2 id="inquiry-title">{copy.title}</h2>
        <p className={styles.intro}>{copy.text}</p>
        <div className={styles.paths}>
          <Link className={styles.path} href={copy.buttonHref}>
            <PathContent heading={copy.quoteHeading} description={copy.quoteDescription} action={copy.buttonLabel} />
          </Link>
          <ApplicationReviewLink className={styles.path} href={copy.reviewButtonHref}
            sourceType="homepage" sourceSection="bottom-selection-support">
            <PathContent heading={copy.reviewHeading} description={copy.reviewDescription} action={copy.reviewButtonLabel} />
          </ApplicationReviewLink>
        </div>
        <div className={styles.contact}>
          <span>{copy.emailPrompt}</span>
          <div className={styles.address}>
            <TrackedContactLink channel="email" href={`mailto:${site.email}`}>{site.email}</TrackedContactLink>
            <InquiryEmailCopy email={site.email} />
          </div>
        </div>
      </div>
    </section>
  );
}
