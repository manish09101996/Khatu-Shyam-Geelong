import type { Metadata } from "next";
import Script from "next/script";
import {
  Cinzel,
  Cormorant_Garamond,
  Inter,
  Noto_Sans_Devanagari,
} from "next/font/google";
import "./globals.css";
import { fetchBootstrapData } from "@/lib/api";
import { SiteProvider } from "@/components/providers/SiteProvider";
import { PublicShell } from "@/components/layout/PublicShell";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const hindi = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hindi",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await fetchBootstrapData();
  const title =
    settings.seo_title ||
    "Khatu Shyam Geelong | Cultural and Educational Society, Australia";
  const description =
    settings.seo_description ||
    "Official website of Khatu Shyam Geelong – Cultural and Educational Society, Victoria, Australia.";

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL || "https://khatushyamgeelong.org.au"
    ),
    title: {
      default: title,
      template: "%s | Khatu Shyam Geelong",
    },
    description,
    keywords: [
      "Khatu Shyam Temple Geelong",
      "Khatu Shyam Geelong",
      "Hindu Temple Geelong",
      "Indian Community Geelong",
      "Khatu Shyam Mandir Australia",
      "Hindu Religious Events Geelong",
      "Indian Cultural Society Geelong",
      "Khatu Shyam Bhajan Melbourne",
      "Hindu Cultural Events Victoria",
    ],
    icons: {
      icon: "/favicon.jpg",
      apple: "/favicon.jpg",
    },
    openGraph: {
      title,
      description,
      type: "website",
      locale: "en_AU",
      siteName: "Khatu Shyam Geelong – Cultural and Educational Society",
      images: [
        {
          url: "/images/hero-shyam-temple.jpg",
          width: 1200,
          height: 630,
          alt: "Khatu Shyam Geelong – Faith, Devotion & Community",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/hero-shyam-temple.jpg"],
    },
    verification: settings.gsc_verification
      ? { google: settings.gsc_verification }
      : undefined,
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const bootstrap = await fetchBootstrapData();
  const { settings } = bootstrap;

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": ["Organization", "PlaceOfWorship"],
    name: settings.org_name,
    description: settings.seo_description,
    areaServed: "Geelong, Victoria, Australia",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Geelong",
      addressRegion: "VIC",
      addressCountry: "AU",
      ...(settings.address_verified ? { streetAddress: settings.address } : {}),
    },
    logo: "/images/khatu-shyam-logo.jpg",
  };

  return (
    <html
      lang="en-AU"
      className={`${inter.variable} ${cormorant.variable} ${cinzel.variable} ${hindi.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
      </head>
      <body className="font-sans antialiased bg-ivory text-ink">
        {settings.ga_measurement_id && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${settings.ga_measurement_id}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${settings.ga_measurement_id}');`}
            </Script>
          </>
        )}
        <SiteProvider
          initialSettings={bootstrap.settings}
          initialAnnouncements={bootstrap.announcements}
        >
          <PublicShell events={bootstrap.events}>{children}</PublicShell>
        </SiteProvider>
      </body>
    </html>
  );
}
