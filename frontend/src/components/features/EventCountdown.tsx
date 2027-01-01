"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Calendar, Clock } from "lucide-react";
import { useSite } from "@/components/providers/SiteProvider";
import { formatMelbourneDate, formatTime12h } from "@/lib/format";
import type { EventItem } from "@/lib/types";

export function EventCountdown({ event }: { event?: EventItem }) {
  const { locale, t } = useSite();
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    if (!event) return;
    const targetIso = `${event.event_date}T${event.start_time || "18:00"}:00+11:00`;
    const targetMs = new Date(targetIso).getTime();

    const tick = () => {
      const diff = targetMs - Date.now();
      if (Number.isNaN(diff) || diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [event]);

  if (!event || !timeLeft) return null;

  const title = locale === "hi" && event.title_hi ? event.title_hi : event.title_en;

  return (
    <div className="mx-auto -mt-10 relative z-20 max-w-5xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-gold/55 bg-white p-5 shadow-sacred-lg sm:p-6">
        <div className="flex flex-col items-center justify-between gap-5 lg:flex-row">
          <div className="text-center lg:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-maroon">
              {t.sections.countdownLabel}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-ink">
              {title}
            </h3>
            <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-ink-soft lg:justify-start">
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-gold-deep" />
                {formatMelbourneDate(event.event_date)}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-gold-deep" />
                {formatTime12h(event.start_time)} (Melbourne)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3" aria-label="Event countdown">
            {[
              { value: timeLeft.days, label: locale === "hi" ? "दिन" : "Days" },
              { value: timeLeft.hours, label: locale === "hi" ? "घंटे" : "Hrs" },
              { value: timeLeft.minutes, label: locale === "hi" ? "मिनट" : "Min" },
              { value: timeLeft.seconds, label: locale === "hi" ? "सेकंड" : "Sec" },
            ].map((unit) => (
              <div
                key={unit.label}
                className="flex min-w-[60px] flex-col items-center rounded-2xl border border-gold/40 bg-ivory-warm px-3 py-2 sm:min-w-[68px]"
              >
                <span className="font-serif text-2xl font-bold leading-none text-maroon sm:text-3xl">
                  {String(unit.value).padStart(2, "0")}
                </span>
                <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          <Link href={`/events#${event.slug}`} className="btn-maroon shrink-0 px-5 py-2.5 text-xs">
            {t.common.registerNow}
          </Link>
        </div>
      </div>
    </div>
  );
}
