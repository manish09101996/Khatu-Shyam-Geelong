import {
  fallbackAnnouncements,
  fallbackBanner,
  fallbackEvents,
  fallbackGallery,
  fallbackPageBlocks,
  fallbackPrograms,
  fallbackSettings,
  fallbackTimings,
} from "./fallbackData";
import type {
  AnnouncementItem,
  EventItem,
  GalleryItem,
  HomeBanner,
  PageBlock,
  ProgramItem,
  SiteSettings,
  TempleTimingItem,
} from "./types";

export const API_BASE =
  typeof window === "undefined"
    ? process.env.BACKEND_INTERNAL_URL
      ? `${process.env.BACKEND_INTERNAL_URL}/api`
      : "http://127.0.0.1:8000/api"
    : process.env.NEXT_PUBLIC_API_URL || "/api/backend";

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token =
    typeof window !== "undefined"
      ? window.localStorage.getItem("ksg_admin_token")
      : null;

  const headers: HeadersInit = {
    Accept: "application/json",
    ...(options.body instanceof FormData
      ? {}
      : { "Content-Type": "application/json" }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const errData = await res.json();
      if (errData?.message) message = errData.message;
      else if (errData?.errors) {
        const first = Object.values(errData.errors)[0];
        if (Array.isArray(first) && first[0]) message = String(first[0]);
      }
    } catch {
      // ignore json parse failure
    }
    throw new Error(message);
  }

  return res.json() as Promise<T>;
}

export interface BootstrapPayload {
  settings: SiteSettings;
  banner: HomeBanner;
  announcements: AnnouncementItem[];
  timings: TempleTimingItem[];
  events: EventItem[];
  programs: ProgramItem[];
  gallery: GalleryItem[];
  page_blocks: PageBlock[];
}

export async function fetchBootstrapData(): Promise<BootstrapPayload> {
  try {
    const res = await fetch(`${API_BASE}/public/bootstrap`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error("Backend unavailable");
    const json = await res.json();
    const data = json.data || json;
    return {
      settings: { ...fallbackSettings, ...(data.settings || {}) },
      banner: data.banner || fallbackBanner,
      announcements:
        Array.isArray(data.announcements) && data.announcements.length > 0
          ? data.announcements
          : fallbackAnnouncements,
      timings:
        Array.isArray(data.timings) && data.timings.length > 0
          ? data.timings
          : fallbackTimings,
      events: Array.isArray(data.events) ? data.events : fallbackEvents,
      programs: Array.isArray(data.programs) ? data.programs : fallbackPrograms,
      gallery: Array.isArray(data.gallery) ? data.gallery : fallbackGallery,
      page_blocks:
        Array.isArray(data.page_blocks) && data.page_blocks.length > 0
          ? data.page_blocks
          : fallbackPageBlocks,
    };
  } catch {
    return {
      settings: fallbackSettings,
      banner: fallbackBanner,
      announcements: fallbackAnnouncements,
      timings: fallbackTimings,
      events: fallbackEvents,
      programs: fallbackPrograms,
      gallery: fallbackGallery,
      page_blocks: fallbackPageBlocks,
    };
  }
}
