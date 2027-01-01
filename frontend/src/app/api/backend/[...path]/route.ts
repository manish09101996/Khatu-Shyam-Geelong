import crypto from "crypto";
import path from "path";
import { mkdir, writeFile } from "fs/promises";
import { NextRequest, NextResponse } from "next/server";
import type { RowDataPacket } from "mysql2/promise";
import {
  csvEscape,
  dbExec,
  dbQuery,
  getBootstrapFromMySQL,
  getSiteSettingsMap,
  hashPassword,
  hasMySqlConfig,
  nowSql,
  signAuthToken,
  slugify,
  verifyAuthHeader,
  verifyPassword,
  type TokenPayload,
} from "@/lib/mysqlApi";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function bad(message: string, status = 400) {
  return NextResponse.json({ message }, { status });
}

function requireRole(req: NextRequest, allowedRoles: string[]): TokenPayload | NextResponse {
  const user = verifyAuthHeader(req.headers.get("authorization"));
  if (!user) return bad("Unauthenticated or session expired. Please sign in again.", 401);
  if (!allowedRoles.includes(user.role)) return bad("Insufficient permissions for this action.", 403);
  return user;
}

function isEmail(v: unknown): boolean {
  return typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

function asBoolInt(v: unknown, def = 0): number {
  if (v === undefined || v === null) return def;
  return v === true || v === 1 || v === "1" || v === "true" ? 1 : 0;
}

function normalizeBoolFields<T extends Record<string, unknown>>(row: T, fields: string[]): T {
  const copy = { ...row } as Record<string, unknown>;
  for (const f of fields) {
    if (f in copy) copy[f] = copy[f] === 1 || copy[f] === true || copy[f] === "1" || copy[f] === "true";
  }
  return copy as T;
}

function randomCode(len = 6): string {
  return crypto.randomBytes(len).toString("hex").toUpperCase().slice(0, len);
}

async function handleRequest(req: NextRequest, context: { params: { path: string[] } }) {
  const segments = context.params.path || [];
  const route = segments.join("/");
  const method = req.method.toUpperCase();

  if (!hasMySqlConfig()) {
    return bad(
      "Database is not configured. Set DATABASE_URL (Hostinger MySQL) or BACKEND_INTERNAL_URL (Laravel API).",
      503
    );
  }

  try {
    // ── HEALTH ────────────────────────────────────────────────────────────────
    if (method === "GET" && route === "health") {
      await dbQuery("SELECT 1");
      return NextResponse.json({ status: "ok", driver: "mysql", timezone: "Australia/Melbourne" });
    }

    // ── PUBLIC READ ───────────────────────────────────────────────────────────
    if (method === "GET" && route === "public/bootstrap") {
      return NextResponse.json({ data: await getBootstrapFromMySQL() });
    }

    if (method === "GET" && route === "public/events") {
      const rows = await dbQuery<RowDataPacket[]>(
        `SELECT e.*, COUNT(er.id) AS registrations_count
         FROM \`events\` e LEFT JOIN \`event_registrations\` er ON er.event_id = e.id
         WHERE e.is_published = 1 GROUP BY e.id ORDER BY e.event_date ASC`
      );
      return NextResponse.json({
        data: rows.map((r) => ({
          ...normalizeBoolFields(r, ["is_location_tbc", "registration_open", "is_featured", "is_published"]),
          registrations_count: Number(r.registrations_count || 0),
        })),
      });
    }

    if (method === "GET" && route.startsWith("public/events/")) {
      const slug = segments[2];
      const rows = await dbQuery<RowDataPacket[]>(
        `SELECT e.*, COUNT(er.id) AS registrations_count
         FROM \`events\` e LEFT JOIN \`event_registrations\` er ON er.event_id = e.id
         WHERE e.slug = ? AND e.is_published = 1 GROUP BY e.id LIMIT 1`,
        [slug]
      );
      if (!rows[0]) return bad("Event not found.", 404);
      return NextResponse.json({
        data: {
          ...normalizeBoolFields(rows[0], ["is_location_tbc", "registration_open", "is_featured", "is_published"]),
          registrations_count: Number(rows[0].registrations_count || 0),
        },
      });
    }

    if (method === "GET" && route === "public/timings") {
      const rows = await dbQuery<RowDataPacket[]>(
        "SELECT * FROM `temple_timings` WHERE `is_active` = 1 ORDER BY `sort_order` ASC"
      );
      return NextResponse.json({
        data: rows.map((r) => normalizeBoolFields(r, ["is_placeholder", "is_active"])),
      });
    }

    if (method === "GET" && route === "public/programs") {
      const rows = await dbQuery<RowDataPacket[]>(
        "SELECT * FROM `programs` WHERE `is_active` = 1 ORDER BY `sort_order` ASC"
      );
      return NextResponse.json({ data: rows.map((r) => normalizeBoolFields(r, ["is_active"])) });
    }

    if (method === "GET" && route === "public/gallery") {
      const rows = await dbQuery<RowDataPacket[]>(
        "SELECT * FROM `gallery_items` WHERE `is_active` = 1 ORDER BY `sort_order` ASC"
      );
      return NextResponse.json({
        data: rows.map((r) => normalizeBoolFields(r, ["is_featured", "is_active"])),
      });
    }

    if (method === "GET" && route === "public/settings") {
      return NextResponse.json({
        data: await getSiteSettingsMap(),
        payment_gateways: {
          stripe_enabled: Boolean(process.env.STRIPE_SECRET_KEY),
          paypal_enabled: Boolean(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_SECRET),
        },
      });
    }

    // ── PUBLIC FORMS ──────────────────────────────────────────────────────────
    if (method === "POST" && route.startsWith("forms/")) {
      const body = await req.json();
      if (body?.website_hp) {
        return NextResponse.json({ message: "Thank you for your submission." });
      }
      const ts = nowSql();

      if (route === "forms/contact") {
        const { full_name, email, phone, subject, message } = body || {};
        if (!full_name?.trim() || !isEmail(email) || !subject?.trim() || !message?.trim() || message.trim().length < 8) {
          return bad("Please provide your name, a valid email, subject, and a message (at least 8 characters).", 422);
        }
        const res = await dbExec(
          "INSERT INTO `contact_enquiries` (`full_name`,`email`,`phone`,`subject`,`message`,`status`,`created_at`,`updated_at`) VALUES (?,?,?,?,?,'new',?,?)",
          [full_name.trim(), email.trim(), phone?.trim() || null, subject.trim(), message.trim(), ts, ts]
        );
        return NextResponse.json(
          {
            message: "Thank you! Your enquiry has been saved securely in our system.",
            data: { id: res.insertId, full_name: full_name.trim(), email: email.trim(), subject: subject.trim() },
          },
          { status: 201 }
        );
      }

      if (route === "forms/event-register") {
        const { event_id, full_name, email, phone, attendees_count, notes } = body || {};
        if (!event_id || !full_name?.trim() || !isEmail(email)) {
          return bad("Please complete event, full name, and a valid email address.", 422);
        }
        const evRows = await dbQuery<RowDataPacket[]>("SELECT * FROM `events` WHERE `id` = ? LIMIT 1", [Number(event_id)]);
        const ev = evRows[0];
        if (!ev) return bad("Selected event was not found.", 404);
        if (!asBoolInt(ev.registration_open, 1)) return bad("Registration for this event is currently closed.", 422);

        const count = Math.min(20, Math.max(1, Number(attendees_count || 1)));
        const res = await dbExec(
          "INSERT INTO `event_registrations` (`event_id`,`full_name`,`email`,`phone`,`attendees_count`,`notes`,`status`,`created_at`,`updated_at`) VALUES (?,?,?,?,?,?,'confirmed',?,?)",
          [Number(event_id), full_name.trim(), email.trim(), phone?.trim() || null, count, notes?.trim() || null, ts, ts]
        );
        return NextResponse.json(
          {
            message: `Registration confirmed for ${ev.title_en}. Jai Shri Shyam!`,
            data: { id: res.insertId, event_id: Number(event_id), attendees_count: count },
          },
          { status: 201 }
        );
      }

      if (route === "forms/membership") {
        const { full_name, email, phone, suburb, membership_type, family_count, notes } = body || {};
        if (!full_name?.trim() || !isEmail(email) || !["individual", "family", "life", "patron"].includes(membership_type)) {
          return bad("Please provide your name, a valid email, and a membership category.", 422);
        }
        const res = await dbExec(
          "INSERT INTO `members` (`full_name`,`email`,`phone`,`suburb`,`membership_type`,`family_count`,`notes`,`status`,`created_at`,`updated_at`) VALUES (?,?,?,?,?,?,?,'pending',?,?)",
          [
            full_name.trim(),
            email.trim(),
            phone?.trim() || null,
            suburb?.trim() || null,
            membership_type,
            Math.max(1, Math.min(20, Number(family_count || 1))),
            notes?.trim() || null,
            ts,
            ts,
          ]
        );
        return NextResponse.json(
          {
            message: "Thank you! Your membership application has been submitted for committee review.",
            data: { id: res.insertId },
          },
          { status: 201 }
        );
      }

      if (route === "forms/volunteer") {
        const { full_name, email, phone, type, area_of_interest, availability, sponsorship_event, notes } = body || {};
        if (!full_name?.trim() || !isEmail(email) || !["volunteer", "seva", "sponsor"].includes(type)) {
          return bad("Please provide your name, valid email, and participation type.", 422);
        }
        const res = await dbExec(
          "INSERT INTO `volunteers` (`full_name`,`email`,`phone`,`type`,`area_of_interest`,`availability`,`sponsorship_event`,`notes`,`status`,`created_at`,`updated_at`) VALUES (?,?,?,?,?,?,?,?,'pending',?,?)",
          [
            full_name.trim(),
            email.trim(),
            phone?.trim() || null,
            type,
            area_of_interest?.trim() || null,
            availability?.trim() || null,
            sponsorship_event?.trim() || null,
            notes?.trim() || null,
            ts,
            ts,
          ]
        );
        const label = type === "seva" ? "seva participation" : type === "sponsor" ? "event sponsorship enquiry" : "volunteer application";
        return NextResponse.json(
          { message: `Thank you! Your ${label} has been received.`, data: { id: res.insertId } },
          { status: 201 }
        );
      }

      if (route === "forms/newsletter") {
        const { email, name } = body || {};
        if (!isEmail(email)) return bad("Please provide a valid email address.", 422);
        const cleanEmail = email.trim().toLowerCase();
        await dbExec(
          `INSERT INTO \`newsletter_subscribers\` (\`email\`,\`name\`,\`status\`,\`created_at\`,\`updated_at\`)
           VALUES (?,?,'active',?,?)
           ON DUPLICATE KEY UPDATE \`name\` = COALESCE(VALUES(\`name\`), \`name\`), \`status\` = 'active', \`updated_at\` = VALUES(\`updated_at\`)`,
          [cleanEmail, name?.trim() || null, ts, ts]
        );
        return NextResponse.json(
          { message: "Thank you for subscribing to Khatu Shyam Geelong updates!" },
          { status: 201 }
        );
      }

      if (route === "forms/donate") {
        const {
          donor_name,
          donor_email,
          donor_phone,
          amount_aud,
          frequency,
          purpose,
          payment_provider,
          message,
          is_anonymous,
        } = body || {};
        const amount = Number(amount_aud);
        if (
          !donor_name?.trim() ||
          !isEmail(donor_email) ||
          !Number.isFinite(amount) ||
          amount < 1 ||
          amount > 100000 ||
          !["one_time", "monthly"].includes(frequency) ||
          !["stripe", "paypal", "pledge"].includes(payment_provider)
        ) {
          return bad("Please complete donor name, valid email, and amount (at least $1 AUD).", 422);
        }

        const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
        const receiptNumber = `KSG-${datePart}-${randomCode(6)}`;
        const status = payment_provider === "pledge" ? "pledged" : "pending";

        const res = await dbExec(
          `INSERT INTO \`donations\`
           (\`receipt_number\`,\`donor_name\`,\`donor_email\`,\`donor_phone\`,\`amount_aud\`,\`frequency\`,\`purpose\`,\`payment_provider\`,\`payment_status\`,\`message\`,\`is_anonymous\`,\`created_at\`,\`updated_at\`)
           VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`,
          [
            receiptNumber,
            donor_name.trim(),
            donor_email.trim(),
            donor_phone?.trim() || null,
            amount.toFixed(2),
            frequency,
            purpose?.trim() || "General Temple & Community Fund",
            payment_provider,
            status,
            message?.trim() || null,
            is_anonymous ? 1 : 0,
            ts,
            ts,
          ]
        );

        let checkoutUrl: string | null = null;
        let providerNote =
          "Your donation pledge has been securely recorded. Payment instructions or verified gateway details will be shared by the Society committee.";

        if (payment_provider === "stripe" && process.env.STRIPE_SECRET_KEY) {
          const frontendUrl = (process.env.NEXT_PUBLIC_SITE_URL || req.nextUrl.origin).replace(/\/$/, "");
          const params = new URLSearchParams({
            mode: frequency === "monthly" ? "subscription" : "payment",
            customer_email: donor_email.trim(),
            success_url: `${frontendUrl}/donations?status=success&receipt=${receiptNumber}`,
            cancel_url: `${frontendUrl}/donations?status=cancelled&receipt=${receiptNumber}`,
            "metadata[receipt_number]": receiptNumber,
            "line_items[0][quantity]": "1",
            "line_items[0][price_data][currency]": "aud",
            "line_items[0][price_data][unit_amount]": String(Math.round(amount * 100)),
            "line_items[0][price_data][product_data][name]": `Donation: ${purpose || "Community Support"}`,
          });
          if (frequency === "monthly") {
            params.set("line_items[0][price_data][recurring][interval]", "month");
          }
          const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`,
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: params.toString(),
          });
          const stripeData = await stripeRes.json();
          if (stripeRes.ok && stripeData?.url) {
            checkoutUrl = stripeData.url;
            await dbExec("UPDATE `donations` SET `transaction_ref` = ? WHERE `id` = ?", [stripeData.id, res.insertId]);
            providerNote = "Redirecting to secure Stripe Checkout…";
          } else {
            providerNote = "Stripe credentials are not active yet. Your contribution record has been saved with a receipt reference.";
          }
        } else if (payment_provider === "paypal" && !process.env.PAYPAL_CLIENT_ID) {
          providerNote = "PayPal merchant credentials are not yet configured. Your contribution intent has been saved safely with a reference receipt.";
        }

        return NextResponse.json(
          {
            message: providerNote,
            checkout_url: checkoutUrl,
            data: {
              id: res.insertId,
              receipt_number: receiptNumber,
              donor_name: donor_name.trim(),
              donor_email: donor_email.trim(),
              amount_aud: amount,
              frequency,
              purpose: purpose || "General Temple & Community Fund",
              payment_provider,
              payment_status: status,
              is_anonymous: Boolean(is_anonymous),
              created_at: ts,
            },
          },
          { status: 201 }
        );
      }
    }

    // ── AUTH ──────────────────────────────────────────────────────────────────
    if (method === "POST" && route === "auth/login") {
      const { email, password } = await req.json();
      if (!isEmail(email) || !password) return bad("Invalid email or password.", 401);
      const rows = await dbQuery<RowDataPacket[]>(
        "SELECT `id`,`name`,`email`,`password`,`role`,`is_active` FROM `users` WHERE `email` = ? LIMIT 1",
        [email.trim()]
      );
      const user = rows[0];
      if (!user || !(await verifyPassword(String(password), String(user.password)))) {
        return bad("Invalid email or password.", 401);
      }
      if (!asBoolInt(user.is_active, 1)) return bad("This account is currently deactivated.", 403);
      const token = signAuthToken({ id: user.id, name: user.name, email: user.email, role: user.role });
      return NextResponse.json({
        token,
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
      });
    }

    if (method === "GET" && route === "auth/me") {
      const user = requireRole(req, ["super_admin", "admin", "staff", "editor"]);
      if (user instanceof NextResponse) return user;
      return NextResponse.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    }

    if (method === "POST" && route === "auth/logout") {
      return NextResponse.json({ message: "Signed out successfully." });
    }

    // ── ADMIN API ─────────────────────────────────────────────────────────────
    if (route.startsWith("admin/")) {
      const staff = requireRole(req, ["super_admin", "admin", "staff", "editor"]);
      if (staff instanceof NextResponse) return staff;

      const ts = nowSql();
      const adminOnly = (r: string) =>
        r === "admin/settings" ||
        r.startsWith("admin/donations") ||
        r === "admin/notifications/send" ||
        r.startsWith("admin/users");

      if (adminOnly(route) && !["super_admin", "admin"].includes(staff.role)) {
        return bad("Administrator permission required for this section.", 403);
      }

      if (method === "GET" && route === "admin/stats") {
        const [donPaid, donPending, evUp, evReg, mem, vol, enq, enqNew, sub, gal, prog] =
          await Promise.all([
            dbQuery<RowDataPacket[]>("SELECT COALESCE(SUM(amount_aud),0) AS total, COUNT(*) AS cnt FROM `donations` WHERE `payment_status` = 'paid'"),
            dbQuery<RowDataPacket[]>("SELECT COUNT(*) AS cnt FROM `donations` WHERE `payment_status` IN ('pending','pledged')"),
            dbQuery<RowDataPacket[]>("SELECT COUNT(*) AS cnt FROM `events` WHERE `event_date` >= CURDATE()"),
            dbQuery<RowDataPacket[]>("SELECT COUNT(*) AS cnt FROM `event_registrations`"),
            dbQuery<RowDataPacket[]>("SELECT COUNT(*) AS cnt FROM `members`"),
            dbQuery<RowDataPacket[]>("SELECT COUNT(*) AS cnt FROM `volunteers`"),
            dbQuery<RowDataPacket[]>("SELECT COUNT(*) AS cnt FROM `contact_enquiries`"),
            dbQuery<RowDataPacket[]>("SELECT COUNT(*) AS cnt FROM `contact_enquiries` WHERE `status` = 'new'"),
            dbQuery<RowDataPacket[]>("SELECT COUNT(*) AS cnt FROM `newsletter_subscribers` WHERE `status` = 'active'"),
            dbQuery<RowDataPacket[]>("SELECT COUNT(*) AS cnt FROM `gallery_items`"),
            dbQuery<RowDataPacket[]>("SELECT COUNT(*) AS cnt FROM `programs`"),
          ]);
        return NextResponse.json({
          data: {
            total_donations_aud: Number(donPaid[0]?.total || 0),
            paid_donations_count: Number(donPaid[0]?.cnt || 0),
            pending_donations_count: Number(donPending[0]?.cnt || 0),
            upcoming_events_count: Number(evUp[0]?.cnt || 0),
            event_registrations_count: Number(evReg[0]?.cnt || 0),
            members_count: Number(mem[0]?.cnt || 0),
            volunteers_count: Number(vol[0]?.cnt || 0),
            enquiries_count: Number(enq[0]?.cnt || 0),
            unread_enquiries_count: Number(enqNew[0]?.cnt || 0),
            subscribers_count: Number(sub[0]?.cnt || 0),
            gallery_count: Number(gal[0]?.cnt || 0),
            programs_count: Number(prog[0]?.cnt || 0),
          },
        });
      }

      // Settings
      if (method === "GET" && route === "admin/settings") {
        return NextResponse.json({ data: await getSiteSettingsMap() });
      }
      if (method === "PUT" && route === "admin/settings") {
        const { settings } = await req.json();
        if (!settings || typeof settings !== "object") return bad("Invalid settings payload.", 422);
        for (const [k, v] of Object.entries(settings)) {
          const group = k.startsWith("social_")
            ? "social"
            : k.startsWith("seo_") || ["ga_measurement_id", "gsc_verification"].includes(k)
            ? "seo"
            : ["address", "address_verified", "phone", "whatsapp", "email", "google_maps_embed_url", "suburb"].includes(k)
            ? "contact"
            : ["tax_deductible_status", "donation_notice"].includes(k)
            ? "donations"
            : "general";
          const stored = typeof v === "boolean" ? (v ? "true" : "false") : String(v ?? "");
          await dbExec(
            `INSERT INTO \`site_settings\` (\`key\`,\`value\`,\`group\`,\`created_at\`,\`updated_at\`)
             VALUES (?,?,?,?,?)
             ON DUPLICATE KEY UPDATE \`value\` = VALUES(\`value\`), \`group\` = VALUES(\`group\`), \`updated_at\` = VALUES(\`updated_at\`)`,
            [k, stored, group, ts, ts]
          );
        }
        return NextResponse.json({ message: "Settings updated.", data: await getSiteSettingsMap() });
      }

      // Banners
      if (method === "GET" && route === "admin/banners") {
        const rows = await dbQuery<RowDataPacket[]>("SELECT * FROM `home_banners` ORDER BY `sort_order` ASC");
        return NextResponse.json({ data: rows.map((r) => normalizeBoolFields(r, ["is_active"])) });
      }
      if ((method === "POST" && route === "admin/banners") || (method === "PUT" && segments[1] === "banners" && segments[2])) {
        const b = await req.json();
        const id = segments[2] ? Number(segments[2]) : null;
        if (id) {
          await dbExec(
            "UPDATE `home_banners` SET `eyebrow_en`=?,`eyebrow_hi`=?,`heading_en`=?,`heading_hi`=?,`subheading_en`=?,`subheading_hi`=?,`hindi_verse`=?,`image_url`=?,`is_active`=?,`sort_order`=?,`updated_at`=? WHERE `id`=?",
            [b.eyebrow_en || null, b.eyebrow_hi || null, b.heading_en, b.heading_hi || null, b.subheading_en || null, b.subheading_hi || null, b.hindi_verse || null, b.image_url, asBoolInt(b.is_active, 1), Number(b.sort_order || 1), ts, id]
          );
        } else {
          await dbExec(
            "INSERT INTO `home_banners` (`eyebrow_en`,`eyebrow_hi`,`heading_en`,`heading_hi`,`subheading_en`,`subheading_hi`,`hindi_verse`,`image_url`,`is_active`,`sort_order`,`created_at`,`updated_at`) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)",
            [b.eyebrow_en || null, b.eyebrow_hi || null, b.heading_en, b.heading_hi || null, b.subheading_en || null, b.subheading_hi || null, b.hindi_verse || null, b.image_url, asBoolInt(b.is_active, 1), Number(b.sort_order || 1), ts, ts]
          );
        }
        return NextResponse.json({ message: "Banner saved." });
      }
      if (method === "DELETE" && segments[1] === "banners" && segments[2]) {
        await dbExec("DELETE FROM `home_banners` WHERE `id` = ?", [Number(segments[2])]);
        return NextResponse.json({ message: "Banner deleted." });
      }

      // Page Blocks
      if (method === "GET" && route === "admin/page-blocks") {
        return NextResponse.json({ data: await dbQuery("SELECT * FROM `page_blocks` ORDER BY `page_slug` ASC") });
      }
      if ((method === "POST" && route === "admin/page-blocks") || (method === "PUT" && segments[1] === "page-blocks" && segments[2])) {
        const b = await req.json();
        const id = segments[2] ? Number(segments[2]) : null;
        if (id) {
          await dbExec(
            "UPDATE `page_blocks` SET `title_en`=?,`title_hi`=?,`body_en`=?,`body_hi`=?,`image_url`=?,`cta_label`=?,`cta_url`=?,`updated_at`=? WHERE `id`=?",
            [b.title_en, b.title_hi || null, b.body_en, b.body_hi || null, b.image_url || null, b.cta_label || null, b.cta_url || null, ts, id]
          );
        } else {
          await dbExec(
            `INSERT INTO \`page_blocks\` (\`page_slug\`,\`section_key\`,\`title_en\`,\`title_hi\`,\`body_en\`,\`body_hi\`,\`image_url\`,\`cta_label\`,\`cta_url\`,\`created_at\`,\`updated_at\`)
             VALUES (?,?,?,?,?,?,?,?,?,?,?)
             ON DUPLICATE KEY UPDATE \`title_en\`=VALUES(\`title_en\`),\`body_en\`=VALUES(\`body_en\`),\`updated_at\`=VALUES(\`updated_at\`)`,
            [b.page_slug, b.section_key, b.title_en, b.title_hi || null, b.body_en, b.body_hi || null, b.image_url || null, b.cta_label || null, b.cta_url || null, ts, ts]
          );
        }
        return NextResponse.json({ message: "Content block saved." });
      }

      // Announcements
      if (method === "GET" && route === "admin/announcements") {
        const rows = await dbQuery<RowDataPacket[]>("SELECT * FROM `announcements` ORDER BY `id` DESC");
        return NextResponse.json({ data: rows.map((r) => normalizeBoolFields(r, ["is_active"])) });
      }
      if ((method === "POST" && route === "admin/announcements") || (method === "PUT" && segments[1] === "announcements" && segments[2])) {
        const b = await req.json();
        const id = segments[2] ? Number(segments[2]) : null;
        if (id) {
          await dbExec(
            "UPDATE `announcements` SET `title_en`=?,`title_hi`=?,`message_en`=?,`message_hi`=?,`link_url`=?,`link_label`=?,`priority`=?,`is_active`=?,`updated_at`=? WHERE `id`=?",
            [b.title_en, b.title_hi || null, b.message_en, b.message_hi || null, b.link_url || null, b.link_label || null, b.priority || "info", asBoolInt(b.is_active, 1), ts, id]
          );
        } else {
          await dbExec(
            "INSERT INTO `announcements` (`title_en`,`title_hi`,`message_en`,`message_hi`,`link_url`,`link_label`,`priority`,`is_active`,`created_at`,`updated_at`) VALUES (?,?,?,?,?,?,?,?,?,?)",
            [b.title_en, b.title_hi || null, b.message_en, b.message_hi || null, b.link_url || null, b.link_label || null, b.priority || "info", asBoolInt(b.is_active, 1), ts, ts]
          );
        }
        return NextResponse.json({ message: "Announcement saved." });
      }
      if (method === "DELETE" && segments[1] === "announcements" && segments[2]) {
        await dbExec("DELETE FROM `announcements` WHERE `id` = ?", [Number(segments[2])]);
        return NextResponse.json({ message: "Announcement deleted." });
      }

      // Temple Timings
      if (method === "GET" && route === "admin/timings") {
        const rows = await dbQuery<RowDataPacket[]>("SELECT * FROM `temple_timings` ORDER BY `sort_order` ASC");
        return NextResponse.json({ data: rows.map((r) => normalizeBoolFields(r, ["is_placeholder", "is_active"])) });
      }
      if ((method === "POST" && route === "admin/timings") || (method === "PUT" && segments[1] === "timings" && segments[2])) {
        const b = await req.json();
        const id = segments[2] ? Number(segments[2]) : null;
        if (id) {
          await dbExec(
            "UPDATE `temple_timings` SET `category`=?,`title_en`=?,`title_hi`=?,`day_label`=?,`time_label`=?,`notes`=?,`is_placeholder`=?,`sort_order`=?,`is_active`=?,`updated_at`=? WHERE `id`=?",
            [b.category, b.title_en, b.title_hi || null, b.day_label, b.time_label, b.notes || null, asBoolInt(b.is_placeholder, 0), Number(b.sort_order || 1), asBoolInt(b.is_active, 1), ts, id]
          );
        } else {
          await dbExec(
            "INSERT INTO `temple_timings` (`category`,`title_en`,`title_hi`,`day_label`,`time_label`,`notes`,`is_placeholder`,`sort_order`,`is_active`,`created_at`,`updated_at`) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
            [b.category, b.title_en, b.title_hi || null, b.day_label, b.time_label, b.notes || null, asBoolInt(b.is_placeholder, 0), Number(b.sort_order || 1), asBoolInt(b.is_active, 1), ts, ts]
          );
        }
        return NextResponse.json({ message: "Timing saved." });
      }
      if (method === "DELETE" && segments[1] === "timings" && segments[2]) {
        await dbExec("DELETE FROM `temple_timings` WHERE `id` = ?", [Number(segments[2])]);
        return NextResponse.json({ message: "Timing deleted." });
      }

      // Events & Registrations
      if (method === "GET" && route === "admin/events") {
        const rows = await dbQuery<RowDataPacket[]>(
          `SELECT e.*, COUNT(er.id) AS registrations_count
           FROM \`events\` e LEFT JOIN \`event_registrations\` er ON er.event_id = e.id
           GROUP BY e.id ORDER BY e.event_date ASC`
        );
        return NextResponse.json({
          data: rows.map((r) => ({
            ...normalizeBoolFields(r, ["is_location_tbc", "registration_open", "is_featured", "is_published"]),
            registrations_count: Number(r.registrations_count || 0),
          })),
        });
      }
      if ((method === "POST" && route === "admin/events") || (method === "PUT" && segments[1] === "events" && segments[2])) {
        const b = await req.json();
        const id = segments[2] ? Number(segments[2]) : null;
        if (id) {
          await dbExec(
            `UPDATE \`events\` SET \`title_en\`=?, \`title_hi\`=?, \`category\`=?, \`event_date\`=?, \`start_time\`=?, \`end_time\`=?, \`location\`=?, \`is_location_tbc\`=?, \`short_description_en\`=?, \`description_en\`=?, \`image_url\`=?, \`registration_open\`=?, \`is_featured\`=?, \`is_published\`=?, \`updated_at\`=? WHERE \`id\`=?`,
            [b.title_en, b.title_hi || null, b.category, b.event_date, b.start_time, b.end_time || null, b.location, asBoolInt(b.is_location_tbc, 1), b.short_description_en, b.description_en, b.image_url || "/images/event-bhajan-sandhya.jpg", asBoolInt(b.registration_open, 1), asBoolInt(b.is_featured, 0), asBoolInt(b.is_published, 1), ts, id]
          );
        } else {
          const slug = `${slugify(b.title_en)}-${randomCode(4).toLowerCase()}`;
          await dbExec(
            `INSERT INTO \`events\` (\`title_en\`,\`title_hi\`,\`slug\`,\`category\`,\`event_date\`,\`start_time\`,\`end_time\`,\`timezone\`,\`location\`,\`is_location_tbc\`,\`short_description_en\`,\`description_en\`,\`image_url\`,\`poster_url\`,\`registration_open\`,\`is_featured\`,\`is_published\`,\`created_at\`,\`updated_at\`)
             VALUES (?,?,?,?,?,?,?,'Australia/Melbourne',?,?,?,?,?,?,?,?,?,?,?)`,
            [b.title_en, b.title_hi || null, slug, b.category, b.event_date, b.start_time, b.end_time || null, b.location, asBoolInt(b.is_location_tbc, 1), b.short_description_en, b.description_en, b.image_url || "/images/event-bhajan-sandhya.jpg", b.poster_url || b.image_url || "/images/event-bhajan-sandhya.jpg", asBoolInt(b.registration_open, 1), asBoolInt(b.is_featured, 0), asBoolInt(b.is_published, 1), ts, ts]
          );
        }
        return NextResponse.json({ message: "Event saved." });
      }
      if (method === "DELETE" && segments[1] === "events" && segments[2]) {
        await dbExec("DELETE FROM `events` WHERE `id` = ?", [Number(segments[2])]);
        return NextResponse.json({ message: "Event deleted." });
      }
      if (method === "GET" && route === "admin/event-registrations") {
        const rows = await dbQuery<RowDataPacket[]>(
          `SELECT er.*, e.title_en AS event_title, e.event_date
           FROM \`event_registrations\` er LEFT JOIN \`events\` e ON e.id = er.event_id
           ORDER BY er.id DESC`
        );
        return NextResponse.json({
          data: rows.map((r) => ({ ...r, event: { title_en: r.event_title, event_date: r.event_date } })),
        });
      }

      // Programs
      if (method === "GET" && route === "admin/programs") {
        const rows = await dbQuery<RowDataPacket[]>("SELECT * FROM `programs` ORDER BY `sort_order` ASC");
        return NextResponse.json({ data: rows.map((r) => normalizeBoolFields(r, ["is_active"])) });
      }
      if ((method === "POST" && route === "admin/programs") || (method === "PUT" && segments[1] === "programs" && segments[2])) {
        const b = await req.json();
        const id = segments[2] ? Number(segments[2]) : null;
        if (id) {
          await dbExec(
            "UPDATE `programs` SET `title_en`=?,`title_hi`=?,`category`=?,`schedule_label`=?,`audience`=?,`summary_en`=?,`description_en`=?,`image_url`=?,`status`=?,`sort_order`=?,`is_active`=?,`updated_at`=? WHERE `id`=?",
            [b.title_en, b.title_hi || null, b.category, b.schedule_label, b.audience || "All Ages", b.summary_en, b.description_en, b.image_url || "/images/activity-cultural-education.jpg", b.status || "proposed", Number(b.sort_order || 1), asBoolInt(b.is_active, 1), ts, id]
          );
        } else {
          await dbExec(
            "INSERT INTO `programs` (`title_en`,`title_hi`,`slug`,`category`,`schedule_label`,`audience`,`summary_en`,`description_en`,`image_url`,`status`,`sort_order`,`is_active`,`created_at`,`updated_at`) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
            [b.title_en, b.title_hi || null, `${slugify(b.title_en)}-${randomCode(4).toLowerCase()}`, b.category, b.schedule_label, b.audience || "All Ages", b.summary_en, b.description_en, b.image_url || "/images/activity-cultural-education.jpg", b.status || "proposed", Number(b.sort_order || 1), asBoolInt(b.is_active, 1), ts, ts]
          );
        }
        return NextResponse.json({ message: "Program saved." });
      }
      if (method === "DELETE" && segments[1] === "programs" && segments[2]) {
        await dbExec("DELETE FROM `programs` WHERE `id` = ?", [Number(segments[2])]);
        return NextResponse.json({ message: "Program deleted." });
      }

      // Gallery + Upload
      if (method === "GET" && route === "admin/gallery") {
        const rows = await dbQuery<RowDataPacket[]>("SELECT * FROM `gallery_items` ORDER BY `sort_order` ASC, `id` DESC");
        return NextResponse.json({ data: rows.map((r) => normalizeBoolFields(r, ["is_featured", "is_active"])) });
      }
      if ((method === "POST" && route === "admin/gallery") || (method === "PUT" && segments[1] === "gallery" && segments[2])) {
        const b = await req.json();
        const id = segments[2] ? Number(segments[2]) : null;
        if (id) {
          await dbExec(
            "UPDATE `gallery_items` SET `title_en`=?,`title_hi`=?,`category`=?,`media_type`=?,`media_url`=?,`caption`=?,`sort_order`=?,`is_featured`=?,`is_active`=?,`updated_at`=? WHERE `id`=?",
            [b.title_en, b.title_hi || null, b.category, b.media_type, b.media_url, b.caption || null, Number(b.sort_order || 1), asBoolInt(b.is_featured, 0), asBoolInt(b.is_active, 1), ts, id]
          );
        } else {
          await dbExec(
            "INSERT INTO `gallery_items` (`title_en`,`title_hi`,`category`,`media_type`,`media_url`,`caption`,`sort_order`,`is_featured`,`is_active`,`created_at`,`updated_at`) VALUES (?,?,?,?,?,?,?,?,?,?,?)",
            [b.title_en, b.title_hi || null, b.category, b.media_type, b.media_url, b.caption || null, Number(b.sort_order || 1), asBoolInt(b.is_featured, 0), asBoolInt(b.is_active, 1), ts, ts]
          );
        }
        return NextResponse.json({ message: "Gallery item saved." });
      }
      if (method === "DELETE" && segments[1] === "gallery" && segments[2]) {
        await dbExec("DELETE FROM `gallery_items` WHERE `id` = ?", [Number(segments[2])]);
        return NextResponse.json({ message: "Gallery item deleted." });
      }
      if (method === "POST" && route === "admin/upload") {
        const formData = await req.formData();
        const file = formData.get("file") as File | null;
        if (!file || !file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) {
          return bad("Please upload a valid image file (max 5 MB).", 422);
        }
        const ext = (file.name.split(".").pop() || "jpg").replace(/[^a-z0-9]/gi, "").slice(0, 5);
        const filename = `ksg-${Date.now()}-${randomCode(6).toLowerCase()}.${ext}`;
        const uploadsDir = path.join(process.cwd(), "public", "uploads");
        await mkdir(uploadsDir, { recursive: true });
        await writeFile(path.join(uploadsDir, filename), Buffer.from(await file.arrayBuffer()));
        return NextResponse.json({ url: `/uploads/${filename}` });
      }

      // Donations & CSV Export
      if (method === "GET" && route === "admin/donations") {
        const rows = await dbQuery<RowDataPacket[]>("SELECT * FROM `donations` ORDER BY `id` DESC");
        return NextResponse.json({
          data: rows.map((r) => ({ ...normalizeBoolFields(r, ["is_anonymous"]), amount_aud: Number(r.amount_aud) })),
        });
      }
      if (method === "PUT" && segments[1] === "donations" && segments[2] && segments[3] === "status") {
        const b = await req.json();
        await dbExec(
          "UPDATE `donations` SET `payment_status`=?, `transaction_ref`=COALESCE(?,`transaction_ref`), `updated_at`=? WHERE `id`=?",
          [b.payment_status, b.transaction_ref || null, ts, Number(segments[2])]
        );
        return NextResponse.json({ message: "Donation updated." });
      }
      if (method === "GET" && route === "admin/donations/export/csv") {
        const rows = await dbQuery<RowDataPacket[]>("SELECT * FROM `donations` ORDER BY `id` DESC");
        const header = [
          "Receipt Number", "Date (UTC)", "Donor Name", "Email", "Phone",
          "Amount (AUD)", "Frequency", "Purpose", "Provider", "Status", "Transaction Ref", "Anonymous",
        ].join(",");
        const body = rows.map((r) =>
          [
            r.receipt_number, r.created_at, r.donor_name, r.donor_email, r.donor_phone,
            Number(r.amount_aud).toFixed(2), r.frequency, r.purpose, r.payment_provider,
            r.payment_status, r.transaction_ref, asBoolInt(r.is_anonymous) ? "Yes" : "No",
          ]
            .map(csvEscape)
            .join(",")
        );
        const csv = "\uFEFF" + [header, ...body].join("\r\n");
        return new NextResponse(csv, {
          status: 200,
          headers: {
            "Content-Type": "text/csv; charset=UTF-8",
            "Content-Disposition": `attachment; filename="khatu-shyam-geelong-donations-${new Date().toISOString().slice(0, 10)}.csv"`,
          },
        });
      }

      // Members / Volunteers / Enquiries / Subscribers
      if (method === "GET" && route === "admin/members") {
        return NextResponse.json({ data: await dbQuery("SELECT * FROM `members` ORDER BY `id` DESC") });
      }
      if (method === "PUT" && segments[1] === "members" && segments[2] && segments[3] === "status") {
        const b = await req.json();
        await dbExec("UPDATE `members` SET `status`=?, `updated_at`=? WHERE `id`=?", [b.status, ts, Number(segments[2])]);
        return NextResponse.json({ message: "Member updated." });
      }
      if (method === "GET" && route === "admin/volunteers") {
        return NextResponse.json({ data: await dbQuery("SELECT * FROM `volunteers` ORDER BY `id` DESC") });
      }
      if (method === "PUT" && segments[1] === "volunteers" && segments[2] && segments[3] === "status") {
        const b = await req.json();
        await dbExec("UPDATE `volunteers` SET `status`=?, `updated_at`=? WHERE `id`=?", [b.status, ts, Number(segments[2])]);
        return NextResponse.json({ message: "Volunteer updated." });
      }
      if (method === "GET" && route === "admin/enquiries") {
        return NextResponse.json({ data: await dbQuery("SELECT * FROM `contact_enquiries` ORDER BY `id` DESC") });
      }
      if (method === "PUT" && segments[1] === "enquiries" && segments[2]) {
        const b = await req.json();
        await dbExec(
          "UPDATE `contact_enquiries` SET `status`=?, `admin_notes`=COALESCE(?,`admin_notes`), `updated_at`=? WHERE `id`=?",
          [b.status, b.admin_notes || null, ts, Number(segments[2])]
        );
        return NextResponse.json({ message: "Enquiry updated." });
      }
      if (method === "GET" && route === "admin/subscribers") {
        return NextResponse.json({ data: await dbQuery("SELECT * FROM `newsletter_subscribers` ORDER BY `id` DESC") });
      }

      // Broadcast Email (placeholder notice unless SMTP microservice is connected)
      if (method === "POST" && route === "admin/notifications/send") {
        return NextResponse.json({
          message:
            "Email notifications require SMTP integration (connect the Laravel backend subdomain or a transactional email API key such as Resend/SendGrid in Hostinger Environment Variables).",
        });
      }

      // Users & Roles
      if (method === "GET" && route === "admin/users") {
        const rows = await dbQuery<RowDataPacket[]>(
          "SELECT `id`,`name`,`email`,`role`,`phone`,`is_active`,`created_at` FROM `users` ORDER BY `id` ASC"
        );
        return NextResponse.json({ data: rows.map((r) => normalizeBoolFields(r, ["is_active"])) });
      }
      if (method === "POST" && route === "admin/users") {
        const b = await req.json();
        if (!b.name?.trim() || !isEmail(b.email) || !b.password || String(b.password).length < 8) {
          return bad("Provide name, valid email, and password (minimum 8 characters).", 422);
        }
        const hashed = await hashPassword(String(b.password));
        const res = await dbExec(
          "INSERT INTO `users` (`name`,`email`,`password`,`role`,`phone`,`is_active`,`created_at`,`updated_at`) VALUES (?,?,?,?,?,1,?,?)",
          [b.name.trim(), b.email.trim(), hashed, b.role || "staff", b.phone || null, ts, ts]
        );
        return NextResponse.json(
          { data: { id: res.insertId, name: b.name.trim(), email: b.email.trim(), role: b.role || "staff", is_active: true } },
          { status: 201 }
        );
      }
      if (method === "PUT" && segments[1] === "users" && segments[2]) {
        const b = await req.json();
        const id = Number(segments[2]);
        if (b.role !== undefined) {
          await dbExec("UPDATE `users` SET `role`=?, `updated_at`=? WHERE `id`=?", [b.role, ts, id]);
        }
        if (b.is_active !== undefined) {
          await dbExec("UPDATE `users` SET `is_active`=?, `updated_at`=? WHERE `id`=?", [asBoolInt(b.is_active, 1), ts, id]);
        }
        return NextResponse.json({ message: "Account updated." });
      }
    }

    return bad(`Endpoint not found: ${method} /api/backend/${route}`, 404);
  } catch (err) {
    console.error("[MySQL API Error]", route, err);
    return bad(err instanceof Error ? err.message : "Database error occurred.", 500);
  }
}

export {
  handleRequest as GET,
  handleRequest as POST,
  handleRequest as PUT,
  handleRequest as DELETE,
};
