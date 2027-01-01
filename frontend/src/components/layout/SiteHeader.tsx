"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  ChevronDown,
  Globe,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { useSite } from "@/components/providers/SiteProvider";
import { sanitizeWhatsappHref } from "@/lib/format";

function SocialIcons({ compact = false }: { compact?: boolean }) {
  const { settings } = useSite();
  const waHref =
    settings.social_whatsapp ||
    (settings.whatsapp ? sanitizeWhatsappHref(settings.whatsapp) : null) ||
    "/contact";

  const iconCls = compact
    ? "h-3.5 w-3.5"
    : "h-4 w-4";

  const linkCls =
    "inline-flex items-center justify-center rounded-full p-1 text-ivory/85 transition hover:text-gold-bright focus:outline-none focus:ring-1 focus:ring-gold";

  return (
    <div className="flex items-center gap-1.5">
      <a
        href={settings.social_facebook || "/contact"}
        target={settings.social_facebook ? "_blank" : undefined}
        rel={settings.social_facebook ? "noopener noreferrer" : undefined}
        aria-label="Facebook"
        className={linkCls}
        title={settings.social_facebook ? "Facebook" : "Facebook (link TBC)"}
      >
        <svg className={iconCls} viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2V10H7.4v3h2.7v8h3.4z" />
        </svg>
      </a>
      <a
        href={settings.social_instagram || "/contact"}
        target={settings.social_instagram ? "_blank" : undefined}
        rel={settings.social_instagram ? "noopener noreferrer" : undefined}
        aria-label="Instagram"
        className={linkCls}
        title={settings.social_instagram ? "Instagram" : "Instagram (link TBC)"}
      >
        <svg className={iconCls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>
      <a
        href={settings.social_youtube || "/contact"}
        target={settings.social_youtube ? "_blank" : undefined}
        rel={settings.social_youtube ? "noopener noreferrer" : undefined}
        aria-label="YouTube"
        className={linkCls}
        title={settings.social_youtube ? "YouTube" : "YouTube (link TBC)"}
      >
        <svg className={iconCls} viewBox="0 0 24 24" fill="currentColor">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15V9l5.2 3-5.2 3z" />
        </svg>
      </a>
      <a
        href={waHref}
        target={waHref.startsWith("http") ? "_blank" : undefined}
        rel={waHref.startsWith("http") ? "noopener noreferrer" : undefined}
        aria-label="WhatsApp"
        className={linkCls}
        title="WhatsApp"
      >
        <svg className={iconCls} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.42 1.3-1.96 1.38-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.57.35.07.13.07.75-.17 1.43z" />
        </svg>
      </a>
    </div>
  );
}

export function SiteHeader() {
  const { t, locale, toggleLocale, settings, announcements } = useSite();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dismissedAnnouncement, setDismissedAnnouncement] = useState(false);
  const [communityMenuOpen, setCommunityMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setCommunityMenuOpen(false);
  }, [pathname]);

  const activeAnnouncement = announcements[0];

  const primaryLinks = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/shri-khatu-shyam-ji", label: t.nav.deity },
    { href: "/temple-darshan", label: t.nav.temple },
    { href: "/events", label: t.nav.events },
    { href: "/activities", label: t.nav.activities },
    { href: "/gallery", label: t.nav.gallery },
  ];

  const communityLinks = [
    { href: "/membership", label: t.nav.membership },
    { href: "/volunteer", label: t.nav.volunteer },
    { href: "/donations", label: t.nav.donations },
    { href: "/contact", label: t.nav.contact },
  ];

  const allMobileLinks = [...primaryLinks, ...communityLinks];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Important Announcement Bar */}
      {activeAnnouncement && !dismissedAnnouncement && (
        <div
          className={`relative z-50 border-b border-gold/40 px-4 py-2 text-center text-xs sm:text-[13px] ${
            activeAnnouncement.priority === "urgent"
              ? "bg-maroon-dark text-ivory"
              : "bg-[#3C1414] text-ivory"
          }`}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 pr-6">
            <Bell className="h-3.5 w-3.5 shrink-0 text-gold-bright" aria-hidden="true" />
            <p className="line-clamp-2 sm:line-clamp-1">
              <strong className="font-semibold text-gold-bright">
                {locale === "hi" && activeAnnouncement.title_hi
                  ? activeAnnouncement.title_hi
                  : activeAnnouncement.title_en}
                :
              </strong>{" "}
              {locale === "hi" && activeAnnouncement.message_hi
                ? activeAnnouncement.message_hi
                : activeAnnouncement.message_en}
              {activeAnnouncement.link_url && activeAnnouncement.link_label && (
                <Link
                  href={activeAnnouncement.link_url}
                  className="ml-2 inline-block underline decoration-gold/80 underline-offset-2 hover:text-gold-bright"
                >
                  {activeAnnouncement.link_label} →
                </Link>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDismissedAnnouncement(true)}
            aria-label="Dismiss announcement"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ivory/70 hover:text-gold-bright"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Top Information Bar */}
      <div className="bg-maroon text-ivory border-b border-gold/40">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px] sm:px-6 sm:text-xs lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-semibold tracking-wide text-gold-bright">
              {t.topBar.greeting} 🙏
            </span>
            <span className="hidden items-center gap-1 text-ivory/90 sm:inline-flex">
              <MapPin className="h-3.5 w-3.5 text-gold-bright" aria-hidden="true" />
              {t.topBar.location}
            </span>
            <a
              href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`}
              className="hidden items-center gap-1 text-ivory/90 transition hover:text-gold-bright md:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-gold-bright" aria-hidden="true" />
              {settings.phone}
            </a>
            <a
              href={`mailto:${settings.email.replace(" (placeholder)", "")}`}
              className="hidden items-center gap-1 text-ivory/90 transition hover:text-gold-bright xl:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 text-gold-bright" aria-hidden="true" />
              {settings.email.replace(" (placeholder)", "")}
            </a>
          </div>

          <div className="flex items-center gap-3">
            <SocialIcons compact />
            <span className="h-3.5 w-px bg-gold/40" aria-hidden="true" />
            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex items-center gap-1 rounded-full border border-gold/50 px-2.5 py-0.5 text-[11px] font-medium text-gold-bright transition hover:bg-gold/15"
              aria-label="Toggle language between English and Hindi"
            >
              <Globe className="h-3 w-3" aria-hidden="true" />
              {t.topBar.language}
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          scrolled
            ? "bg-white/95 shadow-sacred backdrop-blur-md border-b border-gold/50"
            : "bg-white border-b border-gold/30"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Original Unmodified Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3 focus:outline-none focus:ring-2 focus:ring-gold rounded-lg"
            aria-label="Khatu Shyam Geelong Home"
          >
            <img
              src="/images/khatu-shyam-logo.jpg"
              alt="Khatu Shyam Geelong – Cultural and Educational Society Logo"
              className="h-14 w-auto object-contain sm:h-16"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex xl:gap-1.5"
          >
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-medium transition xl:px-3 ${
                  isActive(link.href)
                    ? "bg-maroon/10 text-maroon font-semibold"
                    : "text-ink hover:bg-ivory-warm hover:text-maroon"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Community & Contact Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCommunityMenuOpen(true)}
              onMouseLeave={() => setCommunityMenuOpen(false)}
            >
              <button
                type="button"
                onClick={() => setCommunityMenuOpen((v) => !v)}
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-medium transition xl:px-3 ${
                  communityLinks.some((l) => isActive(l.href))
                    ? "bg-maroon/10 text-maroon font-semibold"
                    : "text-ink hover:bg-ivory-warm hover:text-maroon"
                }`}
                aria-expanded={communityMenuOpen}
              >
                {locale === "hi" ? "समुदाय" : "Community"}
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              {communityMenuOpen && (
                <div className="absolute right-0 top-full w-56 pt-2">
                  <div className="rounded-2xl border border-gold/45 bg-white p-2 shadow-sacred-lg">
                    {communityLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={`block rounded-xl px-3.5 py-2 text-sm transition ${
                          isActive(link.href)
                            ? "bg-maroon/10 font-semibold text-maroon"
                            : "text-ink hover:bg-ivory-warm hover:text-maroon"
                        }`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/donations"
              className="btn-gold hidden whitespace-nowrap px-5 py-2 text-xs sm:inline-flex sm:text-sm"
            >
              {t.nav.donateNow}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 text-maroon transition hover:bg-ivory-warm lg:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-gold/30 bg-ivory-card lg:hidden">
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6"
            >
              {allMobileLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    isActive(link.href)
                      ? "bg-maroon text-ivory"
                      : "text-ink hover:bg-ivory-warm hover:text-maroon"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 flex flex-col gap-2 border-t border-gold/30">
                <Link href="/donations" className="btn-gold w-full">
                  {t.nav.donateNow}
                </Link>
                <Link href="/admin" className="btn-outline-maroon w-full text-xs">
                  {t.nav.admin}
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
