"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Clock,
  Flame,
  Flower2,
  Globe2,
  HandHeart,
  Heart,
  HeartHandshake,
  Info,
  Mail,
  MapPin,
  Music,
  Phone,
  Sparkles,
  Sun,
  Users,
  Video,
} from "lucide-react";
import { useSite } from "@/components/providers/SiteProvider";
import {
  LotusDivider,
  SacredCornerBorder,
  SectionHeading,
} from "@/components/ui/Ornaments";
import { EventCountdown } from "@/components/features/EventCountdown";
import { EventCard } from "@/components/features/EventCard";
import { EventRegisterModal } from "@/components/features/EventRegisterModal";
import { GalleryGrid } from "@/components/features/GalleryGrid";
import { DonationWidget } from "@/components/features/DonationWidget";
import { ContactForm } from "@/components/features/ContactForm";
import { extractYouTubeId, sanitizeWhatsappHref } from "@/lib/format";
import type { BootstrapPayload } from "@/lib/api";
import type { EventItem } from "@/lib/types";

const MISSION_CARDS = [
  {
    icon: Flame,
    title: "Spiritual Growth",
    titleHi: "आध्यात्मिक उन्नति",
    desc: "Nurturing daily prayer, devotion to Shri Khatu Shyam Ji, inner peace, and mindful living rooted in Sanatan Dharma.",
  },
  {
    icon: Flower2,
    title: "Cultural Preservation",
    titleHi: "सांस्कृतिक संरक्षण",
    desc: "Honouring Indian heritage, sacred traditions, classical arts, music, and values for present and future generations.",
  },
  {
    icon: Users,
    title: "Community Engagement",
    titleHi: "सामुदायिक जुड़ाव",
    desc: "Building a warm, inclusive sanctuary in Geelong where families, seniors, youth, and newcomers feel at home.",
  },
  {
    icon: Sparkles,
    title: "Religious Celebrations",
    titleHi: "धार्मिक उत्सव",
    desc: "Celebrating Ekadashi, Phalguna Mahotsav, Janmashtami, Holi, Diwali, and Bhajan Sandhya together in devotion.",
  },
  {
    icon: BookOpen,
    title: "Educational Activities",
    titleHi: "शैक्षिक गतिविधियाँ",
    desc: "Supporting Hindi language learning, cultural workshops, yoga, spiritual study, and children's heritage programs.",
  },
  {
    icon: HandHeart,
    title: "Seva & Charity",
    titleHi: "सेवा एवं परोपकार",
    desc: "Inspiring selfless service (seva), prasad sharing, mutual care, and compassionate outreach across Victoria.",
  },
];

export function HomeClient({ data }: { data: BootstrapPayload }) {
  const { locale, t, settings } = useSite();
  const [registerEvent, setRegisterEvent] = useState<EventItem | null>(null);

  const banner = data.banner;
  const welcomeBlock = data.page_blocks.find(
    (b) => b.page_slug === "home" && b.section_key === "welcome"
  );
  const deityBlock = data.page_blocks.find(
    (b) => b.page_slug === "home" && b.section_key === "deity"
  );

  const nextFeaturedEvent =
    data.events.find((e) => e.is_featured) || data.events[0];

  const featuredEvents = data.events.slice(0, 6);
  const liveYtId = settings.youtube_live_url
    ? extractYouTubeId(settings.youtube_live_url)
    : null;
  const waHref =
    settings.social_whatsapp ||
    (settings.whatsapp ? sanitizeWhatsappHref(settings.whatsapp) : null) ||
    "/contact";

  const timingIcon = (cat: string) => {
    switch (cat) {
      case "aarti":
        return <Flame className="h-5 w-5 text-maroon" />;
      case "darshan":
        return <Sun className="h-5 w-5 text-maroon" />;
      case "bhajan":
        return <Music className="h-5 w-5 text-maroon" />;
      case "visitor_info":
        return <Info className="h-5 w-5 text-maroon" />;
      default:
        return <Clock className="h-5 w-5 text-maroon" />;
    }
  };

  return (
    <div className="bg-ivory">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[600px] overflow-hidden bg-maroon-dark sm:min-h-[660px] lg:min-h-[700px] flex items-center">
        <img
          src={banner.image_url || "/images/hero-shyam-temple.jpg"}
          alt="Shri Khatu Shyam Temple Architecture with Golden Illumination"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Refined maroon-to-transparent devotional scrim for crisp typography */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(48, 8, 8, 0.90) 0%, rgba(71, 0, 0, 0.72) 44%, rgba(71, 0, 0, 0.20) 78%, rgba(48, 8, 8, 0.35) 100%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-maroon-dark/80 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-24 pt-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl animate-fade-up">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold/55 bg-maroon-dark/65 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-bright backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {locale === "hi" && banner.eyebrow_hi
                ? banner.eyebrow_hi
                : banner.eyebrow_en || t.hero.smallHeading}
            </div>

            <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ivory sm:text-5xl lg:text-6xl">
              {locale === "hi" && banner.heading_hi
                ? banner.heading_hi
                : banner.heading_en || t.hero.mainHeading}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/90 sm:text-lg">
              {locale === "hi" && banner.subheading_hi
                ? banner.subheading_hi
                : banner.subheading_en || t.hero.subHeading}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="h-px w-10 bg-gold" />
              <p className="font-hindi text-lg font-medium tracking-wide text-gold-bright sm:text-xl">
                {banner.hindi_verse || t.hero.hindiVerse}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href="/temple-darshan" className="btn-maroon border border-gold/60 bg-maroon px-6 py-3">
                {t.hero.exploreTemple}
              </Link>
              <Link href="/events" className="btn-outline-gold px-6 py-3">
                {t.hero.upcomingEvents}
              </Link>
              <Link href="/donations" className="btn-gold px-7 py-3">
                {t.hero.donateNow}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Event Countdown Card */}
      <EventCountdown event={nextFeaturedEvent} />

      {/* 2. WELCOME SECTION */}
      <section className="lotus-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow={locale === "hi" ? "जय श्री श्याम" : "Jai Shri Shyam"}
                title={
                  locale === "hi" && welcomeBlock?.title_hi
                    ? welcomeBlock.title_hi
                    : welcomeBlock?.title_en || t.sections.welcomeHeading
                }
                align="left"
              />
              <p className="mt-4 text-base leading-[1.85] text-ink-soft">
                {locale === "hi" && welcomeBlock?.body_hi
                  ? welcomeBlock.body_hi
                  : welcomeBlock?.body_en}
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {[
                  { label: "Devotion", hi: "श्रद्धा एवं भक्ति" },
                  { label: "Heritage", hi: "भारतीय संस्कृति" },
                  { label: "Education", hi: "शिक्षा एवं सेवा" },
                ].map((pill) => (
                  <div
                    key={pill.label}
                    className="rounded-2xl border border-gold/40 bg-ivory-card px-4 py-3 text-center"
                  >
                    <p className="font-serif text-lg font-semibold text-maroon">
                      {pill.label}
                    </p>
                    <p className="font-hindi text-[11px] text-ink-muted">{pill.hi}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/about" className="btn-maroon">
                  {t.sections.readMore}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SacredCornerBorder className="rounded-3xl border border-gold/45 bg-ivory-card p-3 shadow-sacred-lg">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={welcomeBlock?.image_url || "/images/welcome-aarti.jpg"}
                    alt="Brass aarti thali with glowing diyas and marigold flowers"
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </SacredCornerBorder>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT SHRI KHATU SHYAM JI */}
      <section className="relative border-y border-gold/30 bg-ivory-warm py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <div className="arch-image-frame mx-auto max-w-md shadow-sacred-lg">
                <div className="overflow-hidden rounded-t-[999px] rounded-b-xl bg-maroon-deep">
                  <img
                    src={deityBlock?.image_url || "/images/shyam-baba-portrait.jpg"}
                    alt="Devotional portrait of Shri Khatu Shyam Ji adorned with golden mukut and floral garlands"
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <SectionHeading
                eyebrow={locale === "hi" ? "हारे का सहारा" : "Haare Ka Sahara"}
                title={
                  locale === "hi" && deityBlock?.title_hi
                    ? deityBlock.title_hi
                    : deityBlock?.title_en || t.sections.aboutDeityHeading
                }
                align="left"
              />
              <p className="mt-4 text-base leading-[1.85] text-ink-soft">
                {locale === "hi" && deityBlock?.body_hi
                  ? deityBlock.body_hi
                  : deityBlock?.body_en}
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {[
                  {
                    title: "The Story of Barbarika",
                    desc: "Grandson of Bhima and son of Ghatotkacha, honoured for selfless sacrifice and devotion to dharma.",
                  },
                  {
                    title: "Sheesh Ka Dani",
                    desc: "Offering his head willingly to uphold righteousness, blessed forever with Lord Krishna's own name 'Shyam'.",
                  },
                  {
                    title: "Faith & Grace",
                    desc: "Known across generations as the compassionate refuge for those seeking strength, hope, and serenity.",
                  },
                  {
                    title: "Living Tradition",
                    desc: "Celebrated through Ekadashi prayers, Phalguna Mahotsav, Nishan offerings, and heartfelt bhajans.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-gold/35 bg-ivory-card p-4"
                  >
                    <h3 className="font-serif text-lg font-semibold text-maroon">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link href="/shri-khatu-shyam-ji" className="btn-gold">
                  {t.sections.learnMore}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR MISSION */}
      <section className="lotus-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={locale === "hi" ? "हमारे आदर्श" : "Our Purpose"}
            title={t.sections.missionHeading}
            subtitle={t.sections.missionSub}
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MISSION_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="temple-card rounded-3xl p-7 text-center"
                >
                  <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full border border-gold/55 bg-ivory-warm text-maroon">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-ink">
                    {locale === "hi" ? card.titleHi : card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. TEMPLE & DARSHAN */}
      <section className="maroon-surface relative border-y border-gold/45 py-20 text-ivory sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={locale === "hi" ? "आरती एवं समय-सारिणी" : "Sacred Schedule"}
            title={t.sections.templeHeading}
            subtitle={t.sections.templeSub}
            light
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.timings.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl border border-gold/45 bg-ivory-card p-6 text-ink shadow-sacred"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-gold/45 bg-ivory-warm">
                    {timingIcon(item.category)}
                  </div>
                  {item.is_placeholder && (
                    <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink">
                      Editable TBC
                    </span>
                  )}
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-ink">
                  {locale === "hi" && item.title_hi ? item.title_hi : item.title_en}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-maroon">
                  {item.day_label}
                </p>
                <p className="mt-2 text-sm font-medium text-ink">{item.time_label}</p>
                {item.notes && (
                  <p className="mt-2 text-xs leading-relaxed text-ink-soft">
                    {item.notes}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-3xl border border-gold/45 bg-maroon-dark/65 p-6 backdrop-blur-sm md:flex-row">
            <div className="flex items-start gap-3 text-left">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-bright" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-bright">
                  Temple Location · Australia/Melbourne
                </p>
                <p className="mt-0.5 text-sm text-ivory/90">{settings.address}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {liveYtId && (
                <Link href="/temple-darshan#live-darshan" className="btn-outline-gold px-5 py-2 text-xs">
                  <Video className="h-4 w-4" />
                  Live Darshan
                </Link>
              )}
              <Link href="/temple-darshan" className="btn-gold px-6 py-2.5 text-xs">
                Full Darshan Details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. UPCOMING EVENTS & FESTIVALS */}
      <section className="lotus-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={locale === "hi" ? "सामुदायिक उत्सव" : "Gatherings & Celebrations"}
            title={t.sections.eventsHeading}
            subtitle={t.sections.eventsSub}
          />
          <p className="mt-2 text-center text-xs text-ink-muted">
            {t.common.timezoneNote}
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredEvents.map((ev) => (
              <EventCard
                key={ev.id}
                event={ev}
                onRegister={(e) => setRegisterEvent(e)}
              />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/events" className="btn-outline-maroon px-8 py-3">
              <Calendar className="h-4 w-4" />
              {t.sections.viewAllEvents}
            </Link>
          </div>
        </div>
      </section>

      {/* 7. CULTURAL & EDUCATIONAL ACTIVITIES */}
      <section className="border-y border-gold/30 bg-ivory-warm py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={locale === "hi" ? "संस्कृति और शिक्षा" : "Learning & Heritage"}
            title={t.sections.activitiesHeading}
            subtitle={t.sections.activitiesSub}
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.programs.map((prog) => (
              <div
                key={prog.id}
                className="temple-card flex flex-col overflow-hidden rounded-3xl"
              >
                <div className="relative h-44 overflow-hidden bg-maroon-deep">
                  <img
                    src={prog.image_url || "/images/activity-cultural-education.jpg"}
                    alt={prog.title_en}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute right-3 top-3 rounded-full border border-gold/60 bg-ivory-card/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-maroon">
                    {prog.status === "proposed" ? "Proposed Program" : prog.status}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-deep">
                    {prog.category}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-ink">
                    {locale === "hi" && prog.title_hi ? prog.title_hi : prog.title_en}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
                    {locale === "hi" && prog.summary_hi ? prog.summary_hi : prog.summary_en}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-gold/25 pt-3 text-xs text-ink-muted">
                    <span>{prog.audience}</span>
                    <span className="font-medium text-maroon">{prog.schedule_label}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/activities" className="btn-maroon">
              Explore All Programs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. DONATION SECTION */}
      <section id="donate" className="lotus-surface py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={locale === "hi" ? "दान एवं सहयोग" : "Support Our Mission"}
            title={t.sections.donationHeading}
            subtitle={t.sections.donationDesc}
          />
          <div className="mt-10">
            <DonationWidget compact />
          </div>
        </div>
      </section>

      {/* 9. PHOTO & VIDEO GALLERY */}
      <section className="border-y border-gold/30 bg-ivory-warm py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={locale === "hi" ? "दर्शन एवं स्मृतियाँ" : "Sacred Moments"}
            title={t.sections.galleryHeading}
            subtitle={t.sections.gallerySub}
          />
          <div className="mt-10">
            <GalleryGrid items={data.gallery} limit={6} showFilters />
          </div>
          <div className="mt-10 text-center">
            <Link href="/gallery" className="btn-outline-maroon px-8">
              View Full Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. MEMBERSHIP & VOLUNTEER SECTION */}
      <section className="maroon-surface py-20 text-ivory sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={locale === "hi" ? "परिवार से जुड़ें" : "Join Our Community"}
            title={t.sections.membershipHeading}
            subtitle={t.sections.membershipSub}
            light
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                icon: Users,
                title: "Become a Member",
                desc: "Support society governance and community growth.",
                href: "/membership",
              },
              {
                icon: Heart,
                title: "Become a Volunteer",
                desc: "Contribute time and skills to events and education.",
                href: "/volunteer?type=volunteer",
              },
              {
                icon: HandHeart,
                title: "Participate in Seva",
                desc: "Serve humbly in prasad, hospitality, and prayer halls.",
                href: "/volunteer?type=seva",
              },
              {
                icon: Award,
                title: "Sponsor an Event",
                desc: "Support Bhajan Sandhya, Ekadashi, or major festivals.",
                href: "/volunteer?type=sponsor",
              },
              {
                icon: Globe2,
                title: "Cultural Activities",
                desc: "Enrol in Hindi classes, yoga, and family workshops.",
                href: "/activities",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex flex-col rounded-3xl border border-gold/45 bg-maroon-dark/55 p-6 text-center transition hover:-translate-y-1 hover:border-gold hover:bg-maroon-dark/80"
                >
                  <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-gold/10 text-gold-bright transition group-hover:bg-gold group-hover:text-ink">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-ivory/80">
                    {item.desc}
                  </p>
                  <span className="mt-4 inline-flex items-center justify-center gap-1 text-xs font-semibold text-gold-bright">
                    Get Involved <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. CONTACT & LOCATION SECTION */}
      <section className="lotus-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={locale === "hi" ? "हमसे जुड़ें" : "Reach Out"}
            title={t.sections.contactHeading}
            subtitle={t.sections.contactSub}
          />

          <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5 flex flex-col">
              <div className="temple-card flex-1 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-maroon">
                      Organisation
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-ink">
                      {settings.org_name}
                    </h3>
                  </div>
                  <LotusDivider className="justify-start" />
                  <ul className="space-y-4 text-sm text-ink-soft">
                    <li className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-maroon" />
                      <div>
                        <p className="font-semibold text-ink">Address</p>
                        <p>{settings.address}</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-5 w-5 shrink-0 text-maroon" />
                      <div>
                        <p className="font-semibold text-ink">Phone</p>
                        <a href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`} className="hover:text-maroon">
                          {settings.phone}
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-maroon" />
                      <div>
                        <p className="font-semibold text-ink">Email</p>
                        <a href={`mailto:${settings.email.replace(" (placeholder)", "")}`} className="break-words hover:text-maroon">
                          {settings.email}
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <Award className="mt-0.5 h-5 w-5 shrink-0 text-maroon" />
                      <div>
                        <p className="font-semibold text-ink">Registration</p>
                        <p>{settings.abn_placeholder}</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={waHref}
                    target={waHref.startsWith("http") ? "_blank" : undefined}
                    rel={waHref.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="btn-gold px-5 py-2 text-xs"
                  >
                    <HeartHandshake className="h-4 w-4" />
                    WhatsApp Contact
                  </a>
                  <Link href="/contact" className="btn-outline-maroon px-5 py-2 text-xs">
                    Contact Page
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            {/* Full-width balanced Google Maps Slot */}
            <div className="lg:col-span-12 overflow-hidden rounded-3xl border border-gold/45 bg-ivory-card shadow-sacred">
              {settings.google_maps_embed_url ? (
                <iframe
                  src={settings.google_maps_embed_url}
                  title="Khatu Shyam Geelong Location Map"
                  loading="lazy"
                  className="h-64 w-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="flex flex-col items-center justify-center px-6 py-10 text-center sm:flex-row sm:gap-5 sm:text-left">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-ivory-warm text-maroon">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-serif text-xl font-semibold text-ink">
                      Geelong, Victoria, Australia
                    </p>
                    <p className="mt-1 max-w-2xl text-xs text-ink-muted">
                      Interactive Google Map will appear here once the verified temple street address / embed URL is added in the Admin Dashboard.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <EventRegisterModal
        event={registerEvent}
        onClose={() => setRegisterEvent(null)}
      />
    </div>
  );
}
