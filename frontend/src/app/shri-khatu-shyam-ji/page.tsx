import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { LotusDivider, SectionHeading, TempleArchBand } from "@/components/ui/Ornaments";

export const metadata = {
  title: "Shri Khatu Shyam Ji",
  description:
    "Discover the sacred history, story of Barbarika, spiritual significance, and devotion of Shri Khatu Shyam Ji – Haare Ka Sahara.",
};

export default function DeityPage() {
  return (
    <div className="bg-ivory">
      <TempleArchBand
        title="Shri Khatu Shyam Ji"
        breadcrumb="Shri Khatu Shyam Ji"
        subtitle="हारे का सहारा, बाबा श्याम हमारा — The eternal emblem of devotion, courage, and selfless sacrifice."
      />

      <section className="lotus-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="arch-image-frame mx-auto max-w-md shadow-sacred-lg lg:sticky lg:top-28">
                <div className="overflow-hidden rounded-t-[999px] rounded-b-xl bg-maroon-deep">
                  <img
                    src="/images/shyam-baba-portrait.jpg"
                    alt="Shri Khatu Shyam Ji devotional portrait"
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
                <p className="mt-3 text-center font-hindi text-base font-medium text-maroon">
                  जय श्री श्याम
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div>
                <SectionHeading
                  eyebrow="Sacred Heritage"
                  title="The Spiritual Significance of Khatu Shyam Ji"
                  align="left"
                />
                <p className="mt-4 text-base leading-[1.85] text-ink-soft">
                  Shri Khatu Shyam Ji is one of the most deeply revered deities in northern and western India, especially across Rajasthan, Haryana, Delhi, and growing Hindu communities worldwide including Australia. In the devotional tradition of Kaliyuga, He is worshipped as an avatar of Lord Shri Krishna&apos;s boundless compassion — celebrated as <strong>Haare Ka Sahara</strong> (the support of the defeated and weary) and <strong>Sheesh Ka Dani</strong> (the giver of His head).
                </p>
              </div>

              <div className="temple-card rounded-3xl p-7">
                <h2 className="font-serif text-2xl font-semibold text-maroon">
                  The Story of Barbarika
                </h2>
                <div className="my-3 h-px w-16 bg-gold" />
                <div className="space-y-4 text-sm leading-[1.85] text-ink-soft sm:text-base">
                  <p>
                    In the epic Mahabharata tradition, Barbarika was the son of Ghatotkacha and Maurvi (Ahilawati), and the grandson of the mighty Pandava warrior Bhima. Blessed with divine boons and three infallible arrows (<em>Teen Baan</em>), Barbarika possessed the strength to conclude the Kurukshetra war within moments.
                  </p>
                  <p>
                    When asked by Lord Shri Krishna which side he would support, Barbarika answered with pure integrity: he had vowed to always fight on the side that was weaker, to uphold balance and dharma. Foreseeing the paradoxical outcome of such a vow, Krishna asked him for a supreme sacrifice (<em>daan</em>) to safeguard righteousness.
                  </p>
                  <p>
                    With fearless humility and unwavering devotion, Barbarika offered his own head so that dharma might prevail. Moved deeply by his sacrifice, Lord Shri Krishna granted him the eternal boon that in Kaliyuga he would be worshipped by Krishna&apos;s own name, <strong>Shyam</strong>, and that sincere prayers offered to him would bring grace, protection, and fulfilment to devotees in times of hardship.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {[
                  {
                    title: "Faith & Devotion",
                    desc: "Devotees turn to Baba Shyam with childlike honesty, trusting that sincere prayer carries light into every challenge.",
                  },
                  {
                    title: "Selfless Sacrifice",
                    desc: "Barbarika's offering reminds us that true greatness lies in humility, courage, and placing dharma above self-interest.",
                  },
                  {
                    title: "Ekadashi & Phalguna",
                    desc: "Shukla Paksha Ekadashi and the annual Phalguna Mahotsav are celebrated with floral shringar, bhajans, and sacred Nishan flags.",
                  },
                  {
                    title: "Living Community",
                    desc: "Here in Geelong, we honour these timeless values through collective prayer, service (seva), and cultural education.",
                  },
                ].map((c) => (
                  <div key={c.title} className="rounded-3xl border border-gold/40 bg-ivory-warm p-6">
                    <div className="inline-flex items-center gap-2 text-maroon">
                      <Sparkles className="h-4 w-4 text-gold-deep" />
                      <h3 className="font-serif text-xl font-semibold">{c.title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{c.desc}</p>
                  </div>
                ))}
              </div>

              <LotusDivider className="py-2" />

              <div className="flex flex-wrap gap-3">
                <Link href="/events" className="btn-maroon">Join Upcoming Bhajans</Link>
                <Link href="/temple-darshan" className="btn-outline-maroon">Temple &amp; Darshan Info</Link>
                <Link href="/donations" className="btn-gold">Support the Society</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
