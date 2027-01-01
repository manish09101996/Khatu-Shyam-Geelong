"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Bell,
  BookOpen,
  Calendar,
  Clock,
  HeartHandshake,
  Image as ImageIcon,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  Send,
  Settings,
  Shield,
  Users,
  FileText,
  ExternalLink,
  CheckCircle2,
  HandHeart,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import { formatAud } from "@/lib/format";
import type { DashboardStats } from "@/lib/types";
import {
  AnnouncementsTab,
  ContentTab,
  EventsTab,
  GalleryTab,
  ProgramsTab,
  TimingsTab,
} from "@/components/admin/AdminContentTabs";
import {
  CommunityTab,
  DonationsTab,
  NotificationsTab,
  SettingsTab,
  UsersTab,
} from "@/components/admin/AdminCommunityTabs";

type TabKey =
  | "overview"
  | "content"
  | "announcements"
  | "timings"
  | "events"
  | "programs"
  | "gallery"
  | "donations"
  | "members"
  | "volunteers"
  | "enquiries"
  | "subscribers"
  | "notifications"
  | "settings"
  | "users";

interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: string;
}

export default function AdminDashboardPage() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [checking, setChecking] = useState(true);
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Login form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const loadStats = useCallback(async () => {
    const res = await apiFetch<{ data: DashboardStats }>("/admin/stats");
    setStats(res.data);
  }, []);

  useEffect(() => {
    const token = window.localStorage.getItem("ksg_admin_token");
    if (!token) {
      setChecking(false);
      return;
    }
    apiFetch<{ user: AuthUser }>("/auth/me")
      .then((res) => {
        setUser(res.user);
        loadStats().catch(() => {});
      })
      .catch(() => {
        window.localStorage.removeItem("ksg_admin_token");
      })
      .finally(() => setChecking(false));
  }, [loadStats]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      const res = await apiFetch<{ token: string; user: AuthUser }>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: email.trim(), password }),
      });
      window.localStorage.setItem("ksg_admin_token", res.token);
      setUser(res.user);
      loadStats().catch(() => {});
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await apiFetch("/auth/logout", { method: "POST" });
    } catch {
      // ignore
    }
    window.localStorage.removeItem("ksg_admin_token");
    setUser(null);
  };

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory text-maroon">
        <p className="font-serif text-xl">Loading Admin Portal…</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="lotus-surface flex min-h-screen items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-gold/60 bg-white p-8 shadow-sacred-lg">
          <div className="text-center">
            <img
              src="/images/khatu-shyam-logo.jpg"
              alt="Khatu Shyam Geelong Logo"
              className="mx-auto h-20 w-auto object-contain"
            />
            <h1 className="mt-4 font-serif text-2xl font-semibold text-ink">
              Admin &amp; Committee Portal
            </h1>
            <p className="mt-1 text-xs text-ink-muted">
              Sign in with your authorised society account.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="form-label" htmlFor="adm-email">Email Address</label>
              <input
                id="adm-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@khatushyamgeelong.org.au"
                className="form-input"
              />
            </div>
            <div>
              <label className="form-label" htmlFor="adm-pass">Password</label>
              <input
                id="adm-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="form-input"
              />
            </div>
            {loginError && (
              <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">
                {loginError}
              </p>
            )}
            <button type="submit" disabled={loggingIn} className="btn-maroon w-full py-2.5">
              <Lock className="h-4 w-4" />
              {loggingIn ? "Signing In…" : "Sign In"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-ink-muted">
            <Link href="/" className="text-maroon hover:underline">
              ← Return to Public Website
            </Link>
          </p>
        </div>
      </div>
    );
  }

  const isAdmin = user.role === "super_admin" || user.role === "admin";

  const navItems: Array<{ key: TabKey; label: string; icon: React.ComponentType<{ className?: string }>; adminOnly?: boolean }> = [
    { key: "overview", label: "Overview", icon: LayoutDashboard },
    { key: "content", label: "Banners & Pages", icon: FileText },
    { key: "announcements", label: "Announcements", icon: Bell },
    { key: "timings", label: "Temple & Aarti", icon: Clock },
    { key: "events", label: "Events & RSVPs", icon: Calendar },
    { key: "programs", label: "Programs", icon: BookOpen },
    { key: "gallery", label: "Gallery", icon: ImageIcon },
    { key: "donations", label: "Donations & CSV", icon: HeartHandshake, adminOnly: true },
    { key: "members", label: "Members", icon: Users },
    { key: "volunteers", label: "Volunteers / Seva", icon: HandHeart },
    { key: "enquiries", label: "Enquiries", icon: MessageSquare },
    { key: "subscribers", label: "Subscribers", icon: Mail },
    { key: "notifications", label: "Send Emails", icon: Send, adminOnly: true },
    { key: "settings", label: "Settings & SEO", icon: Settings, adminOnly: true },
    { key: "users", label: "Users & Roles", icon: Shield, adminOnly: true },
  ];

  const visibleNav = navItems.filter((n) => !n.adminOnly || isAdmin);

  return (
    <div className="flex min-h-screen bg-ivory">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-gold/40 maroon-surface text-ivory lg:flex">
        <div className="border-b border-gold/30 p-5 text-center">
          <Link href="/" className="inline-block rounded-xl bg-white p-2">
            <img src="/images/khatu-shyam-logo.jpg" alt="KSG Logo" className="h-12 w-auto object-contain" />
          </Link>
          <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-bright">
            Admin Dashboard
          </p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {visibleNav.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setActiveTab(item.key)}
                className={`flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition ${
                  active
                    ? "bg-gold text-ink font-semibold shadow-sm"
                    : "text-ivory/85 hover:bg-maroon-dark/60 hover:text-gold-bright"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-gold/30 p-4 text-xs">
          <p className="font-semibold text-gold-bright">{user.name}</p>
          <p className="text-ivory/70 uppercase text-[10px]">{user.role.replace("_", " ")}</p>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-gold/45 py-2 text-xs text-ivory hover:bg-gold/15"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-gold/40 bg-white px-5 py-4">
          <div>
            <h1 className="font-serif text-2xl font-semibold text-ink">
              {visibleNav.find((n) => n.key === activeTab)?.label || "Dashboard"}
            </h1>
            <p className="text-xs text-ink-muted">
              Khatu Shyam Geelong – Cultural and Educational Society
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Compact Mobile Tab Selector */}
            <select
              value={activeTab}
              onChange={(e) => setActiveTab(e.target.value as TabKey)}
              className="form-input w-auto py-1.5 text-xs lg:hidden"
            >
              {visibleNav.map((n) => (
                <option key={n.key} value={n.key}>{n.label}</option>
              ))}
            </select>
            <Link href="/" className="btn-outline-maroon px-4 py-1.5 text-xs">
              <ExternalLink className="h-3.5 w-3.5" /> View Site
            </Link>
            <button type="button" onClick={handleLogout} className="btn-maroon px-3 py-1.5 text-xs lg:hidden">
              <LogOut className="h-3.5 w-3.5" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8 space-y-6">
          {toast && (
            <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 shadow-sm">
              <CheckCircle2 className="h-4 w-4 text-emerald-700" />
              {toast}
            </div>
          )}

          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { label: "Verified Paid Donations", value: formatAud(stats?.total_donations_aud ?? 0), sub: `${stats?.paid_donations_count ?? 0} paid · ${stats?.pending_donations_count ?? 0} pending/pledged` },
                  { label: "Upcoming Events", value: stats?.upcoming_events_count ?? 0, sub: `${stats?.event_registrations_count ?? 0} registrations` },
                  { label: "Members & Volunteers", value: (stats?.members_count ?? 0) + (stats?.volunteers_count ?? 0), sub: `${stats?.members_count ?? 0} members · ${stats?.volunteers_count ?? 0} seva/volunteers` },
                  { label: "Enquiries & Subscribers", value: stats?.subscribers_count ?? 0, sub: `${stats?.unread_enquiries_count ?? 0} new enquiries (${stats?.enquiries_count ?? 0} total)` },
                ].map((kpi) => (
                  <div key={kpi.label} className="rounded-3xl border border-gold/45 bg-white p-6 shadow-sacred">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-maroon">{kpi.label}</p>
                    <p className="mt-2 font-serif text-3xl font-bold text-ink">{kpi.value}</p>
                    <p className="mt-1 text-xs text-ink-muted">{kpi.sub}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-3xl border border-gold/45 bg-ivory-warm p-6 text-sm text-ink-soft">
                <p className="font-serif text-lg font-semibold text-maroon">Getting Started Checklist</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-xs leading-relaxed">
                  <li>Update verified temple street address, phone, email, and social links in <strong>Settings &amp; SEO</strong>.</li>
                  <li>Replace placeholder opening hours and Aarti schedules in <strong>Temple &amp; Aarti</strong>.</li>
                  <li>Configure Stripe/PayPal and SMTP credentials inside <code>backend/.env</code> before launching live payments and emails.</li>
                  <li>Switch database connection in <code>backend/.env</code> from SQLite to MySQL for production deployment.</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === "content" && <ContentTab onToast={showToast} />}
          {activeTab === "announcements" && <AnnouncementsTab onToast={showToast} />}
          {activeTab === "timings" && <TimingsTab onToast={showToast} />}
          {activeTab === "events" && <EventsTab onToast={showToast} />}
          {activeTab === "programs" && <ProgramsTab onToast={showToast} />}
          {activeTab === "gallery" && <GalleryTab onToast={showToast} />}
          {activeTab === "donations" && isAdmin && <DonationsTab onToast={showToast} />}
          {activeTab === "members" && <CommunityTab mode="members" onToast={showToast} />}
          {activeTab === "volunteers" && <CommunityTab mode="volunteers" onToast={showToast} />}
          {activeTab === "enquiries" && <CommunityTab mode="enquiries" onToast={showToast} />}
          {activeTab === "subscribers" && <CommunityTab mode="subscribers" onToast={showToast} />}
          {activeTab === "notifications" && isAdmin && <NotificationsTab onToast={showToast} />}
          {activeTab === "settings" && isAdmin && <SettingsTab onToast={showToast} />}
          {activeTab === "users" && isAdmin && <UsersTab onToast={showToast} />}
        </main>
      </div>
    </div>
  );
}
