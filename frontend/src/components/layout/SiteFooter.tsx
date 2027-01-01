"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calendar, CheckCircle2, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { useSite } from "@/components/providers/SiteProvider";
import { apiFetch } from "@/lib/api";
import { formatMelbourneDate, sanitizeWhatsappHref } from "@/lib/format";
import type { EventItem } from "@/lib/types";

export function SiteFooter({ events = [] }: { events?: EventItem[] }) {
  const { t, locale, settings } = useSite();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const res = await apiFetch<{ message: string }>("/forms/newsletter", {
        method: "POST",
        body: JSON.stringify({ email: email.trim() }),
      });
      setMessage(res.message);
      setEmail("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not subscribe right now.");
    } finally {
      setSubmitting(false);
    }
  };

  const waHref =
    settings.social_whatsapp ||
    (settings.whatsapp ? sanitizeWhatsappHref(settings.whatsapp) : null) ||
    "/contact";

  const footerEvents = events.slice(0, 4);

  return (
    <footer className="maroon-surface relative border-t-4 border-gold text-ivory">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-block rounded-2xl bg-white p-3 shadow-sacred transition hover:scale-[1.01]"
              aria-label="Khatu Shyam Geelong"
            >
              <img
                src="/images/khatu-shyam-logo.jpg"
                alt="Khatu Shyam Geelong – Cultural and Educational Society"
                className="h-20 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-ivory/85">
              {locale === "hi"
                ? "जिलॉन्ग, विक्टोरिया, ऑस्ट्रेलिया में श्री खाटू श्याम जी की भक्ति, भारतीय संस्कृति, हिंदी शिक्षा और सामुदायिक सेवा को समर्पित।"
                : "Dedicated to Hindu spirituality, the devotion of Shri Khatu Shyam Ji, Indian cultural heritage, education, and community fellowship in Geelong, Victoria, Australia."}
            </p>
            <p className="font-hindi text-sm font-medium text-gold-bright">
              हारे का सहारा, बाबा श्याम हमारा।
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { label: "Facebook", href: settings.social_facebook || "/contact", path: "M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2V10H7.4v3h2.7v8h3.4z" },
                { label: "YouTube", href: settings.social_youtube || "/contact", path: "M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15V9l5.2 3-5.2 3z" },
                { label: "WhatsApp", href: waHref, path: "M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.42 1.3-1.96 1.38-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.57.35.07.13.07.75-.17 1.43z" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/45 text-gold-bright transition hover:bg-gold hover:text-ink"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
              <a
                href={settings.social_instagram || "/contact"}
                target={settings.social_instagram ? "_blank" : undefined}
                rel={settings.social_instagram ? "noopener noreferrer" : undefined}
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/45 text-gold-bright transition hover:bg-gold hover:text-ink"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-lg font-semibold text-gold-bright">
              {t.footer.quickLinks}
            </h3>
            <div className="my-3 h-px w-12 bg-gold/60" />
            <ul className="space-y-2 text-sm text-ivory/85">
              {[
                { href: "/about", label: t.nav.about },
                { href: "/shri-khatu-shyam-ji", label: t.nav.deity },
                { href: "/temple-darshan", label: t.nav.temple },
                { href: "/activities", label: t.nav.activities },
                { href: "/gallery", label: t.nav.gallery },
                { href: "/membership", label: t.nav.membership },
                { href: "/volunteer", label: t.nav.volunteer },
                { href: "/donations", label: t.nav.donations },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-gold-bright">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Upcoming Events */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-gold-bright">
              {t.footer.upcomingEvents}
            </h3>
            <div className="my-3 h-px w-12 bg-gold/60" />
            <ul className="space-y-3 text-sm">
              {footerEvents.length > 0 ? (
                footerEvents.map((ev) => (
                  <li key={ev.id} className="flex items-start gap-2.5">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    <div>
                      <Link
                        href={`/events#${ev.slug}`}
                        className="font-medium text-ivory transition hover:text-gold-bright"
                      >
                        {locale === "hi" && ev.title_hi ? ev.title_hi : ev.title_en}
                      </Link>
                      <p className="text-xs text-ivory/70">
                        {formatMelbourneDate(ev.event_date)}
                      </p>
                    </div>
                  </li>
                ))
              ) : (
                <li className="text-ivory/75">Upcoming dates announced soon.</li>
              )}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="font-serif text-lg font-semibold text-gold-bright">
                {t.footer.contactInfo}
              </h3>
              <div className="my-3 h-px w-12 bg-gold/60" />
              <ul className="space-y-2.5 text-sm text-ivory/85">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{settings.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <a
                    href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`}
                    className="transition hover:text-gold-bright"
                  >
                    {settings.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <a
                    href={`mailto:${settings.email.replace(" (placeholder)", "")}`}
                    className="break-words transition hover:text-gold-bright"
                  >
                    {settings.email.replace(" (placeholder)", "")}
                    {settings.email.includes("(placeholder)") && (
                      <span className="block text-[11px] text-ivory/60">(placeholder email – editable in Admin)</span>
                    )}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-bright">
                {t.footer.newsletterHeading}
              </h4>
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="text"
                  name="website_hp"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.footer.newsletterPlaceholder}
                    className="w-full rounded-full border border-gold/45 bg-maroon-dark/60 px-4 py-2 text-xs text-ivory placeholder:text-ivory/55 focus:border-gold focus:outline-none"
                    aria-label="Email address for newsletter"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="shrink-0 rounded-full bg-gold px-4 py-2 text-xs font-semibold text-ink transition hover:bg-gold-bright disabled:opacity-60"
                  >
                    {submitting ? "…" : t.footer.subscribe}
                  </button>
                </div>
                {message && (
                  <p className="flex items-center gap-1.5 text-xs text-gold-bright">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    {message}
                  </p>
                )}
                {error && <p className="text-xs text-rose-200">{error}</p>}
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 border-t border-gold/30 pt-6">
          <div className="flex flex-col items-center justify-between gap-4 text-xs text-ivory/80 sm:flex-row">
            <p className="text-center sm:text-left">{t.footer.copyright}</p>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <Link href="/privacy-policy" className="hover:text-gold-bright">
                {t.footer.privacy}
              </Link>
              <Link href="/terms" className="hover:text-gold-bright">
                {t.footer.terms}
              </Link>
              <Link href="/donation-policy" className="hover:text-gold-bright">
                {t.footer.donationPolicy}
              </Link>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1 text-gold-bright/90 hover:text-gold-bright"
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {t.nav.admin}
              </Link>
            </div>
          </div>
          <p className="mt-3 text-center text-[11px] text-ivory/60">
            {settings.abn_placeholder} · Australia/Melbourne Timezone · AUD Currency
          </p>
        </div>
      </div>
    </footer>
  );
}
