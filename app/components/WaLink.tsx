"use client";

import type { ReactNode } from "react";
import { trackWhatsApp } from "../lib/clarity";
import { WHATSAPP_URL } from "../lib/whatsapp";

export default function WaLink({
  children,
  className = "",
  ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
      onClick={trackWhatsApp}
    >
      {children}
    </a>
  );
}
