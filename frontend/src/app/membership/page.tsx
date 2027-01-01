"use client";

import React, { useState } from "react";
import { CheckCircle2, Users } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { SectionHeading, TempleArchBand } from "@/components/ui/Ornaments";

const TIERS = [
  { key: "individual", title: "Individual", desc: "For devotees wishing to actively participate in society initiatives and events." },
  { key: "family", title: "Family", desc: "Connect your whole family with spiritual gatherings, Hindi classes, and festivals." },
  { key: "life", title: "Life Member", desc: "Long-term commitment supporting our spiritual, cultural, and educational vision." },
  { key: "patron", title: "Patron Supporter", desc: "Dedicated stewardship helping nurture permanent community programs in Geelong." },
];

export default function MembershipPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [suburb, setSuburb] = useState("");
  const [membershipType, setMembershipType] = useState("family");
  const [familyCount, setFamilyCount] = useState(2);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await apiFetch<{ message: string }>("/forms/membership", {
        method: "POST",
        body: JSON.stringify({
          full_name: fullName.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          suburb: suburb.trim() || undefined,
          membership_type: membershipType,
          family_count: Number(familyCount),
          notes: notes.trim() || undefined,
        }),
      });
      setSuccess(res.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit application.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-ivory">
      <TempleArchBand
        title="Membership"
        breadcrumb="Membership"
        subtitle="Become a part of our Shyam family and help strengthen devotion, culture, and education in Geelong."
      />

      <section className="lotus-surface py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-12">
            {TIERS.map((tier) => (
              <button
                key={tier.key}
                type="button"
                onClick={() => setMembershipType(tier.key)}
                className={`rounded-3xl border p-6 text-left transition ${
                  membershipType === tier.key
                    ? "border-maroon bg-maroon text-ivory shadow-sacred"
                    : "border-gold/45 bg-ivory-card text-ink hover:border-gold"
                }`}
              >
                <Users
                  className={`h-6 w-6 ${
                    membershipType === tier.key ? "text-gold-bright" : "text-maroon"
                  }`}
                />
                <h2 className="mt-3 font-serif text-xl font-semibold">{tier.title}</h2>
                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    membershipType === tier.key ? "text-ivory/85" : "text-ink-soft"
                  }`}
                >
                  {tier.desc}
                </p>
              </button>
            ))}
          </div>

          <div className="mx-auto max-w-3xl">
            <SectionHeading
              eyebrow="Apply Online"
              title="Membership Registration Form"
              subtitle="Membership fees and formal governance terms will be confirmed directly by the Society committee."
            />

            <div className="mt-8 rounded-3xl border border-gold/55 bg-ivory-card p-6 shadow-sacred-lg sm:p-10">
              {success ? (
                <div className="py-8 text-center">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-700" />
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-ink">
                    Application Received
                  </h3>
                  <p className="mt-2 text-sm text-ink-soft">{success}</p>
                  <button
                    type="button"
                    onClick={() => setSuccess(null)}
                    className="btn-outline-maroon mt-6"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="form-label" htmlFor="mem-name">Full Name *</label>
                      <input id="mem-name" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="form-input" placeholder="Your full name" />
                    </div>
                    <div>
                      <label className="form-label" htmlFor="mem-email">Email Address *</label>
                      <input id="mem-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="form-input" placeholder="you@example.com" />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="form-label" htmlFor="mem-phone">Phone</label>
                      <input id="mem-phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="form-input" placeholder="Australian mobile" />
                    </div>
                    <div>
                      <label className="form-label" htmlFor="mem-suburb">Suburb</label>
                      <input id="mem-suburb" value={suburb} onChange={(e) => setSuburb(e.target.value)} className="form-input" placeholder="e.g. Geelong West" />
                    </div>
                    <div>
                      <label className="form-label" htmlFor="mem-count">Household Members</label>
                      <input id="mem-count" type="number" min={1} max={20} value={familyCount} onChange={(e) => setFamilyCount(Number(e.target.value))} className="form-input" />
                    </div>
                  </div>

                  <div>
                    <label className="form-label" htmlFor="mem-type">Membership Category *</label>
                    <select id="mem-type" value={membershipType} onChange={(e) => setMembershipType(e.target.value)} className="form-input">
                      <option value="individual">Individual</option>
                      <option value="family">Family</option>
                      <option value="life">Life Member</option>
                      <option value="patron">Patron Supporter</option>
                    </select>
                  </div>

                  <div>
                    <label className="form-label" htmlFor="mem-notes">Message / Interests (optional)</label>
                    <textarea id="mem-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} className="form-input" placeholder="Share how you would like to engage with our community" />
                  </div>

                  {error && (
                    <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs text-rose-800">{error}</p>
                  )}

                  <button type="submit" disabled={submitting} className="btn-gold w-full py-3 disabled:opacity-60">
                    {submitting ? "Submitting…" : "Submit Membership Application"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
