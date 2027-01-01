import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://khatushyamgeelong.org.au";
  const routes = [
    "",
    "/about",
    "/shri-khatu-shyam-ji",
    "/temple-darshan",
    "/events",
    "/activities",
    "/gallery",
    "/membership",
    "/volunteer",
    "/donations",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/donation-policy",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/events" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
