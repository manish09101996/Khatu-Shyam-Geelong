import React from "react";
import { TempleArchBand } from "@/components/ui/Ornaments";

export const metadata = { title: "Donation & Refund Policy" };

export default function DonationPolicyPage() {
  return (
    <div className="bg-ivory">
      <TempleArchBand title="Donation & Refund Policy" breadcrumb="Donation Policy" />
      <section className="lotus-surface py-16">
        <div className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-gold/40 bg-ivory-card p-8 text-sm leading-relaxed text-ink-soft shadow-sacred sm:p-10">
          <p className="text-xs text-ink-muted">Last updated: January 2027 (Editable template for committee review)</p>
          <h2 className="font-serif text-xl font-semibold text-maroon">Purpose of Contributions</h2>
          <p>Voluntary donations support spiritual gatherings, Bhajan Sandhya, cultural programs, Hindi educational initiatives, prasad seva, and community activities in Geelong, Victoria, Australia.</p>
          <h2 className="font-serif text-xl font-semibold text-maroon">Tax-Deductibility Notice</h2>
          <p>Unless explicitly stated and verified by official registration documentation published by the Society, donations are <strong>not</strong> advertised as tax-deductible (DGR).</p>
          <h2 className="font-serif text-xl font-semibold text-maroon">Refunds &amp; Adjustments</h2>
          <p>If a donation is made in error or duplicated, please contact the Society committee within 14 days with your receipt reference number so the matter can be reviewed promptly.</p>
          <h2 className="font-serif text-xl font-semibold text-maroon">Recurring Donations</h2>
          <p>Monthly recurring supporters may modify or cancel future contributions at any time by contacting us directly or via the payment provider receipt link.</p>
        </div>
      </section>
    </div>
  );
}
