"use client";

import React from "react";
import { useSite } from "@/components/providers/SiteProvider";
import { sanitizeWhatsappHref } from "@/lib/format";

export function FloatingWhatsApp() {
  const { settings } = useSite();
  const href =
    settings.social_whatsapp ||
    (settings.whatsapp ? sanitizeWhatsappHref(settings.whatsapp) : null) ||
    "/contact";
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      aria-label="Contact Khatu Shyam Geelong via WhatsApp"
      title={isExternal ? "Chat on WhatsApp" : "Contact Us (WhatsApp TBC)"}
      className="fixed bottom-5 right-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full border-2 border-gold bg-[#1F7A4C] p-3.5 text-white shadow-sacred-lg transition hover:-translate-y-0.5 hover:bg-[#18663F] focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2"
    >
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.42 1.3-1.96 1.38-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.57.35.07.13.07.75-.17 1.43z" />
      </svg>
    </a>
  );
}
