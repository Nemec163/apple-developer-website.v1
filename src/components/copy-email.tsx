"use client";

import { useEffect, useRef, useState } from "react";

import { Check, CopySimple } from "@phosphor-icons/react";

import { CONTACT_EMAIL } from "@/lib/contact";
import { useLocale } from "@/lib/i18n";

type CopyEmailProps = {
  email?: string;
};

export function CopyEmail({ email = CONTACT_EMAIL }: CopyEmailProps) {
  const { copy } = useLocale();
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
      aria-label={
        copied ? copy.copyEmail.copiedAria : copy.copyEmail.copyAria.replace("{email}", email)
      }
      className="copy-email"
      data-cursor="link"
      data-state={copied ? "copied" : "idle"}
      onClick={handleCopy}
      type="button"
    >
      <span>{copied ? copy.copyEmail.copied : copy.copyEmail.copy}</span>
      <span aria-hidden="true">
        {copied ? <Check size={16} weight="bold" /> : <CopySimple size={16} weight="bold" />}
      </span>
    </button>
  );
}
