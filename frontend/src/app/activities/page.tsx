import React from "react";
import Link from "next/link";
import { Calendar, Users } from "lucide-react";
import { fetchBootstrapData } from "@/lib/api";
import { SectionHeading, TempleArchBand } from "@/components/ui/Ornaments";

export const metadata = {
  title: "Cultural & Educational Activities",
  description:
    "Proposed Hindi language classes, Indian cultural education, spiritual workshops, children's activities, yoga, meditation, and community programs in Geelong.",
};

export const dynamic = "force-dynamic";

export default async function ActivitiesPage() {
  const { programs } = await fetchBootstrapData();

  return (
    <div className="bg-ivory">
      <TempleArchBand
        title="Cultural & Educational Activities"
        breadcrumb="Activities"
        subtitle="Nurturing Indian language, spiritual values, wellbeing, and joyful learning for families across Geelong."
      />

      <section className="lotus-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((prog) => (
              <article
                key={prog.id}
                className="temple-card flex flex-col overflow-hidden rounded-3xl"
              >
                <div className="relative h-52 overflow-hidden bg-maroon-deep">
                  <img
                    src={prog.image_url || "/images/activity-cultural-education.jpg"}
                    alt={prog.title_en}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-gold/60 bg-maroon/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-gold-bright">
                    {prog.status === "proposed" ? "Proposed" : prog.status}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-deep">
                    {prog.category}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-ink">
                    {prog.title_en}
                  </h2>
                  {prog.title_hi && (
                    <p className="font-hindi text-xs text-maroon">{prog.title_hi}</p>
                  )}
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                    {prog.description_en || prog.summary_en}
                  </p>
                  <div className="mt-5 space-y-2 border-t border-gold/25 pt-4 text-xs text-ink-muted">
                    <p className="flex items-center gap-2">
                      <Users className="h-3.5 w-3.5 text-gold-deep" />
                      Audience: <strong className="text-ink">{prog.audience}</strong>
                    </p>
                    <p className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-gold-deep" />
                      {prog.schedule_label}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 rounded-3xl border border-gold/50 bg-ivory-warm p-8 text-center shadow-sacred sm:p-10">
            <SectionHeading
              eyebrow="Express Interest"
              title="Help Launch Our Community Programs"
              subtitle="Whether you would like to enrol your family or volunteer as a teacher or coordinator, we would love to hear from you."
            />
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="/contact" className="btn-maroon">Enquire About Programs</Link>
              <Link href="/volunteer?type=volunteer" className="btn-gold">Volunteer to Teach</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
