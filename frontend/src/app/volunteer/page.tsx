"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Award, CheckCircle2, HandHeart, Heart } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { TempleArchBand } from "@/components/ui/Ornaments";

type VolType = "volunteer" | "seva" | "sponsor";

function VolunteerFormInner() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get("type");
  const [type, setType] = useState<VolType>(
    initialType === "seva" || initialType === "sponsor" ? initialType : "volunteer"
  );

  useEffect(() => {
    const t = searchParams.get("type");
    if (t === "volunteer" || t === "seva" || t === "sponsor") setType(t);
  }, [searchParams]);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState("Events & Hospitality");
  const [availability, setAvailability] = useState("Weekends");
  const [sponsorEvent, setSponsorEvent] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await apiFetch<{ message: string }>("/forms/volunteer", {
        method: "POST",
        body: JSON.stringify({
          full_name: fullName.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          type,
          area_of_interest: area,
          availability,
          sponsorship_event: type === "sponsor" ? sponsorEvent.trim() || undefined : undefined,
          notes: notes.trim() || undefined,
        }),
      });
      setSuccess(res.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit form.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      {/* Mode Tabs */}
      <div className="mb-8 grid gap-3 sm:grid-cols-3">
        {[
          { key: "volunteer" as const, icon: Heart, label: "Volunteer", sub: "Skills, teaching & events" },
          { key: "seva" as const, icon: HandHeart, label: "Participate in Seva", sub: "Prasad, setup & hospitality" },
          { key: "sponsor" as const, icon: Award, label: "Sponsor an Event", sub: "Support festivals & bhajans" },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = type === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setType(tab.key);
                setSuccess(null);
              }}
              className={`rounded-3xl border p-5 text-left transition ${
                active
                  ? "border-maroon bg-maroon text-ivory shadow-sacred"
                  : "border-gold/45 bg-ivory-card text-ink hover:border-gold"
              }`}
            >
              <Icon className={`h-5 w-5 ${active ? "text-gold-bright" : "text-maroon"}`} />
              <p className="mt-2 font-serif text-lg font-semibold">{tab.label}</p>
              <p className={`text-xs ${active ? "text-ivory/80" : "text-ink-muted"}`}>{tab.sub}</p>
            </button>
          );
        })}
      </div>

      <div className="rounded-3xl border border-gold/55 bg-ivory-card p-6 shadow-sacred-lg sm:p-10">
        {success ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-700" />
            <h3 className="mt-4 font-serif text-2xl font-semibold text-ink">Jai Shri Shyam!</h3>
            <p className="mt-2 text-sm text-ink-soft">{success}</p>
            <button type="button" onClick={() => setSuccess(null)} className="btn-outline-maroon mt-6">
              Submit Another Form
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" />
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="form-label" htmlFor="vol-name">Full Name *</label>
                <input id="vol-name" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="form-input" placeholder="Your full name" />
              </div>
              <div>
                <label className="form-label" htmlFor="vol-email">Email Address *</label>
                <input id="vol-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="form-input" placeholder="you@example.com" />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="form-label" htmlFor="vol-phone">Phone</label>
                <input id="vol-phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="form-input" placeholder="Australian mobile" />
              </div>
              <div>
                <label className="form-label" htmlFor="vol-area">Area of Interest</label>
                <select id="vol-area" value={area} onChange={(e) => setArea(e.target.value)} className="form-input">
                  <option>Events &amp; Hospitality</option>
                  <option>Prasad &amp; Kitchen Seva</option>
                  <option>Flower Decoration &amp; Shringar</option>
                  <option>Bhajan / Audio &amp; Music Support</option>
                  <option>Hindi &amp; Cultural Teaching</option>
                  <option>Photography, Media &amp; Website</option>
                  <option>Youth &amp; Children&apos;s Activities</option>
                  <option>General Community Support</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="form-label" htmlFor="vol-avail">Availability</label>
                <input id="vol-avail" value={availability} onChange={(e) => setAvailability(e.target.value)} className="form-input" placeholder="e.g. Weekends, Festival Days" />
              </div>
              {type === "sponsor" && (
                <div>
                  <label className="form-label" htmlFor="vol-event">Event / Occasion to Sponsor</label>
                  <input id="vol-event" value={sponsorEvent} onChange={(e) => setSponsorEvent(e.target.value)} className="form-input" placeholder="e.g. Bhajan Sandhya, Ekadashi" />
                </div>
              )}
            </div>

            <div>
              <label className="form-label" htmlFor="vol-notes">Additional Notes</label>
              <textarea id="vol-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} className="form-input" placeholder="Tell us how you would like to contribute" />
            </div>

            {error && (
              <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs text-rose-800">{error}</p>
            )}

            <button type="submit" disabled={submitting} className="btn-gold w-full py-3 disabled:opacity-60">
              {submitting
                ? "Submitting…"
                : type === "seva"
                ? "Register for Seva"
                : type === "sponsor"
                ? "Submit Sponsorship Enquiry"
                : "Submit Volunteer Registration"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function VolunteerPage() {
  return (
    <div className="bg-ivory">
      <TempleArchBand
        title="Volunteer, Seva & Sponsorship"
        breadcrumb="Volunteer / Seva"
        subtitle="Selfless service is the highest expression of devotion. Share your time, skills, or sponsorship to strengthen our community."
      />
      <section className="lotus-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<p className="text-center text-sm text-ink-muted">Loading form…</p>}>
            <VolunteerFormInner />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
