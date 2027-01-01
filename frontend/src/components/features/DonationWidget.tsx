"use client";

import React, { useState } from "react";
import { CheckCircle2, HeartHandshake, Info, Lock, ShieldCheck } from "lucide-react";
import { useSite } from "@/components/providers/SiteProvider";
import { apiFetch } from "@/lib/api";
import { formatAud } from "@/lib/format";
import type { DonationRecord } from "@/lib/types";

const PRESET_AMOUNTS = [11, 21, 51, 101, 501];
const PURPOSES = [
  "General Temple & Community Fund",
  "Shri Shyam Bhajan Sandhya & Festivals",
  "Hindi Language & Cultural Education",
  "Prasad & Annadanam Seva",
  "Community Welfare & Charity",
];

export function DonationWidget({ compact = false }: { compact?: boolean }) {
  const { settings } = useSite();
  const [frequency, setFrequency] = useState<"one_time" | "monthly">("one_time");
  const [selectedAmount, setSelectedAmount] = useState<number>(51);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [isCustom, setIsCustom] = useState(false);
  const [purpose, setPurpose] = useState(PURPOSES[0]);
  const [provider, setProvider] = useState<"stripe" | "paypal" | "pledge">("stripe");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [donorPhone, setDonorPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{ note: string; record: DonationRecord } | null>(null);

  const finalAmount = isCustom ? Number(customAmount) || 0 : selectedAmount;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (finalAmount < 1) {
      setError("Please select or enter a donation amount of at least $1 AUD.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await apiFetch<{
        message: string;
        checkout_url?: string | null;
        data: DonationRecord;
      }>("/forms/donate", {
        method: "POST",
        body: JSON.stringify({
          donor_name: donorName.trim(),
          donor_email: donorEmail.trim(),
          donor_phone: donorPhone.trim() || undefined,
          amount_aud: finalAmount,
          frequency,
          purpose,
          payment_provider: provider,
          message: message.trim() || undefined,
          is_anonymous: isAnonymous,
        }),
      });
      if (res.checkout_url) {
        window.location.href = res.checkout_url;
        return;
      }
      setReceipt({ note: res.message, record: res.data });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not process donation request.");
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <div className="rounded-3xl border border-gold/60 bg-ivory-card p-8 text-center shadow-sacred">
        <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-700" />
        <h3 className="mt-4 font-serif text-3xl font-semibold text-ink">
          Thank You for Your Devotion &amp; Support
        </h3>
        <p className="mx-auto mt-2 max-w-xl text-sm text-ink-soft">{receipt.note}</p>
        <div className="mx-auto mt-6 max-w-md rounded-2xl border border-gold/40 bg-ivory-warm p-5 text-left text-sm">
          <div className="flex justify-between py-1.5 border-b border-gold/25">
            <span className="text-ink-muted">Receipt Ref</span>
            <span className="font-mono font-semibold text-maroon">{receipt.record.receipt_number}</span>
          </div>
          <div className="flex justify-between py-1.5 border-b border-gold/25">
            <span className="text-ink-muted">Amount</span>
            <span className="font-semibold text-ink">{formatAud(receipt.record.amount_aud)} AUD</span>
          </div>
          <div className="flex justify-between py-1.5 border-b border-gold/25">
            <span className="text-ink-muted">Frequency</span>
            <span className="capitalize">{receipt.record.frequency.replace("_", " ")}</span>
          </div>
          <div className="flex justify-between py-1.5 border-b border-gold/25">
            <span className="text-ink-muted">Purpose</span>
            <span className="text-right max-w-[60%]">{receipt.record.purpose}</span>
          </div>
          <div className="flex justify-between py-1.5">
            <span className="text-ink-muted">Status</span>
            <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-xs font-semibold capitalize text-ink">
              {receipt.record.payment_status}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setReceipt(null)}
          className="btn-outline-maroon mt-6"
        >
          Make Another Contribution
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-3xl border border-gold/55 bg-ivory-card shadow-sacred-lg ${
        compact ? "p-6 sm:p-8" : "p-6 sm:p-10"
      }`}
    >
      <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" />

      {/* Frequency Switch */}
      <div className="mx-auto mb-6 flex max-w-xs rounded-full border border-gold/50 bg-ivory-warm p-1">
        {(["one_time", "monthly"] as const).map((freq) => (
          <button
            key={freq}
            type="button"
            onClick={() => setFrequency(freq)}
            className={`flex-1 rounded-full py-2 text-xs font-semibold transition sm:text-sm ${
              frequency === freq
                ? "bg-maroon text-ivory shadow-sacred"
                : "text-ink-soft hover:text-maroon"
            }`}
          >
            {freq === "one_time" ? "One-Time" : "Monthly Recurring"}
          </button>
        ))}
      </div>

      {/* Suggested AUD Amounts */}
      <div className="mb-6">
        <p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.16em] text-ink-soft">
          Select Amount (AUD)
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          {PRESET_AMOUNTS.map((amt) => {
            const active = !isCustom && selectedAmount === amt;
            return (
              <button
                key={amt}
                type="button"
                onClick={() => {
                  setIsCustom(false);
                  setSelectedAmount(amt);
                }}
                className={`rounded-2xl border py-3 text-center font-serif text-xl font-bold transition ${
                  active
                    ? "border-maroon bg-maroon text-ivory shadow-sacred"
                    : "border-gold/45 bg-white text-ink hover:border-gold hover:bg-ivory-warm"
                }`}
              >
                ${amt}
                <span className="ml-0.5 font-sans text-[10px] font-medium opacity-75">AUD</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setIsCustom(true)}
            className={`rounded-2xl border py-3 text-center text-sm font-semibold transition ${
              isCustom
                ? "border-maroon bg-maroon text-ivory shadow-sacred"
                : "border-gold/45 bg-white text-ink hover:border-gold hover:bg-ivory-warm"
            }`}
          >
            Custom
          </button>
        </div>
        {isCustom && (
          <div className="mx-auto mt-3 max-w-xs">
            <input
              type="number"
              min={1}
              step="1"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              placeholder="Enter amount in AUD"
              className="form-input text-center font-semibold"
              aria-label="Custom donation amount in AUD"
            />
          </div>
        )}
      </div>

      {/* Purpose & Payment Method */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="form-label" htmlFor="don-purpose">Contribution Purpose</label>
          <select
            id="don-purpose"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            className="form-input"
          >
            {PURPOSES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="form-label" htmlFor="don-provider">Payment Option</label>
          <select
            id="don-provider"
            value={provider}
            onChange={(e) => setProvider(e.target.value as "stripe" | "paypal" | "pledge")}
            className="form-input"
          >
            <option value="stripe">Card / Stripe Checkout (when enabled)</option>
            <option value="paypal">PayPal (when enabled)</option>
            <option value="pledge">Pledge / Committee Follow-up</option>
          </select>
        </div>
      </div>

      {/* Donor Info */}
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div>
          <label className="form-label" htmlFor="don-name">Full Name *</label>
          <input
            id="don-name"
            required
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            placeholder="Your full name"
            className="form-input"
          />
        </div>
        <div>
          <label className="form-label" htmlFor="don-email">Email (for receipt) *</label>
          <input
            id="don-email"
            type="email"
            required
            value={donorEmail}
            onChange={(e) => setDonorEmail(e.target.value)}
            placeholder="you@example.com"
            className="form-input"
          />
        </div>
        <div>
          <label className="form-label" htmlFor="don-phone">Phone (optional)</label>
          <input
            id="don-phone"
            value={donorPhone}
            onChange={(e) => setDonorPhone(e.target.value)}
            placeholder="Australian mobile"
            className="form-input"
          />
        </div>
      </div>

      {!compact && (
        <div className="mt-4">
          <label className="form-label" htmlFor="don-msg">Prayer / Dedication Message (optional)</label>
          <textarea
            id="don-msg"
            rows={2}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Optional dedication or blessing note"
            className="form-input"
          />
        </div>
      )}

      <label className="mt-4 flex items-center gap-2 text-xs text-ink-soft cursor-pointer">
        <input
          type="checkbox"
          checked={isAnonymous}
          onChange={(e) => setIsAnonymous(e.target.checked)}
          className="h-4 w-4 rounded border-gold accent-maroon"
        />
        Keep my contribution anonymous on public acknowledgements
      </label>

      {error && (
        <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs text-rose-800">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-2 text-xs text-ink-muted">
          <Lock className="h-3.5 w-3.5 text-gold-deep" />
          <span>Secure receipt &amp; confirmation email issued for every record</span>
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="btn-gold w-full px-8 py-3 text-sm sm:w-auto disabled:opacity-60"
        >
          <HeartHandshake className="h-4 w-4" />
          {submitting
            ? "Processing…"
            : `Support with ${finalAmount > 0 ? formatAud(finalAmount) : "Amount"} AUD${
                frequency === "monthly" ? " / mo" : ""
              }`}
        </button>
      </div>

      <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-gold/35 bg-ivory-warm p-3.5 text-[11px] leading-relaxed text-ink-soft">
        {settings.tax_deductible_status ? (
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
        ) : (
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
        )}
        <p>
          {settings.donation_notice}{" "}
          {!settings.tax_deductible_status &&
            "Note: Tax-deductible (DGR) status is not claimed unless officially confirmed and published by the Society."}
        </p>
      </div>
    </form>
  );
}
