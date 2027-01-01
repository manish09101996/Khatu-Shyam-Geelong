"use client";

import React, { useMemo, useState } from "react";
import { Calendar as CalendarIcon, LayoutGrid } from "lucide-react";
import { EventCard } from "@/components/features/EventCard";
import { EventRegisterModal } from "@/components/features/EventRegisterModal";
import { formatMelbourneDate, formatTime12h } from "@/lib/format";
import type { EventItem } from "@/lib/types";

export function EventsClient({ events }: { events: EventItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "calendar">("grid");
  const [registerEvent, setRegisterEvent] = useState<EventItem | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    events.forEach((e) => set.add(e.category));
    return Array.from(set);
  }, [events]);

  const filtered = useMemo(() => {
    return selectedCategory === "All"
      ? events
      : events.filter((e) => e.category === selectedCategory);
  }, [events, selectedCategory]);

  // Group events by Month Year for dynamic calendar list view
  const groupedByMonth = useMemo(() => {
    const map = new Map<string, EventItem[]>();
    filtered.forEach((ev) => {
      const dt = new Date(`${ev.event_date}T12:00:00+11:00`);
      const key = Number.isNaN(dt.getTime())
        ? "Upcoming"
        : dt.toLocaleString("en-AU", {
            month: "long",
            year: "numeric",
            timeZone: "Australia/Melbourne",
          });
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(ev);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <div>
      <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                selectedCategory === cat
                  ? "bg-maroon text-ivory shadow-sacred"
                  : "border border-gold/45 bg-ivory-card text-ink-soft hover:border-maroon hover:text-maroon"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="inline-flex rounded-full border border-gold/45 bg-ivory-card p-1">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              viewMode === "grid" ? "bg-maroon text-ivory" : "text-ink-soft hover:text-maroon"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" /> Cards
          </button>
          <button
            type="button"
            onClick={() => setViewMode("calendar")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              viewMode === "calendar" ? "bg-maroon text-ivory" : "text-ink-soft hover:text-maroon"
            }`}
          >
            <CalendarIcon className="h-3.5 w-3.5" /> Calendar
          </button>
        </div>
      </div>

      {viewMode === "grid" ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ev) => (
            <EventCard
              key={ev.id}
              event={ev}
              onRegister={(e) => setRegisterEvent(e)}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          {groupedByMonth.map(([month, monthEvents]) => (
            <div key={month} className="temple-card overflow-hidden rounded-3xl">
              <div className="border-b border-gold/40 bg-maroon px-6 py-3.5 text-ivory">
                <h2 className="font-serif text-xl font-semibold text-gold-bright">
                  {month}
                </h2>
              </div>
              <div className="divide-y divide-gold/25">
                {monthEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-maroon">
                        {formatMelbourneDate(ev.event_date)} · {formatTime12h(ev.start_time)} (Melbourne)
                      </p>
                      <h3 className="mt-1 font-serif text-xl font-semibold text-ink">
                        {ev.title_en}
                      </h3>
                      <p className="text-xs text-ink-soft">{ev.location}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setRegisterEvent(ev)}
                      className="btn-gold shrink-0 px-5 py-2 text-xs"
                    >
                      Register
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <EventRegisterModal
        event={registerEvent}
        onClose={() => setRegisterEvent(null)}
      />
    </div>
  );
}
