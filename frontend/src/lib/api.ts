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

function normalizeBootstrap(raw: Partial<BootstrapPayload>): BootstrapPayload {
  return {
    settings: { ...fallbackSettings, ...(raw.settings || {}) } as SiteSettings,
    banner: (raw.banner || fallbackBanner) as HomeBanner,
    announcements:
      Array.isArray(raw.announcements) && raw.announcements.length > 0
        ? (raw.announcements as AnnouncementItem[])
        : fallbackAnnouncements,
    timings:
      Array.isArray(raw.timings) && raw.timings.length > 0
        ? (raw.timings as TempleTimingItem[])
        : fallbackTimings,
    events: Array.isArray(raw.events) ? (raw.events as EventItem[]) : fallbackEvents,
    programs: Array.isArray(raw.programs)
      ? (raw.programs as ProgramItem[])
      : fallbackPrograms,
    gallery: Array.isArray(raw.gallery)
      ? (raw.gallery as GalleryItem[])
      : fallbackGallery,
    page_blocks:
      Array.isArray(raw.page_blocks) && raw.page_blocks.length > 0
        ? (raw.page_blocks as PageBlock[])
        : fallbackPageBlocks,
  };
}

export async function fetchBootstrapData(): Promise<BootstrapPayload> {
  // Server-side: query Hostinger MySQL directly when DATABASE_URL is configured (no Laravel server needed)
  if (
    typeof window === "undefined" &&
    !process.env.BACKEND_INTERNAL_URL &&
    (process.env.DATABASE_URL || process.env.DB_HOST)
  ) {
    try {
      const { getBootstrapFromMySQL } = await import("./mysqlApi");
      const data = await getBootstrapFromMySQL();
      return normalizeBootstrap(data as unknown as Partial<BootstrapPayload>);
    } catch {
      return normalizeBootstrap({});
    }
  }

  try {
    const res = await fetch(`${API_BASE}/public/bootstrap`, {
      cache: "no-store",
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error("Backend unavailable");
    const json = await res.json();
    return normalizeBootstrap(json.data || json);
  } catch {
    return normalizeBootstrap({});
  }
}
