import React from "react";
import { TempleArchBand } from "@/components/ui/Ornaments";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-ivory">
      <TempleArchBand title="Privacy Policy" breadcrumb="Privacy Policy" />
      <section className="lotus-surface py-16">
        <div className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-gold/40 bg-ivory-card p-8 text-sm leading-relaxed text-ink-soft shadow-sacred sm:p-10">
          <p className="text-xs text-ink-muted">Last updated: January 2027 (Editable template for committee review)</p>
          <p>
            Khatu Shyam Geelong – Cultural and Educational Society respects the privacy of all devotees, members, volunteers, donors, and visitors in accordance with the Australian Privacy Principles (APPs).
          </p>
          <h2 className="font-serif text-xl font-semibold text-maroon">Information We Collect</h2>
          <p>We collect personal details voluntarily submitted through our event registration, contact enquiry, membership, volunteer/seva, newsletter, and donation forms (such as your name, email address, phone number, suburb, and optional notes).</p>
          <h2 className="font-serif text-xl font-semibold text-maroon">How We Use Information</h2>
          <p>Information is used solely to coordinate religious gatherings, respond to enquiries, manage memberships and seva teams, issue donation receipts, and send requested community updates. We never sell or rent personal details to third parties.</p>
          <h2 className="font-serif text-xl font-semibold text-maroon">Contact &amp; Access</h2>
          <p>You may request access to, correction of, or removal of your personal information at any time via our Contact Us page.</p>
        </div>
      </section>
    </div>
  );
}
