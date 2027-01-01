"use client";

import React, { useState } from "react";
import { Calendar, Clock, Download, MapPin, Share2, Check } from "lucide-react";
import { useSite } from "@/components/providers/SiteProvider";
import { formatMelbourneShortDate, formatTime12h } from "@/lib/format";
import type { EventItem } from "@/lib/types";

export function EventCard({
  event,
  onRegister,
}: {
  event: EventItem;
  onRegister: (event: EventItem) => void;
}) {
  const { locale, t } = useSite();
  const [copied, setCopied] = useState(false);

  const shortDate = formatMelbourneShortDate(event.event_date);
  const title = locale === "hi" && event.title_hi ? event.title_hi : event.title_en;
  const desc =
    locale === "hi" && event.short_description_hi
      ? event.short_description_hi
      : event.short_description_en;

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/events#${event.slug}`;
    if (navigator.share) {
      try {
        await navigator.share({ title, text: desc, url: shareUrl });
        return;
      } catch {
        // user cancelled or unavailable
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <article
      id={event.slug}
      className="temple-card group flex h-full flex-col overflow-hidden rounded-3xl"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-maroon-deep">
        <img
          src={event.image_url || "/images/event-bhajan-sandhya.jpg"}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/70 via-transparent to-transparent" />

        {/* Date Crest */}
        <div className="absolute left-4 top-4 rounded-2xl border border-gold/70 bg-ivory-card/95 px-3 py-2 text-center shadow-sacred backdrop-blur-sm">
          <p className="font-serif text-xl font-bold leading-none text-maroon">
            {shortDate.day}
          </p>
          <p className="mt-0.5 text-[10px] font-bold tracking-[0.14em] text-ink-soft">
            {shortDate.month}
          </p>
        </div>

        {/* Category Pill */}
        <span className="absolute bottom-3 left-4 rounded-full border border-gold/60 bg-maroon/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-gold-bright">
          {event.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-2xl font-semibold text-ink transition group-hover:text-maroon">
          {title}
        </h3>

        <div className="mt-3 space-y-1.5 text-xs text-ink-soft">
          <p className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-gold-deep" />
            <span>
              {shortDate.day} {shortDate.month} {shortDate.year}
            </span>
          </p>
          <p className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 shrink-0 text-gold-deep" />
            <span>
              {formatTime12h(event.start_time)}
              {event.end_time ? ` – ${formatTime12h(event.end_time)}` : ""} (Australia/Melbourne)
            </span>
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-deep" />
            <span>
              {event.location}
              {event.is_location_tbc && (
                <span className="ml-1.5 rounded bg-gold-soft px-1.5 py-0.5 text-[10px] font-semibold text-ink">
                  TBC
                </span>
              )}
            </span>
          </p>
        </div>

        <p className="mt-3.5 flex-1 text-sm leading-relaxed text-ink-soft">{desc}</p>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-gold/25 pt-4">
          {event.registration_open ? (
            <button
              type="button"
              onClick={() => onRegister(event)}
              className="btn-maroon flex-1 px-4 py-2 text-xs"
            >
              {t.common.registerNow}
            </button>
          ) : (
            <span className="flex-1 rounded-full bg-ivory-sand px-4 py-2 text-center text-xs font-medium text-ink-muted">
              Registration Closed
            </span>
          )}

          {event.poster_url && (
            <a
              href={event.poster_url}
              download
              title="Download Event Poster"
              aria-label={`Download poster for ${title}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 text-maroon transition hover:bg-gold/15"
            >
              <Download className="h-4 w-4" />
            </a>
          )}

          <button
            type="button"
            onClick={handleShare}
            title="Share Event"
            aria-label={`Share ${title}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 text-maroon transition hover:bg-gold/15"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-700" /> : <Share2 className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </article>
  );
}
