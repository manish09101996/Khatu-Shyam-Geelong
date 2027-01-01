import React from "react";
import { TempleArchBand } from "@/components/ui/Ornaments";

export const metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <div className="bg-ivory">
      <TempleArchBand title="Terms & Conditions" breadcrumb="Terms & Conditions" />
      <section className="lotus-surface py-16">
        <div className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-gold/40 bg-ivory-card p-8 text-sm leading-relaxed text-ink-soft shadow-sacred sm:p-10">
          <p className="text-xs text-ink-muted">Last updated: January 2027 (Editable template for committee review)</p>
          <p>By accessing and using the website of Khatu Shyam Geelong – Cultural and Educational Society, you agree to use all content, event listings, and community forms respectfully and lawfully.</p>
          <h2 className="font-serif text-xl font-semibold text-maroon">Event Schedules &amp; Information</h2>
          <p>All event timings are displayed in Australia/Melbourne timezone (AEST/AEDT). Items marked &ldquo;TBC&rdquo; are provisional placeholders until formally confirmed by the committee.</p>
          <h2 className="font-serif text-xl font-semibold text-maroon">Intellectual Property</h2>
          <p>The Khatu Shyam Geelong logo and society branding belong to the Society and may not be altered or used without permission.</p>
        </div>
      </section>
    </div>
  );
}
