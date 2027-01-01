"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Plus, Trash2, Upload } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type {
  AnnouncementItem,
  EventItem,
  GalleryItem,
  HomeBanner,
  PageBlock,
  ProgramItem,
  TempleTimingItem,
} from "@/lib/types";

function StatusBadge({ active, labelTrue = "Active", labelFalse = "Hidden" }: { active: boolean; labelTrue?: string; labelFalse?: string }) {
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${active ? "bg-emerald-100 text-emerald-800" : "bg-stone-200 text-stone-700"}`}>
      {active ? labelTrue : labelFalse}
    </span>
  );
}

/* ---------- BANNERS & PAGE BLOCKS ---------- */
export function ContentTab({ onToast }: { onToast: (msg: string) => void }) {
  const [banners, setBanners] = useState<HomeBanner[]>([]);
  const [blocks, setBlocks] = useState<PageBlock[]>([]);
  const [editingBanner, setEditingBanner] = useState<Partial<HomeBanner> | null>(null);
  const [editingBlock, setEditingBlock] = useState<Partial<PageBlock> | null>(null);

  const load = useCallback(async () => {
    const [b, p] = await Promise.all([
      apiFetch<{ data: HomeBanner[] }>("/admin/banners"),
      apiFetch<{ data: PageBlock[] }>("/admin/page-blocks"),
    ]);
    setBanners(b.data);
    setBlocks(p.data);
  }, []);

  useEffect(() => { load().catch(() => {}); }, [load]);

  const saveBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBanner) return;
    await apiFetch(editingBanner.id ? `/admin/banners/${editingBanner.id}` : "/admin/banners", {
      method: editingBanner.id ? "PUT" : "POST",
      body: JSON.stringify(editingBanner),
    });
    setEditingBanner(null);
    onToast("Homepage banner saved.");
    load();
  };

  const saveBlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlock) return;
    await apiFetch(editingBlock.id ? `/admin/page-blocks/${editingBlock.id}` : "/admin/page-blocks", {
      method: editingBlock.id ? "PUT" : "POST",
      body: JSON.stringify(editingBlock),
    });
    setEditingBlock(null);
    onToast("Page content block updated.");
    load();
  };

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-gold/40 bg-white p-6 shadow-sacred">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-serif text-xl font-semibold text-ink">Homepage Hero Banners</h3>
          <button
            type="button"
            onClick={() =>
              setEditingBanner({
                eyebrow_en: "Welcome to Khatu Shyam Geelong",
                heading_en: "Faith, Devotion & Community",
                subheading_en: "",
                hindi_verse: "हारे का सहारा, बाबा श्याम हमारा।",
                image_url: "/images/hero-shyam-temple.jpg",
                is_active: true,
                sort_order: 1,
              })
            }
            className="btn-gold px-4 py-1.5 text-xs"
          >
            <Plus className="h-3.5 w-3.5" /> Add Banner
          </button>
        </div>

        {editingBanner && (
          <form onSubmit={saveBanner} className="mb-6 grid gap-3 rounded-2xl border border-gold/40 bg-ivory-warm p-4 sm:grid-cols-2">
            <div><label className="form-label">Small Heading (EN)</label><input className="form-input" value={editingBanner.eyebrow_en || ""} onChange={(e) => setEditingBanner({ ...editingBanner, eyebrow_en: e.target.value })} /></div>
            <div><label className="form-label">Main Heading (EN) *</label><input required className="form-input" value={editingBanner.heading_en || ""} onChange={(e) => setEditingBanner({ ...editingBanner, heading_en: e.target.value })} /></div>
            <div className="sm:col-span-2"><label className="form-label">Subheading (EN)</label><textarea rows={2} className="form-input" value={editingBanner.subheading_en || ""} onChange={(e) => setEditingBanner({ ...editingBanner, subheading_en: e.target.value })} /></div>
            <div><label className="form-label">Hindi Verse</label><input className="form-input" value={editingBanner.hindi_verse || ""} onChange={(e) => setEditingBanner({ ...editingBanner, hindi_verse: e.target.value })} /></div>
            <div><label className="form-label">Image URL *</label><input required className="form-input" value={editingBanner.image_url || ""} onChange={(e) => setEditingBanner({ ...editingBanner, image_url: e.target.value })} /></div>
            <div className="sm:col-span-2 flex items-center justify-end gap-2">
              <button type="button" onClick={() => setEditingBanner(null)} className="btn-outline-maroon px-4 py-1.5 text-xs">Cancel</button>
              <button type="submit" className="btn-maroon px-4 py-1.5 text-xs">Save Banner</button>
            </div>
          </form>
        )}

        <div className="divide-y divide-gold/25">
          {banners.map((b) => (
            <div key={b.id} className="flex flex-wrap items-center justify-between gap-4 py-3">
              <div>
                <p className="font-semibold text-ink">{b.heading_en}</p>
                <p className="text-xs text-ink-muted">{b.hindi_verse} · {b.image_url}</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge active={b.is_active} />
                <button type="button" onClick={() => setEditingBanner(b)} className="rounded-lg border border-gold/50 px-3 py-1 text-xs font-medium text-maroon hover:bg-ivory-warm">Edit</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-gold/40 bg-white p-6 shadow-sacred">
        <h3 className="mb-4 font-serif text-xl font-semibold text-ink">Editable Page Sections</h3>
        {editingBlock && (
          <form onSubmit={saveBlock} className="mb-6 grid gap-3 rounded-2xl border border-gold/40 bg-ivory-warm p-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div><label className="form-label">Title (EN)</label><input required className="form-input" value={editingBlock.title_en || ""} onChange={(e) => setEditingBlock({ ...editingBlock, title_en: e.target.value })} /></div>
              <div><label className="form-label">Title (HI)</label><input className="form-input" value={editingBlock.title_hi || ""} onChange={(e) => setEditingBlock({ ...editingBlock, title_hi: e.target.value })} /></div>
            </div>
            <div><label className="form-label">Body (EN)</label><textarea required rows={4} className="form-input" value={editingBlock.body_en || ""} onChange={(e) => setEditingBlock({ ...editingBlock, body_en: e.target.value })} /></div>
            <div><label className="form-label">Body (HI)</label><textarea rows={2} className="form-input" value={editingBlock.body_hi || ""} onChange={(e) => setEditingBlock({ ...editingBlock, body_hi: e.target.value })} /></div>
            <div className="flex items-center justify-end gap-2">
              <button type="button" onClick={() => setEditingBlock(null)} className="btn-outline-maroon px-4 py-1.5 text-xs">Cancel</button>
              <button type="submit" className="btn-maroon px-4 py-1.5 text-xs">Save Content</button>
            </div>
          </form>
        )}
        <div className="divide-y divide-gold/25">
          {blocks.map((blk) => (
            <div key={blk.id} className="flex items-center justify-between gap-4 py-3">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-maroon font-semibold">{blk.page_slug} / {blk.section_key}</p>
                <p className="font-semibold text-ink">{blk.title_en}</p>
              </div>
              <button type="button" onClick={() => setEditingBlock(blk)} className="rounded-lg border border-gold/50 px-3 py-1 text-xs font-medium text-maroon hover:bg-ivory-warm">Edit</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- ANNOUNCEMENTS ---------- */
export function AnnouncementsTab({ onToast }: { onToast: (msg: string) => void }) {
  const [items, setItems] = useState<AnnouncementItem[]>([]);
  const [form, setForm] = useState<Partial<AnnouncementItem> | null>(null);

  const load = useCallback(async () => {
    const res = await apiFetch<{ data: AnnouncementItem[] }>("/admin/announcements");
    setItems(res.data);
  }, []);

  useEffect(() => { load().catch(() => {}); }, [load]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    await apiFetch(form.id ? `/admin/announcements/${form.id}` : "/admin/announcements", {
      method: form.id ? "PUT" : "POST",
      body: JSON.stringify(form),
    });
    setForm(null);
    onToast("Announcement saved.");
    load();
  };

  const remove = async (id: number) => {
    await apiFetch(`/admin/announcements/${id}`, { method: "DELETE" });
    onToast("Announcement removed.");
    load();
  };

  return (
    <div className="rounded-3xl border border-gold/40 bg-white p-6 shadow-sacred">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-serif text-xl font-semibold text-ink">Important Announcement Bar</h3>
        <button type="button" onClick={() => setForm({ title_en: "", message_en: "", priority: "info", is_active: true })} className="btn-gold px-4 py-1.5 text-xs">
          <Plus className="h-3.5 w-3.5" /> New Announcement
        </button>
      </div>
      {form && (
        <form onSubmit={save} className="mb-6 grid gap-3 rounded-2xl border border-gold/40 bg-ivory-warm p-4 sm:grid-cols-2">
          <div><label className="form-label">Title *</label><input required className="form-input" value={form.title_en || ""} onChange={(e) => setForm({ ...form, title_en: e.target.value })} /></div>
          <div><label className="form-label">Priority</label><select className="form-input" value={form.priority || "info"} onChange={(e) => setForm({ ...form, priority: e.target.value as AnnouncementItem["priority"] })}><option value="info">Info</option><option value="important">Important</option><option value="urgent">Urgent</option></select></div>
          <div className="sm:col-span-2"><label className="form-label">Message *</label><textarea required rows={2} className="form-input" value={form.message_en || ""} onChange={(e) => setForm({ ...form, message_en: e.target.value })} /></div>
          <div><label className="form-label">Link URL</label><input className="form-input" value={form.link_url || ""} onChange={(e) => setForm({ ...form, link_url: e.target.value })} placeholder="/events" /></div>
          <div><label className="form-label">Link Label</label><input className="form-input" value={form.link_label || ""} onChange={(e) => setForm({ ...form, link_label: e.target.value })} placeholder="Explore Events" /></div>
          <label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={form.is_active ?? true} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} className="accent-maroon" /> Active on site</label>
          <div className="flex justify-end gap-2"><button type="button" onClick={() => setForm(null)} className="btn-outline-maroon px-4 py-1.5 text-xs">Cancel</button><button type="submit" className="btn-maroon px-4 py-1.5 text-xs">Save</button></div>
        </form>
      )}
      <div className="divide-y divide-gold/25">
        {items.map((a) => (
          <div key={a.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
            <div className="max-w-xl"><p className="font-semibold text-ink">{a.title_en}</p><p className="text-xs text-ink-soft">{a.message_en}</p></div>
            <div className="flex items-center gap-2">
              <StatusBadge active={a.is_active} />
              <button type="button" onClick={() => setForm(a)} className="rounded-lg border border-gold/50 px-3 py-1 text-xs text-maroon">Edit</button>
              <button type="button" onClick={() => remove(a.id)} className="rounded-lg p-1.5 text-rose-700 hover:bg-rose-50" aria-label="Delete"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- TEMPLE & AARTI TIMINGS ---------- */
export function TimingsTab({ onToast }: { onToast: (msg: string) => void }) {
  const [items, setItems] = useState<TempleTimingItem[]>([]);
  const [form, setForm] = useState<Partial<TempleTimingItem> | null>(null);

  const load = useCallback(async () => {
    const res = await apiFetch<{ data: TempleTimingItem[] }>("/admin/timings");
    setItems(res.data);
  }, []);

  useEffect(() => { load().catch(() => {}); }, [load]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    await apiFetch(form.id ? `/admin/timings/${form.id}` : "/admin/timings", {
      method: form.id ? "PUT" : "POST",
      body: JSON.stringify(form),
    });
    setForm(null);
    onToast("Temple timing updated.");
    load();
  };

  const remove = async (id: number) => {
    await apiFetch(`/admin/timings/${id}`, { method: "DELETE" });
    onToast("Timing removed.");
    load();
  };

  return (
    <div className="rounded-3xl border border-gold/40 bg-white p-6 shadow-sacred">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-serif text-xl font-semibold text-ink">Temple &amp; Aarti Timings</h3>
        <button type="button" onClick={() => setForm({ category: "aarti", title_en: "", day_label: "Daily", time_label: "", is_placeholder: false, sort_order: items.length + 1, is_active: true })} className="btn-gold px-4 py-1.5 text-xs">
          <Plus className="h-3.5 w-3.5" /> Add Schedule
        </button>
      </div>
      {form && (
        <form onSubmit={save} className="mb-6 grid gap-3 rounded-2xl border border-gold/40 bg-ivory-warm p-4 sm:grid-cols-2">
          <div><label className="form-label">Category</label><select className="form-input" value={form.category || "aarti"} onChange={(e) => setForm({ ...form, category: e.target.value as TempleTimingItem["category"] })}><option value="opening_hours">Opening Hours</option><option value="aarti">Aarti</option><option value="darshan">Special Darshan</option><option value="bhajan">Bhajan &amp; Kirtan</option><option value="visitor_info">Visitor Info</option></select></div>
          <div><label className="form-label">Title *</label><input required className="form-input" value={form.title_en || ""} onChange={(e) => setForm({ ...form, title_en: e.target.value })} /></div>
          <div><label className="form-label">Day(s) *</label><input required className="form-input" value={form.day_label || ""} onChange={(e) => setForm({ ...form, day_label: e.target.value })} /></div>
          <div><label className="form-label">Time Label *</label><input required className="form-input" value={form.time_label || ""} onChange={(e) => setForm({ ...form, time_label: e.target.value })} placeholder="e.g. 6:30 AM (AEST/AEDT)" /></div>
          <div className="sm:col-span-2"><label className="form-label">Notes</label><textarea rows={2} className="form-input" value={form.notes || ""} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></div>
          <label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={form.is_placeholder ?? false} onChange={(e) => setForm({ ...form, is_placeholder: e.target.checked })} className="accent-maroon" /> Mark as TBC placeholder</label>
          <div className="flex justify-end gap-2"><button type="button" onClick={() => setForm(null)} className="btn-outline-maroon px-4 py-1.5 text-xs">Cancel</button><button type="submit" className="btn-maroon px-4 py-1.5 text-xs">Save Timing</button></div>
        </form>
      )}
      <div className="divide-y divide-gold/25">
        {items.map((t) => (
          <div key={t.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
            <div>
              <p className="font-semibold text-ink">{t.title_en} {t.is_placeholder && <span className="ml-1 rounded bg-gold-soft px-2 py-0.5 text-[10px]">TBC</span>}</p>
              <p className="text-xs text-ink-soft">{t.day_label} · {t.time_label}</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setForm(t)} className="rounded-lg border border-gold/50 px-3 py-1 text-xs text-maroon">Edit</button>
              <button type="button" onClick={() => remove(t.id)} className="rounded-lg p-1.5 text-rose-700 hover:bg-rose-50" aria-label="Delete"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- EVENTS & REGISTRATIONS ---------- */
interface RegistrationRow {
  id: number;
  full_name: string;
  email: string;
  phone?: string | null;
  attendees_count: number;
  notes?: string | null;
  created_at: string;
  event?: { title_en: string; event_date: string };
}

export function EventsTab({ onToast }: { onToast: (msg: string) => void }) {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [regs, setRegs] = useState<RegistrationRow[]>([]);
  const [form, setForm] = useState<Partial<EventItem> | null>(null);

  const load = useCallback(async () => {
    const [e, r] = await Promise.all([
      apiFetch<{ data: EventItem[] }>("/admin/events"),
      apiFetch<{ data: RegistrationRow[] }>("/admin/event-registrations"),
    ]);
    setEvents(e.data);
    setRegs(r.data);
  }, []);

  useEffect(() => { load().catch(() => {}); }, [load]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    await apiFetch(form.id ? `/admin/events/${form.id}` : "/admin/events", {
      method: form.id ? "PUT" : "POST",
      body: JSON.stringify(form),
    });
    setForm(null);
    onToast("Event saved.");
    load();
  };

  const remove = async (id: number) => {
    await apiFetch(`/admin/events/${id}`, { method: "DELETE" });
    onToast("Event deleted.");
    load();
  };

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-gold/40 bg-white p-6 shadow-sacred">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-serif text-xl font-semibold text-ink">Manage Events &amp; Festivals</h3>
          <button type="button" onClick={() => setForm({ title_en: "", category: "Bhajan Sandhya", event_date: "2027-04-01", start_time: "18:00", end_time: "21:00", location: "Geelong, Victoria (Venue TBC)", is_location_tbc: true, short_description_en: "", description_en: "", image_url: "/images/event-bhajan-sandhya.jpg", registration_open: true, is_featured: false, is_published: true })} className="btn-gold px-4 py-1.5 text-xs">
            <Plus className="h-3.5 w-3.5" /> New Event
          </button>
        </div>

        {form && (
          <form onSubmit={save} className="mb-6 grid gap-3 rounded-2xl border border-gold/40 bg-ivory-warm p-4 sm:grid-cols-2">
            <div><label className="form-label">Event Title *</label><input required className="form-input" value={form.title_en || ""} onChange={(e) => setForm({ ...form, title_en: e.target.value })} /></div>
            <div><label className="form-label">Category *</label><input required className="form-input" value={form.category || ""} onChange={(e) => setForm({ ...form, category: e.target.value })} /></div>
            <div><label className="form-label">Date *</label><input required type="date" className="form-input" value={form.event_date || ""} onChange={(e) => setForm({ ...form, event_date: e.target.value })} /></div>
            <div className="grid grid-cols-2 gap-2">
              <div><label className="form-label">Start *</label><input required type="time" className="form-input" value={form.start_time || ""} onChange={(e) => setForm({ ...form, start_time: e.target.value })} /></div>
              <div><label className="form-label">End</label><input type="time" className="form-input" value={form.end_time || ""} onChange={(e) => setForm({ ...form, end_time: e.target.value })} /></div>
            </div>
            <div><label className="form-label">Location *</label><input required className="form-input" value={form.location || ""} onChange={(e) => setForm({ ...form, location: e.target.value })} /></div>
            <div><label className="form-label">Image URL</label><input className="form-input" value={form.image_url || ""} onChange={(e) => setForm({ ...form, image_url: e.target.value })} /></div>
            <div className="sm:col-span-2"><label className="form-label">Short Description *</label><textarea required rows={2} className="form-input" value={form.short_description_en || ""} onChange={(e) => setForm({ ...form, short_description_en: e.target.value })} /></div>
            <div className="sm:col-span-2"><label className="form-label">Full Description *</label><textarea required rows={3} className="form-input" value={form.description_en || ""} onChange={(e) => setForm({ ...form, description_en: e.target.value })} /></div>
            <div className="flex flex-wrap gap-4 text-xs">
              <label className="flex items-center gap-1.5"><input type="checkbox" checked={form.is_featured ?? false} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} className="accent-maroon" /> Featured</label>
              <label className="flex items-center gap-1.5"><input type="checkbox" checked={form.registration_open ?? true} onChange={(e) => setForm({ ...form, registration_open: e.target.checked })} className="accent-maroon" /> Registration Open</label>
              <label className="flex items-center gap-1.5"><input type="checkbox" checked={form.is_location_tbc ?? true} onChange={(e) => setForm({ ...form, is_location_tbc: e.target.checked })} className="accent-maroon" /> Venue TBC</label>
            </div>
            <div className="flex justify-end gap-2"><button type="button" onClick={() => setForm(null)} className="btn-outline-maroon px-4 py-1.5 text-xs">Cancel</button><button type="submit" className="btn-maroon px-4 py-1.5 text-xs">Save Event</button></div>
          </form>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gold/40 text-xs uppercase tracking-wider text-ink-muted">
                <th className="py-2 pr-4">Event</th>
                <th className="py-2 pr-4">Date (Melbourne)</th>
                <th className="py-2 pr-4">Registrations</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gold/20">
              {events.map((ev) => (
                <tr key={ev.id}>
                  <td className="py-3 pr-4 font-medium text-ink">{ev.title_en}<div className="text-xs text-ink-muted">{ev.category}</div></td>
                  <td className="py-3 pr-4 text-xs text-ink-soft">{ev.event_date} · {ev.start_time}</td>
                  <td className="py-3 pr-4 text-xs font-semibold text-maroon">{ev.registrations_count ?? 0}</td>
                  <td className="py-3 pr-4"><StatusBadge active={ev.is_published} labelTrue="Published" labelFalse="Draft" /></td>
                  <td className="py-3 text-right space-x-2">
                    <button type="button" onClick={() => setForm(ev)} className="rounded-lg border border-gold/50 px-3 py-1 text-xs text-maroon">Edit</button>
                    <button type="button" onClick={() => remove(ev.id)} className="rounded-lg p-1 text-rose-700 hover:bg-rose-50" aria-label="Delete"><Trash2 className="inline h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-3xl border border-gold/40 bg-white p-6 shadow-sacred">
        <h3 className="mb-4 font-serif text-xl font-semibold text-ink">Event Registrations ({regs.length})</h3>
        {regs.length === 0 ? (
          <p className="text-sm text-ink-muted">No registrations yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-gold/30 uppercase tracking-wider text-ink-muted">
                  <th className="py-2 pr-3">Name</th><th className="py-2 pr-3">Email</th><th className="py-2 pr-3">Event</th><th className="py-2 pr-3">Guests</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/15">
                {regs.map((r) => (
                  <tr key={r.id}>
                    <td className="py-2.5 pr-3 font-medium text-ink">{r.full_name}</td>
                    <td className="py-2.5 pr-3 text-ink-soft">{r.email}</td>
                    <td className="py-2.5 pr-3">{r.event?.title_en || "-"}</td>
                    <td className="py-2.5 pr-3 font-semibold">{r.attendees_count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- PROGRAMS ---------- */
export function ProgramsTab({ onToast }: { onToast: (msg: string) => void }) {
  const [items, setItems] = useState<ProgramItem[]>([]);
  const [form, setForm] = useState<Partial<ProgramItem> | null>(null);

  const load = useCallback(async () => {
    const res = await apiFetch<{ data: ProgramItem[] }>("/admin/programs");
    setItems(res.data);
  }, []);

  useEffect(() => { load().catch(() => {}); }, [load]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    await apiFetch(form.id ? `/admin/programs/${form.id}` : "/admin/programs", {
      method: form.id ? "PUT" : "POST",
      body: JSON.stringify(form),
    });
    setForm(null);
    onToast("Program saved.");
    load();
  };

  return (
    <div className="rounded-3xl border border-gold/40 bg-white p-6 shadow-sacred">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-serif text-xl font-semibold text-ink">Cultural &amp; Educational Programs</h3>
        <button type="button" onClick={() => setForm({ title_en: "", category: "Culture", schedule_label: "Proposed — Schedule TBC", audience: "All Ages", summary_en: "", description_en: "", status: "proposed", sort_order: items.length + 1, is_active: true })} className="btn-gold px-4 py-1.5 text-xs">
          <Plus className="h-3.5 w-3.5" /> Add Program
        </button>
      </div>
      {form && (
        <form onSubmit={save} className="mb-6 grid gap-3 rounded-2xl border border-gold/40 bg-ivory-warm p-4 sm:grid-cols-2">
          <div><label className="form-label">Title *</label><input required className="form-input" value={form.title_en || ""} onChange={(e) => setForm({ ...form, title_en: e.target.value })} /></div>
          <div><label className="form-label">Category *</label><input required className="form-input" value={form.category || ""} onChange={(e) => setForm({ ...form, category: e.target.value })} /></div>
          <div><label className="form-label">Schedule Label *</label><input required className="form-input" value={form.schedule_label || ""} onChange={(e) => setForm({ ...form, schedule_label: e.target.value })} /></div>
          <div><label className="form-label">Status</label><select className="form-input" value={form.status || "proposed"} onChange={(e) => setForm({ ...form, status: e.target.value as ProgramItem["status"] })}><option value="proposed">Proposed</option><option value="enrolling">Enrolling</option><option value="active">Active</option></select></div>
          <div className="sm:col-span-2"><label className="form-label">Summary *</label><textarea required rows={2} className="form-input" value={form.summary_en || ""} onChange={(e) => setForm({ ...form, summary_en: e.target.value })} /></div>
          <div className="sm:col-span-2"><label className="form-label">Full Description *</label><textarea required rows={2} className="form-input" value={form.description_en || ""} onChange={(e) => setForm({ ...form, description_en: e.target.value })} /></div>
          <div className="sm:col-span-2 flex justify-end gap-2"><button type="button" onClick={() => setForm(null)} className="btn-outline-maroon px-4 py-1.5 text-xs">Cancel</button><button type="submit" className="btn-maroon px-4 py-1.5 text-xs">Save</button></div>
        </form>
      )}
      <div className="divide-y divide-gold/25">
        {items.map((p) => (
          <div key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
            <div><p className="font-semibold text-ink">{p.title_en}</p><p className="text-xs text-ink-soft">{p.category} · {p.schedule_label} · {p.status}</p></div>
            <button type="button" onClick={() => setForm(p)} className="rounded-lg border border-gold/50 px-3 py-1 text-xs text-maroon">Edit</button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- GALLERY ---------- */
export function GalleryTab({ onToast }: { onToast: (msg: string) => void }) {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [form, setForm] = useState<Partial<GalleryItem> | null>(null);
  const [uploading, setUploading] = useState(false);

  const load = useCallback(async () => {
    const res = await apiFetch<{ data: GalleryItem[] }>("/admin/gallery");
    setItems(res.data);
  }, []);

  useEffect(() => { load().catch(() => {}); }, [load]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !form) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await apiFetch<{ url: string }>("/admin/upload", { method: "POST", body: fd });
      setForm({ ...form, media_url: res.url });
      onToast("Image uploaded successfully.");
    } catch {
      onToast("Upload failed. Please check image type/size (max 5MB).");
    } finally {
      setUploading(false);
    }
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    await apiFetch(form.id ? `/admin/gallery/${form.id}` : "/admin/gallery", {
      method: form.id ? "PUT" : "POST",
      body: JSON.stringify(form),
    });
    setForm(null);
    onToast("Gallery item saved.");
    load();
  };

  const remove = async (id: number) => {
    await apiFetch(`/admin/gallery/${id}`, { method: "DELETE" });
    onToast("Gallery item deleted.");
    load();
  };

  return (
    <div className="rounded-3xl border border-gold/40 bg-white p-6 shadow-sacred">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-serif text-xl font-semibold text-ink">Photo &amp; Video Gallery</h3>
        <button type="button" onClick={() => setForm({ title_en: "", category: "temple", media_type: "image", media_url: "", caption: "", sort_order: items.length + 1, is_featured: false })} className="btn-gold px-4 py-1.5 text-xs">
          <Plus className="h-3.5 w-3.5" /> Add Media
        </button>
      </div>
      {form && (
        <form onSubmit={save} className="mb-6 grid gap-3 rounded-2xl border border-gold/40 bg-ivory-warm p-4 sm:grid-cols-2">
          <div><label className="form-label">Title *</label><input required className="form-input" value={form.title_en || ""} onChange={(e) => setForm({ ...form, title_en: e.target.value })} /></div>
          <div><label className="form-label">Category</label><select className="form-input" value={form.category || "temple"} onChange={(e) => setForm({ ...form, category: e.target.value as GalleryItem["category"] })}><option value="temple">Temple</option><option value="deity">Shri Khatu Shyam Ji</option><option value="celebrations">Celebrations</option><option value="bhajan">Bhajan Sandhya</option><option value="community">Community</option><option value="cultural">Cultural</option><option value="videos">Videos</option></select></div>
          <div><label className="form-label">Media Type</label><select className="form-input" value={form.media_type || "image"} onChange={(e) => setForm({ ...form, media_type: e.target.value as GalleryItem["media_type"] })}><option value="image">Image</option><option value="youtube">YouTube Video</option></select></div>
          <div>
            <label className="form-label">Media URL (or Upload Image)</label>
            <div className="flex gap-2">
              <input required className="form-input" value={form.media_url || ""} onChange={(e) => setForm({ ...form, media_url: e.target.value })} placeholder="https://... or /images/..." />
              {form.media_type === "image" && (
                <label className="btn-outline-maroon shrink-0 cursor-pointer px-3 py-2 text-xs">
                  <Upload className="h-3.5 w-3.5" />{uploading ? "…" : ""}
                  <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
                </label>
              )}
            </div>
          </div>
          <div className="sm:col-span-2"><label className="form-label">Caption</label><input className="form-input" value={form.caption || ""} onChange={(e) => setForm({ ...form, caption: e.target.value })} /></div>
          <div className="sm:col-span-2 flex justify-end gap-2"><button type="button" onClick={() => setForm(null)} className="btn-outline-maroon px-4 py-1.5 text-xs">Cancel</button><button type="submit" className="btn-maroon px-4 py-1.5 text-xs">Save</button></div>
        </form>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((g) => (
          <div key={g.id} className="overflow-hidden rounded-2xl border border-gold/35 bg-ivory-card">
            {g.media_type === "image" && <img src={g.media_url} alt={g.title_en} className="h-36 w-full object-cover" />}
            <div className="p-3 flex items-center justify-between gap-2">
              <div><p className="text-xs font-semibold text-ink">{g.title_en}</p><p className="text-[11px] uppercase text-ink-muted">{g.category} · {g.media_type}</p></div>
              <button type="button" onClick={() => remove(g.id)} className="rounded p-1 text-rose-700 hover:bg-rose-50" aria-label="Delete"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
