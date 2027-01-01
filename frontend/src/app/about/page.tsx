import React from "react";
import Link from "next/link";
import {
  BookOpen,
  Flame,
  Flower2,
  HandHeart,
  Sparkles,
  Users,
} from "lucide-react";
import { fetchBootstrapData } from "@/lib/api";
import { SacredCornerBorder, SectionHeading, TempleArchBand } from "@/components/ui/Ornaments";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Khatu Shyam Geelong – Cultural and Educational Society, dedicated to spirituality, Indian culture, education, and community fellowship in Geelong, Victoria, Australia.",
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const { settings } = await fetchBootstrapData();

  const pillars = [
    { icon: Flame, title: "Spiritual Growth", desc: "Encouraging prayer, gratitude, inner peace, and connection with the teachings of Shri Khatu Shyam Ji." },
    { icon: Flower2, title: "Cultural Preservation", desc: "Passing on Indian traditions, music, festivals, and family values across generations in Australia." },
    { icon: Users, title: "Community Engagement", desc: "Creating a welcoming, inclusive gathering place for families, students, seniors, and newcomers in Geelong." },
    { icon: Sparkles, title: "Religious Celebrations", desc: "Organising dignified observances of Ekadashi, Phalguna Mahotsav, Janmashtami, Holi, and Diwali." },
    { icon: BookOpen, title: "Educational Activities", desc: "Planning Hindi language learning, spiritual workshops, yoga, and children's cultural classes." },
    { icon: HandHeart, title: "Seva & Charity", desc: "Living the spirit of selfless service through hospitality, prasad sharing, and community care." },
  ];

  return (
    <div className="bg-ivory">
      <TempleArchBand
        title="About Us"
        breadcrumb="About Us"
        subtitle="Building a spiritual, cultural, and educational home for devotees and families across Geelong and Victoria."
      />

      <section className="lotus-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeading
                eyebrow="Who We Are"
                title="Khatu Shyam Geelong – Cultural and Educational Society"
                align="left"
              />
              <p className="text-base leading-[1.85] text-ink-soft">
                Inspired by the timeless grace of Shri Khatu Shyam Ji — lovingly known as <em>Haare Ka Sahara</em> — our society brings together devotion, Indian cultural heritage, education, and compassionate service in the heart of Geelong, Victoria, Australia.
              </p>
              <p className="text-base leading-[1.85] text-ink-soft">
                Whether you have lived in Australia for decades, recently arrived as a family or student, or simply wish to explore Hindu spirituality and Indian culture in a peaceful, respectful setting, you are warmly welcomed into our Shyam family.
              </p>
              <div className="rounded-2xl border border-gold/45 bg-ivory-warm p-5 text-sm text-ink-soft">
                <p className="font-semibold text-maroon">Official Registration &amp; Location</p>
                <p className="mt-1">
                  <strong>{settings.abn_placeholder}</strong> · {settings.address} · Phone:{" "}
                  <a href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`} className="text-maroon hover:underline">
                    {settings.phone}
                  </a>{" "}
                  · Email:{" "}
                  <a href={`mailto:${settings.email}`} className="text-maroon hover:underline">
                    {settings.email}
                  </a>
                </p>
                <p className="mt-1.5 text-xs text-ink-muted">
                  Regular temple timings and tax-deductible status are not claimed unless officially confirmed by the Society.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/membership" className="btn-maroon">Become a Member</Link>
                <Link href="/volunteer" className="btn-gold">Volunteer / Seva</Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SacredCornerBorder className="rounded-3xl border border-gold/45 bg-ivory-card p-3 shadow-sacred-lg">
                <img
                  src="/images/welcome-aarti.jpg"
                  alt="Brass aarti thali and sacred diyas"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </SacredCornerBorder>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-gold/30 bg-ivory-warm py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Guiding Pillars"
            title="Mission & Values"
            subtitle="Rooted in devotion, integrity, inclusivity, and selfless service."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="temple-card rounded-3xl p-7">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-ivory-warm text-maroon">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-ink">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
