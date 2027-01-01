import React from "react";
import { DonationWidget } from "@/components/features/DonationWidget";
import { TempleArchBand } from "@/components/ui/Ornaments";

export const metadata = {
  title: "Donations",
  description:
    "Support Khatu Shyam Geelong – Cultural and Educational Society. One-time or recurring contributions in AUD for spiritual, cultural, and educational programs.",
};

export default function DonationsPage() {
  return (
    <div className="bg-ivory">
      <TempleArchBand
        title="Support Faith, Culture & Community"
        breadcrumb="Donations"
        subtitle="Your generous contribution helps nurture spiritual activities, cultural programs, educational initiatives, and community development in Geelong."
      />
      <section className="lotus-surface py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <DonationWidget />
        </div>
      </section>
    </div>
  );
}
