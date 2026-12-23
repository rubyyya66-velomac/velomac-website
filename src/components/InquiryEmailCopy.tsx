"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { trackAnalyticsEvent } from "@/lib/analytics";
import styles from "./HomepageInquiry.module.css";

export function InquiryEmailCopy({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      setStatus("manual");
      return;
    }
    setStatus("copied");
    timer.current = window.setTimeout(() => setStatus("idle"), 2000);
    trackAnalyticsEvent("contact_link_click", {
      contact_channel: "email_copy",
      page_path: window.location.pathname
    });
  }

  return (
    <>
      <button type="button" onClick={copy} aria-label="Copy email address" title="Copy email address">
        {status === "copied" ? <Check size={18} aria-hidden /> : <Copy size={17} aria-hidden />}
      </button>
      <span className={styles.feedback} role="status">
        {status === "copied" ? "Email copied" : status === "manual" ? "Select the email address and copy it manually." : ""}
      </span>
    </>
  );
}
