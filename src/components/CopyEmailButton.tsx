"use client";

import { useEffect, useState } from "react";
import { trackAnalyticsEvent } from "@/lib/analytics";

export function CopyEmailButton({ email }: { email: string }) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!message) {
      return;
    }

    const timeout = window.setTimeout(() => setMessage(""), 2400);

    return () => window.clearTimeout(timeout);
  }, [message]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      setMessage("Select the address and copy it manually.");
      return;
    }

    setMessage("Email copied");
    trackAnalyticsEvent("contact_link_click", {
      contact_channel: "email_copy",
      page_path: window.location.pathname
    });
  }

  return (
    <span className="relative inline-flex">
      <button
        type="button"
        className="focus-ring select-text rounded-sm text-left transition hover:text-industrial-700"
        onClick={copyEmail}
        aria-label={`Copy email address ${email}`}
      >
        Email: {email}
      </button>
      {message ? (
        <span
          className="absolute right-0 top-full mt-2 whitespace-nowrap rounded-[4px] bg-navy-950 px-3 py-1.5 text-xs font-semibold text-white shadow-soft"
          role="status"
        >
          {message}
        </span>
      ) : null}
    </span>
  );
}
