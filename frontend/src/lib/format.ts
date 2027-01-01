export function formatAud(amount: number): string {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

export function formatMelbourneDate(dateStr: string): string {
  try {
    const date = new Date(`${dateStr}T12:00:00+11:00`);
    return new Intl.DateTimeFormat("en-AU", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Australia/Melbourne",
    }).format(date);
  } catch {
    return dateStr;
  }
}

export function formatMelbourneShortDate(dateStr: string): {
  day: string;
  month: string;
  year: string;
} {
  try {
    const parts = dateStr.split("-");
    const date = new Date(
      Number(parts[0]),
      Number(parts[1]) - 1,
      Number(parts[2])
    );
    return {
      day: String(date.getDate()).padStart(2, "0"),
      month: date.toLocaleString("en-AU", { month: "short" }).toUpperCase(),
      year: String(date.getFullYear()),
    };
  } catch {
    return { day: "--", month: "TBC", year: "" };
  }
}

export function formatTime12h(time24: string | null | undefined): string {
  if (!time24) return "TBC";
  const [hStr, mStr] = time24.split(":");
  const h = Number(hStr);
  const m = Number(mStr ?? 0);
  if (Number.isNaN(h)) return time24;
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|live\/|shorts\/))([\w-]{11})/
  );
  return match ? match[1] : null;
}

export function sanitizeWhatsappHref(phone: string): string | null {
  const digits = phone.replace(/[^\d]/g, "");
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(
    "Jai Shri Shyam! I would like to connect with Khatu Shyam Geelong – Cultural and Educational Society."
  )}`;
}
