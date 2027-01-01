"use client";

import React, { useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { formatMelbourneDate, formatTime12h } from "@/lib/format";
import type { EventItem } from "@/lib/types";

export function EventRegisterModal({
  event,
  onClose,
}: {
  event: EventItem | null;
  onClose: () => void;
}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [attendeesCount, setAttendeesCount] = useState(1);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  if (!event) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await apiFetch<{ message: string }>("/forms/event-register", {
        method: "POST",
        body: JSON.stringify({
          event_id: event.id,
          full_name: fullName.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          attendees_count: Number(attendeesCount),
          notes: notes.trim() || undefined,
        }),
      });
      setSuccess(res.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not complete registration.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-reg-title"
    >
      <div className="relative w-full max-w-lg rounded-3xl border border-gold/60 bg-ivory-card p-6 shadow-sacred-lg sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close registration dialog"
          className="absolute right-4 top-4 rounded-full p-1.5 text-ink-muted transition hover:bg-ivory-warm hover:text-maroon"
        >
          <X className="h-5 w-5" />
        </button>

        {success ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-700" />
            <h3 className="mt-4 font-serif text-2xl font-semibold text-ink">
              Registration Confirmed
            </h3>
            <p className="mt-2 text-sm text-ink-soft">{success}</p>
            <button type="button" onClick={onClose} className="btn-gold mt-6">
              Close
            </button>
          </div>
        ) : (
          <>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-maroon">
              Event Registration
            </p>
            <h3 id="event-reg-title" className="mt-1 font-serif text-2xl font-semibold text-ink">
              {event.title_en}
            </h3>
            <p className="mt-1 text-xs text-ink-soft">
              {formatMelbourneDate(event.event_date)} · {formatTime12h(event.start_time)} (Melbourne) · {event.location}
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" />
              <div>
                <label className="form-label" htmlFor="reg-name">Full Name *</label>
                <input
                  id="reg-name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="form-input"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="form-label" htmlFor="reg-email">Email *</label>
                  <input
                    id="reg-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="form-label" htmlFor="reg-phone">Phone</label>
                  <input
                    id="reg-phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Australian mobile"
                    className="form-input"
                  />
                </div>
              </div>
              <div>
                <label className="form-label" htmlFor="reg-count">Number of Attendees *</label>
                <input
                  id="reg-count"
                  type="number"
                  min={1}
                  max={20}
                  required
                  value={attendeesCount}
                  onChange={(e) => setAttendeesCount(Number(e.target.value))}
                  className="form-input"
                />
              </div>
              <div>
                <label className="form-label" htmlFor="reg-notes">Seva / Dietary / Accessibility Notes</label>
                <textarea
                  id="reg-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional notes for the organisers"
                  className="form-input"
                />
              </div>

              {error && (
                <p className="rounded-xl bg-rose-50 px-3.5 py-2 text-xs text-rose-800 border border-rose-200">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button type="button" onClick={onClose} className="btn-outline-maroon px-5 py-2 text-xs">
                  Cancel
                </button>
                <button type="submit" disabled={submitting} className="btn-gold px-6 py-2 text-xs disabled:opacity-60">
                  {submitting ? "Submitting…" : "Confirm Registration"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
