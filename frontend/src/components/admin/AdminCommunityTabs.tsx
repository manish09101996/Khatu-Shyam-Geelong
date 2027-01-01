"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Download, Send, UserPlus } from "lucide-react";
import { API_BASE, apiFetch } from "@/lib/api";
import { formatAud } from "@/lib/format";
import type { DonationRecord } from "@/lib/types";

/* ---------- DONATIONS & CSV EXPORT ---------- */
export function DonationsTab({ onToast }: { onToast: (msg: string) => void }) {
  const [items, setItems] = useState<DonationRecord[]>([]);

  const load = useCallback(async () => {
    const res = await apiFetch<{ data: DonationRecord[] }>("/admin/donations");
    setItems(res.data);
  }, []);

  useEffect(() => { load().catch(() => {}); }, [load]);

  const updateStatus = async (id: number, payment_status: string) => {
    await apiFetch(`/admin/donations/${id}/status`, {
      method: "PUT",
      body: JSON.stringify({ payment_status }),
    });
    onToast("Donation status updated.");
    load();
  };

  const handleExportCsv = async () => {
    const token = window.localStorage.getItem("ksg_admin_token");
    const res = await fetch(`${API_BASE}/admin/donations/export/csv`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    if (!res.ok) {
      onToast("Could not export CSV.");
      return;
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `khatu-shyam-geelong-donations-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onToast("CSV donation report downloaded.");
  };

  return (
    <div className="rounded-3xl border border-gold/40 bg-white p-6 shadow-sacred">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-serif text-xl font-semibold text-ink">Donations &amp; Payment Records</h3>
        <button type="button" onClick={handleExportCsv} className="btn-gold px-4 py-2 text-xs">
          <Download className="h-3.5 w-3.5" /> Export CSV Report
        </button>
      </div>
      {items.length === 0 ? (
        <p className="rounded-2xl bg-ivory-warm p-6 text-center text-sm text-ink-muted">
          No donations recorded yet. All real contributions submitted on the site will appear here with unique receipt references.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gold/40 uppercase tracking-wider text-ink-muted">
                <th className="py-2 pr-3">Receipt</th>
                <th className="py-2 pr-3">Donor</th>
                <th className="py-2 pr-3">Amount (AUD)</th>
                <th className="py-2 pr-3">Frequency</th>
                <th className="py-2 pr-3">Provider</th>
                <th className="py-2 pr-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gold/20">
              {items.map((d) => (
                <tr key={d.id}>
                  <td className="py-3 pr-3 font-mono font-semibold text-maroon">{d.receipt_number}</td>
                  <td className="py-3 pr-3">{d.donor_name}<div className="text-ink-muted">{d.donor_email}</div></td>
                  <td className="py-3 pr-3 font-semibold">{formatAud(d.amount_aud)}</td>
                  <td className="py-3 pr-3 capitalize">{d.frequency.replace("_", " ")}</td>
                  <td className="py-3 pr-3 capitalize">{d.payment_provider}</td>
                  <td className="py-3 pr-3">
                    <select
                      value={d.payment_status}
                      onChange={(e) => updateStatus(d.id, e.target.value)}
                      className="rounded-lg border border-gold/45 bg-ivory px-2 py-1 text-xs"
                    >
                      <option value="pledged">Pledged</option>
                      <option value="pending">Pending</option>
                      <option value="paid">Paid</option>
                      <option value="failed">Failed</option>
                      <option value="refunded">Refunded</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* ---------- MEMBERS, VOLUNTEERS, ENQUIRIES, SUBSCRIBERS ---------- */
export function CommunityTab({ mode, onToast }: { mode: "members" | "volunteers" | "enquiries" | "subscribers"; onToast: (msg: string) => void }) {
  const [rows, setRows] = useState<Array<Record<string, unknown>>>([]);

  const load = useCallback(async () => {
    const res = await apiFetch<{ data: Array<Record<string, unknown>> }>(`/admin/${mode}`);
    setRows(res.data);
  }, [mode]);

  useEffect(() => { load().catch(() => {}); }, [load]);

  const updateStatus = async (id: number, status: string) => {
    if (mode === "enquiries") {
      await apiFetch(`/admin/enquiries/${id}`, { method: "PUT", body: JSON.stringify({ status }) });
    } else {
      await apiFetch(`/admin/${mode}/${id}/status`, { method: "PUT", body: JSON.stringify({ status }) });
    }
    onToast("Status updated.");
    load();
  };

  return (
    <div className="rounded-3xl border border-gold/40 bg-white p-6 shadow-sacred">
      <h3 className="mb-4 font-serif text-xl font-semibold capitalize text-ink">{mode} ({rows.length})</h3>
      {rows.length === 0 ? (
        <p className="rounded-2xl bg-ivory-warm p-6 text-center text-sm text-ink-muted">No records submitted yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gold/40 uppercase tracking-wider text-ink-muted">
                <th className="py-2 pr-3">Name / Email</th>
                <th className="py-2 pr-3">Details</th>
                {mode !== "subscribers" && <th className="py-2 pr-3">Status</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gold/20">
              {rows.map((r) => (
                <tr key={String(r.id)}>
                  <td className="py-3 pr-3 font-medium text-ink">
                    {String(r.full_name || r.name || "Subscriber")}
                    <div className="text-ink-muted">{String(r.email || "")}</div>
                  </td>
                  <td className="py-3 pr-3 text-ink-soft max-w-md">
                    {mode === "members" && `${String(r.membership_type)} · ${String(r.suburb || "Geelong")} · Household: ${String(r.family_count || 1)}`}
                    {mode === "volunteers" && `${String(r.type)} · ${String(r.area_of_interest || "")} · ${String(r.availability || "")}`}
                    {mode === "enquiries" && (<div><strong className="text-ink">{String(r.subject)}</strong><p>{String(r.message)}</p></div>)}
                    {mode === "subscribers" && String(r.status)}
                  </td>
                  {mode !== "subscribers" && (
                    <td className="py-3 pr-3">
                      <select
                        value={String(r.status || "pending")}
                        onChange={(e) => updateStatus(Number(r.id), e.target.value)}
                        className="rounded-lg border border-gold/45 bg-ivory px-2 py-1 text-xs"
                      >
                        {mode === "members" && (<><option value="pending">Pending</option><option value="approved">Approved</option><option value="declined">Declined</option></>)}
                        {mode === "volunteers" && (<><option value="pending">Pending</option><option value="contacted">Contacted</option><option value="approved">Approved</option></>)}
                        {mode === "enquiries" && (<><option value="new">New</option><option value="read">Read</option><option value="replied">Replied</option><option value="archived">Archived</option></>)}
                      </select>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

/* ---------- EMAIL NOTIFICATIONS ---------- */
export function NotificationsTab({ onToast }: { onToast: (msg: string) => void }) {
  const [audience, setAudience] = useState<"custom" | "subscribers" | "members">("custom");
  const [customEmail, setCustomEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      const res = await apiFetch<{ message: string }>("/admin/notifications/send", {
        method: "POST",
        body: JSON.stringify({ audience, custom_email: customEmail || undefined, subject, message }),
      });
      onToast(res.message);
      setSubject("");
      setMessage("");
    } catch (err) {
      onToast(err instanceof Error ? err.message : "Could not send notification.");
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={handleSend} className="max-w-2xl rounded-3xl border border-gold/40 bg-white p-6 shadow-sacred space-y-4">
      <h3 className="font-serif text-xl font-semibold text-ink">Send Email Notification</h3>
      <p className="text-xs text-ink-muted">Configure SMTP credentials in <code>backend/.env</code> for live email dispatch.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="form-label">Audience</label>
          <select className="form-input" value={audience} onChange={(e) => setAudience(e.target.value as "custom" | "subscribers" | "members")}>
            <option value="custom">Single Email Address</option>
            <option value="subscribers">All Newsletter Subscribers</option>
            <option value="members">Approved Members</option>
          </select>
        </div>
        {audience === "custom" && (
          <div>
            <label className="form-label">Recipient Email *</label>
            <input required type="email" className="form-input" value={customEmail} onChange={(e) => setCustomEmail(e.target.value)} />
          </div>
        )}
      </div>
      <div><label className="form-label">Subject *</label><input required className="form-input" value={subject} onChange={(e) => setSubject(e.target.value)} /></div>
      <div><label className="form-label">Message *</label><textarea required rows={5} className="form-input" value={message} onChange={(e) => setMessage(e.target.value)} /></div>
      <button type="submit" disabled={sending} className="btn-gold text-xs"><Send className="h-3.5 w-3.5" />{sending ? "Sending…" : "Send Notification"}</button>
    </form>
  );
}

/* ---------- SETTINGS, SOCIAL & SEO ---------- */
export function SettingsTab({ onToast }: { onToast: (msg: string) => void }) {
  const [settings, setSettings] = useState<Record<string, string | boolean>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiFetch<{ data: Record<string, string | boolean> }>("/admin/settings")
      .then((res) => setSettings(res.data))
      .catch(() => {});
  }, []);

  const setVal = (k: string, v: string | boolean) => setSettings((s) => ({ ...s, [k]: v }));

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiFetch("/admin/settings", { method: "PUT", body: JSON.stringify({ settings }) });
      onToast("Site, Social & SEO settings saved.");
    } finally {
      setSaving(false);
    }
  };

  const field = (key: string, label: string, placeholder = "") => (
    <div key={key}>
      <label className="form-label">{label}</label>
      <input className="form-input" value={String(settings[key] ?? "")} onChange={(e) => setVal(key, e.target.value)} placeholder={placeholder} />
    </div>
  );

  return (
    <form onSubmit={handleSave} className="rounded-3xl border border-gold/40 bg-white p-6 shadow-sacred space-y-6">
      <div>
        <h3 className="font-serif text-xl font-semibold text-ink">Organisation &amp; Contact Settings</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {field("org_name", "Organisation Name")}
          {field("address", "Temple / Venue Address")}
          {field("phone", "Contact Number")}
          {field("whatsapp", "WhatsApp Number (international format, e.g. 614...)")}
          {field("email", "Official Email Address")}
          {field("abn_placeholder", "ABN / Incorporation Registration")}
          {field("google_maps_embed_url", "Google Maps Embed URL (https://www.google.com/maps/embed?...)")}
          {field("youtube_live_url", "YouTube Live Darshan URL")}
        </div>
        <div className="mt-4 flex flex-wrap gap-6 text-xs">
          <label className="flex items-center gap-2"><input type="checkbox" checked={Boolean(settings.address_verified)} onChange={(e) => setVal("address_verified", e.target.checked)} className="accent-maroon" /> Street address is officially verified</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={Boolean(settings.tax_deductible_status)} onChange={(e) => setVal("tax_deductible_status", e.target.checked)} className="accent-maroon" /> Tax-deductible (DGR) status officially confirmed</label>
        </div>
      </div>

      <div className="border-t border-gold/30 pt-6">
        <h3 className="font-serif text-xl font-semibold text-ink">Social Media Links</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {field("social_facebook", "Facebook URL")}
          {field("social_instagram", "Instagram URL")}
          {field("social_youtube", "YouTube Channel URL")}
          {field("social_whatsapp", "WhatsApp Community / Direct URL")}
        </div>
      </div>

      <div className="border-t border-gold/30 pt-6">
        <h3 className="font-serif text-xl font-semibold text-ink">SEO &amp; Analytics Settings</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {field("seo_title", "Default Meta Title")}
          {field("ga_measurement_id", "Google Analytics 4 ID (G-XXXXXXXXXX)")}
          {field("gsc_verification", "Google Search Console Verification Code")}
          <div className="sm:col-span-2">
            <label className="form-label">Default Meta Description</label>
            <textarea rows={2} className="form-input" value={String(settings.seo_description ?? "")} onChange={(e) => setVal("seo_description", e.target.value)} />
          </div>
        </div>
      </div>

      <button type="submit" disabled={saving} className="btn-gold px-8 py-2.5 text-sm">
        {saving ? "Saving…" : "Save All Settings"}
      </button>
    </form>
  );
}

/* ---------- USERS & ROLES ---------- */
interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: string;
  is_active: boolean;
}

export function UsersTab({ onToast }: { onToast: (msg: string) => void }) {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [form, setForm] = useState<{ name: string; email: string; password: string; role: string } | null>(null);

  const load = useCallback(async () => {
    const res = await apiFetch<{ data: AdminUser[] }>("/admin/users");
    setUsers(res.data);
  }, []);

  useEffect(() => { load().catch(() => {}); }, [load]);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    await apiFetch("/admin/users", { method: "POST", body: JSON.stringify(form) });
    setForm(null);
    onToast("Staff account created.");
    load();
  };

  const toggleActive = async (u: AdminUser) => {
    await apiFetch(`/admin/users/${u.id}`, { method: "PUT", body: JSON.stringify({ is_active: !u.is_active }) });
    onToast("Account updated.");
    load();
  };

  return (
    <div className="rounded-3xl border border-gold/40 bg-white p-6 shadow-sacred">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-serif text-xl font-semibold text-ink">Admin &amp; Staff Role Permissions</h3>
        <button type="button" onClick={() => setForm({ name: "", email: "", password: "", role: "staff" })} className="btn-gold px-4 py-1.5 text-xs">
          <UserPlus className="h-3.5 w-3.5" /> Add Staff
        </button>
      </div>
      {form && (
        <form onSubmit={create} className="mb-6 grid gap-3 rounded-2xl border border-gold/40 bg-ivory-warm p-4 sm:grid-cols-2">
          <div><label className="form-label">Name *</label><input required className="form-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div><label className="form-label">Email *</label><input required type="email" className="form-input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div><label className="form-label">Password (min 8 chars) *</label><input required type="password" minLength={8} className="form-input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
          <div><label className="form-label">Role</label><select className="form-input" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}><option value="admin">Admin</option><option value="staff">Staff</option><option value="editor">Editor</option></select></div>
          <div className="sm:col-span-2 flex justify-end gap-2"><button type="button" onClick={() => setForm(null)} className="btn-outline-maroon px-4 py-1.5 text-xs">Cancel</button><button type="submit" className="btn-maroon px-4 py-1.5 text-xs">Create Account</button></div>
        </form>
      )}
      <div className="divide-y divide-gold/25">
        {users.map((u) => (
          <div key={u.id} className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
            <div><p className="font-semibold text-ink">{u.name}</p><p className="text-xs text-ink-muted">{u.email} · Role: <strong className="uppercase text-maroon">{u.role}</strong></p></div>
            <button type="button" onClick={() => toggleActive(u)} className={`rounded-full px-3 py-1 text-xs font-semibold ${u.is_active ? "bg-emerald-100 text-emerald-800" : "bg-stone-200 text-stone-700"}`}>
              {u.is_active ? "Active" : "Disabled"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
