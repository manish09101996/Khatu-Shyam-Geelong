import React from "react";
import { fetchBootstrapData } from "@/lib/api";
import { TempleArchBand } from "@/components/ui/Ornaments";
import { GalleryGrid } from "@/components/features/GalleryGrid";

export const metadata = {
  title: "Photo & Video Gallery",
  description:
    "Explore sacred photography, Shri Khatu Shyam Ji darshan, Bhajan Sandhya, festival celebrations, cultural activities, and videos from Khatu Shyam Geelong.",
};

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const { gallery } = await fetchBootstrapData();

  return (
    <div className="bg-ivory">
      <TempleArchBand
        title="Photo & Video Gallery"
        breadcrumb="Gallery"
        subtitle="Sacred darshan, celebrations, Bhajan Sandhya, cultural activities, and community memories."
      />
      <section className="lotus-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid items={gallery} showFilters />
        </div>
      </section>
    </div>
  );
}
