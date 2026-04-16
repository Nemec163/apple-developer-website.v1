"use client";

import { useState } from "react";

import { CONTACT_EMAIL } from "@/lib/contact";

type CopyEmailProps = {
  email?: string;
};

export function CopyEmail({ email = CONTACT_EMAIL }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      if (typeof navigator === "undefined" || !navigator.clipboard) {
        window.location.href = `mailto:${email}`;
        return;
      }

      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      aria-label={copied ? "Email copied" : `Copy ${email} to clipboard`}
      className="copy-email"
      data-state={copied ? "copied" : "idle"}
      onClick={handleCopy}
      type="button"
    >
      <span className="copy-email-label">
        {copied ? "Copied" : "Copy"}
      </span>
      <span className="copy-email-icon" aria-hidden="true">
        {copied ? (
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="6" y="6" width="10" height="10" rx="2" />
            <path d="M4 13V5a1 1 0 0 1 1-1h8" />
          </svg>
        )}
      </span>
    </button>
  );
}
