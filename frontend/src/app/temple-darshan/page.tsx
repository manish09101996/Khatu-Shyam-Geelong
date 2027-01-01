import React from "react";
import Link from "next/link";
import { Clock, Flame, Info, MapPin, Music, Sun, Video } from "lucide-react";
import { fetchBootstrapData } from "@/lib/api";
import { extractYouTubeId } from "@/lib/format";
import { SectionHeading, TempleArchBand } from "@/components/ui/Ornaments";

export const metadata = {
  title: "Temple & Darshan",
  description:
    "View temple opening hours, morning and evening Aarti timings, Ekadashi special darshan, bhajan schedules, location, and visitor guidance for Khatu Shyam Geelong.",
};

export const dynamic = "force-dynamic";

export default async function TempleDarshanPage() {
  const { timings, settings } = await fetchBootstrapData();
  const liveYtId = settings.youtube_live_url
    ? extractYouTubeId(settings.youtube_live_url)
    : null;

  const iconFor = (cat: string) => {
    switch (cat) {
      case "aarti": return Flame;
      case "darshan": return Sun;
      case "bhajan": return Music;
      case "visitor_info": return Info;
      default: return Clock;
    }
  };

  return (
    <div className="bg-ivory">
      <TempleArchBand
        title="Temple & Darshan"
        breadcrumb="Temple & Darshan"
        subtitle="Opening hours, Aarti schedules, Ekadashi special darshan, bhajan gatherings, and visitor guidance (Australia/Melbourne time)."
      />

      <section className="lotus-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-start gap-3 rounded-2xl border border-gold/50 bg-gold-soft/45 p-4 text-sm text-ink">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-maroon" />
            <p>
              <strong>Editable Placeholder Notice:</strong> Official temple timings and street address are intentionally displayed as TBC until verified by the committee. Administrators can update every entry directly from the <strong>Admin Dashboard → Temple &amp; Darshan</strong>.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {timings.map((item) => {
              const Icon = iconFor(item.category);
              return (
                <div key={item.id} className="temple-card rounded-3xl p-7">
                  <div className="flex items-start justify-between gap-2">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/45 bg-ivory-warm text-maroon">
                      <Icon className="h-5 w-5" />
                    </div>
                    {item.is_placeholder && (
                      <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink">
                        TBC
                      </span>
                    )}
                  </div>
                  <h2 className="mt-4 font-serif text-2xl font-semibold text-ink">
                    {item.title_en}
                  </h2>
                  {item.title_hi && (
                    <p className="font-hindi text-xs text-maroon">{item.title_hi}</p>
                  )}
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                    {item.day_label}
                  </p>
                  <p className="mt-1 text-base font-semibold text-maroon">{item.time_label}</p>
                  {item.notes && (
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                      {item.notes}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Darshan Section */}
      <section id="live-darshan" className="border-y border-gold/30 bg-ivory-warm py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Online Devotion"
            title="Live Darshan"
            subtitle="When live broadcasts are scheduled through YouTube, devotees can join Aarti and Bhajan Sandhya online from anywhere in Australia."
          />

          <div className="mt-10 overflow-hidden rounded-3xl border border-gold/55 bg-maroon-dark shadow-sacred-lg">
            {liveYtId ? (
              <div className="aspect-video w-full">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${liveYtId}`}
                  title="Khatu Shyam Geelong Live Darshan"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center px-6 py-20 text-center text-ivory">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 bg-gold/15 text-gold-bright">
                  <Video className="h-7 w-7" />
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-gold-bright">
                  Live Stream Currently Offline
                </h3>
                <p className="mt-2 max-w-md text-sm text-ivory/80">
                  Live Darshan will appear here automatically once a YouTube Live URL is added in Admin Dashboard → Settings.
                </p>
                <Link href="/events" className="btn-gold mt-6 text-xs">
                  View Upcoming Gatherings
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Location Box */}
      <section className="lotus-surface py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="temple-card rounded-3xl p-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-ivory-warm text-maroon">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-maroon">
                  Location
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-ink">
                  {settings.address}
                </h3>
                <p className="mt-1 text-sm text-ink-soft">
                  Geelong, Victoria, Australia · All timings in Australia/Melbourne timezone.
                </p>
              </div>
            </div>
            <Link href="/contact" className="btn-maroon shrink-0">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
