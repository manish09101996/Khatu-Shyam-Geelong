"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { apiFetch } from "@/lib/api";

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await apiFetch<{ message: string }>("/forms/contact", {
        method: "POST",
        body: JSON.stringify({
          full_name: fullName.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      setSuccess(res.message);
      setFullName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-3xl border border-gold/50 bg-ivory-card p-8 text-center shadow-sacred">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-700" />
        <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">Enquiry Sent</h3>
        <p className="mt-2 text-sm text-ink-soft">{success}</p>
        <button
          type="button"
          onClick={() => setSuccess(null)}
          className="btn-outline-maroon mt-5 text-xs"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-gold/45 bg-ivory-card p-6 shadow-sacred sm:p-8 space-y-4"
    >
      <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="form-label" htmlFor="ct-name">Full Name *</label>
          <input
            id="ct-name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="form-input"
          />
        </div>
        <div>
          <label className="form-label" htmlFor="ct-email">Email Address *</label>
          <input
            id="ct-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="form-input"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="form-label" htmlFor="ct-phone">Phone (optional)</label>
          <input
            id="ct-phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Australian contact number"
            className="form-input"
          />
        </div>
        <div>
          <label className="form-label" htmlFor="ct-subject">Subject *</label>
          <input
            id="ct-subject"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Darshan, events, membership, seva…"
            className="form-input"
          />
        </div>
      </div>

      <div>
        <label className="form-label" htmlFor="ct-msg">Message *</label>
        <textarea
          id="ct-msg"
          rows={4}
          required
          minLength={8}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your enquiry here…"
          className="form-input"
        />
      </div>

      {error && (
        <p className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs text-rose-800">
          {error}
        </p>
      )}

      <button type="submit" disabled={submitting} className="btn-maroon w-full sm:w-auto disabled:opacity-60">
        <Send className="h-4 w-4" />
        {submitting ? "Sending…" : "Send Enquiry"}
      </button>
    </form>
  );
}
