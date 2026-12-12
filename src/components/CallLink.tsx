"use client";

import type { ReactNode } from "react";
import { office, staticExport, type CallPlacement, type Language } from "@/lib/office";

type CallLinkProps = {
  language: Language;
  placement: CallPlacement;
  children: ReactNode;
  className?: string;
  label?: string;
};

export function CallLink({ language, placement, children, className, label }: CallLinkProps) {
  function countTap() {
    if (staticExport) return;
    if (navigator.doNotTrack === "1" || ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)) return;
    // Never delay the native telephone link or require JavaScript to place a call.
    void fetch("/api/call-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language, placement }),
      credentials: "omit",
      referrerPolicy: "no-referrer",
      keepalive: true,
    }).catch(() => { /* Counting is optional; no retry or client-side storage. */ });
  }

  return (
    <a className={className} href={office.href} onClick={countTap} aria-label={label}>
      {children}
    </a>
  );
}
