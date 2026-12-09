"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/site";

/**
 * Copies the email address. If the clipboard is refused, it falls back to opening a mail app.
 * The result is announced politely for screen readers.
 */
export function CopyEmail({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex h-12 items-center justify-center rounded-full px-6 text-[0.95rem] font-semibold transition hover:opacity-90 ${className}`}
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  );
}
