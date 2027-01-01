"use client";

import React, { useMemo, useState } from "react";
import { Play, X, ZoomIn } from "lucide-react";
import { useSite } from "@/components/providers/SiteProvider";
import { extractYouTubeId } from "@/lib/format";
import type { GalleryItem } from "@/lib/types";

const categories = [
  { key: "all", label: "All", labelHi: "सभी" },
  { key: "deity", label: "Shri Khatu Shyam Ji", labelHi: "श्री खाटू श्याम जी" },
  { key: "temple", label: "Temple", labelHi: "मंदिर" },
  { key: "celebrations", label: "Celebrations", labelHi: "उत्सव" },
  { key: "bhajan", label: "Bhajan Sandhya", labelHi: "भजन संध्या" },
  { key: "community", label: "Community", labelHi: "समुदाय" },
  { key: "cultural", label: "Cultural", labelHi: "सांस्कृतिक" },
  { key: "videos", label: "Videos", labelHi: "वीडियो" },
];

export function GalleryGrid({
  items,
  limit,
  showFilters = true,
}: {
  items: GalleryItem[];
  limit?: number;
  showFilters?: boolean;
}) {
  const { locale } = useSite();
  const [activeCategory, setActiveCategory] = useState("all");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const filtered = useMemo(() => {
    const base =
      activeCategory === "all"
        ? items
        : activeCategory === "videos"
        ? items.filter((i) => i.media_type === "youtube" || i.category === "videos")
        : items.filter((i) => i.category === activeCategory);
    return limit ? base.slice(0, limit) : base;
  }, [items, activeCategory, limit]);

  const ytId = selected?.media_type === "youtube" ? extractYouTubeId(selected.media_url) : null;

  return (
    <div>
      {showFilters && (
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => {
            const active = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? "bg-maroon text-ivory shadow-sacred"
                    : "border border-gold/45 bg-ivory-card text-ink-soft hover:border-maroon hover:text-maroon"
                }`}
              >
                {locale === "hi" ? cat.labelHi : cat.label}
              </button>
            );
          })}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-gold/35 bg-ivory-card p-10 text-center text-sm text-ink-muted">
          No gallery items published in this category yet. Committee members can add photos or YouTube videos from the Admin Dashboard.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const title = locale === "hi" && item.title_hi ? item.title_hi : item.title_en;
            const thumb =
              item.media_type === "youtube"
                ? item.thumbnail_url ||
                  (extractYouTubeId(item.media_url)
                    ? `https://img.youtube.com/vi/${extractYouTubeId(item.media_url)}/hqdefault.jpg`
                    : "/images/event-bhajan-sandhya.jpg")
                : item.media_url;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className="group relative overflow-hidden rounded-3xl border border-gold/40 bg-maroon-deep text-left shadow-sacred transition hover:-translate-y-1 hover:border-gold focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={thumb}
                    alt={title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/85 via-maroon-dark/20 to-transparent opacity-90 transition group-hover:opacity-100" />
                <div className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/60 bg-maroon/75 text-gold-bright backdrop-blur-sm">
                  {item.media_type === "youtube" ? (
                    <Play className="h-4 w-4 fill-current" />
                  ) : (
                    <ZoomIn className="h-4 w-4" />
                  )}
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-bright">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-semibold text-ivory">
                    {title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-gold/60 bg-maroon-dark shadow-sacred-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close lightbox"
              className="absolute right-3 top-3 z-10 rounded-full border border-gold/50 bg-maroon-dark/80 p-2 text-ivory hover:text-gold-bright"
            >
              <X className="h-5 w-5" />
            </button>

            {selected.media_type === "youtube" && ytId ? (
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1`}
                  title={selected.title_en}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            ) : (
              <img
                src={selected.media_url}
                alt={selected.title_en}
                className="max-h-[75vh] w-full object-contain bg-black/40"
              />
            )}

            <div className="p-5 text-ivory">
              <h4 className="font-serif text-xl font-semibold text-gold-bright">
                {locale === "hi" && selected.title_hi ? selected.title_hi : selected.title_en}
              </h4>
              {selected.caption && (
                <p className="mt-1 text-sm text-ivory/80">{selected.caption}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
