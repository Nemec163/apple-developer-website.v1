"use client";

import { useEffect, useRef, useState } from "react";

import { Check, CopySimple } from "@phosphor-icons/react";

import { CONTACT_EMAIL } from "@/lib/contact";

type CopyEmailProps = {
  email?: string;
};

export function CopyEmail({ email = CONTACT_EMAIL }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    try {
      if (typeof navigator === "undefined" || !navigator.clipboard) {
        window.location.href = `mailto:${email}`;
        return;
      }

      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => setCopied(false), 1600);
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
      <span className="copy-email-label">{copied ? "Copied" : "Copy email"}</span>
      <span className="copy-email-icon" aria-hidden="true">
        {copied ? (
          <Check size={16} weight="bold" />
        ) : (
          <CopySimple size={16} weight="bold" />
        )}
      </span>
    </button>
  );
}
