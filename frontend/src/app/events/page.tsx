import React from "react";
import { fetchBootstrapData } from "@/lib/api";
import { TempleArchBand } from "@/components/ui/Ornaments";
import { EventsClient } from "@/components/features/EventsClient";

export const metadata = {
  title: "Events & Festivals",
  description:
    "Upcoming Hindu religious events, Shri Shyam Bhajan Sandhya, Ekadashi celebrations, Phalguna Mahotsav, Janmashtami, Holi, and Diwali in Geelong, Victoria, Australia.",
};

export const dynamic = "force-dynamic";

export default async function EventsPage() {
  const { events } = await fetchBootstrapData();

  return (
    <div className="bg-ivory">
      <TempleArchBand
        title="Events & Festivals"
        breadcrumb="Events & Festivals"
        subtitle="Gather with devotees across Geelong and Victoria. All schedules are shown in Australia/Melbourne timezone (AEST/AEDT)."
      />
      <section className="lotus-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <EventsClient events={events} />
        </div>
      </section>
    </div>
  );
}
