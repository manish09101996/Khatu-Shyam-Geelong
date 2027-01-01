"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { dictionaries, type Dictionary, type Locale } from "@/lib/i18n";
import { fallbackSettings } from "@/lib/fallbackData";
import type { AnnouncementItem, SiteSettings } from "@/lib/types";

interface SiteContextValue {
  locale: Locale;
  setLocale: (loc: Locale) => void;
  toggleLocale: () => void;
  t: Dictionary;
  settings: SiteSettings;
  announcements: AnnouncementItem[];
}

const SiteContext = createContext<SiteContextValue>({
  locale: "en",
  setLocale: () => {},
  toggleLocale: () => {},
  t: dictionaries.en,
  settings: fallbackSettings,
  announcements: [],
});

export function SiteProvider({
  children,
  initialSettings,
  initialAnnouncements,
}: {
  children: React.ReactNode;
  initialSettings: SiteSettings;
  initialAnnouncements: AnnouncementItem[];
}) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("ksg_locale");
      if (saved === "hi" || saved === "en") setLocaleState(saved);
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLocale = (loc: Locale) => {
    setLocaleState(loc);
    try {
      window.localStorage.setItem("ksg_locale", loc);
    } catch {
      // ignore
    }
  };

  const toggleLocale = () => setLocale(locale === "en" ? "hi" : "en");

  return (
    <SiteContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        t: dictionaries[locale],
        settings: initialSettings,
        announcements: initialAnnouncements,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}
