import crypto from "crypto";
import bcrypt from "bcryptjs";
import mysql, { type Pool, type RowDataPacket } from "mysql2/promise";

let cachedPool: Pool | null = null;

export function hasMySqlConfig(): boolean {
  return Boolean(process.env.DATABASE_URL || process.env.DB_HOST);
}

export function getPool(): Pool {
  if (cachedPool) return cachedPool;
  if (process.env.DATABASE_URL) {
    cachedPool = mysql.createPool({
      uri: process.env.DATABASE_URL,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      charset: "utf8mb4",
      dateStrings: ["DATE"],
    });
  } else {
    cachedPool = mysql.createPool({
      host: process.env.DB_HOST || "127.0.0.1",
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USERNAME || "root",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_DATABASE || "khatu_shyam_geelong",
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      charset: "utf8mb4",
      dateStrings: ["DATE"],
    });
  }
  return cachedPool;
}

export async function dbQuery<T extends RowDataPacket[]>(
  sql: string,
  params: Parameters<Pool["execute"]>[1] = []
): Promise<T> {
  const pool = getPool();
  const [rows] = await pool.execute<T>(sql, params);
  return rows;
}

export async function dbExec(
  sql: string,
  params: Parameters<Pool["execute"]>[1] = []
) {
  const pool = getPool();
  const [result] = await pool.execute(sql, params);
  return result as mysql.ResultSetHeader;
}

// Convert PHP bcrypt $2y$ hashes so bcryptjs verifies them natively
export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  if (!plain || !hash) return false;
  const normalized = hash.startsWith("$2y$") ? "$2b$" + hash.slice(4) : hash;
  return bcrypt.compare(plain, normalized);
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 12);
}

// Stateless HMAC-SHA256 admin session token (no DB table contention needed)
function getTokenSecret(): string {
  const raw =
    process.env.AUTH_SECRET ||
    process.env.DATABASE_URL ||
    "ksg-local-fallback-secret-change-in-production";
  return crypto.createHash("sha256").update(`ksg-token:${raw}`).digest("hex");
}

export interface TokenPayload {
  id: number;
  name: string;
  email: string;
  role: string;
  exp: number;
}

export function signAuthToken(user: { id: number; name: string; email: string; role: string }): string {
  const payload: TokenPayload = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  };
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getTokenSecret())
    .update(data)
    .digest("base64url");
  return `${data}.${sig}`;
}

export function verifyAuthHeader(authHeader: string | null): TokenPayload | null {
  if (!authHeader || !authHeader.startsWith("Bearer ")) return null;
  const token = authHeader.slice(7).trim();
  const [data, sig] = token.split(".");
  if (!data || !sig) return null;
  const expected = crypto
    .createHmac("sha256", getTokenSecret())
    .update(data)
    .digest("base64url");
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf8")) as TokenPayload;
    if (!parsed.exp || parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getSiteSettingsMap(): Promise<Record<string, string | boolean>> {
  const rows = await dbQuery<RowDataPacket[]>("SELECT `key`, `value` FROM `site_settings`");
  const map: Record<string, string | boolean> = {};
  for (const r of rows) {
    if (r.value === "true") map[r.key] = true;
    else if (r.value === "false") map[r.key] = false;
    else map[r.key] = r.value ?? "";
  }
  return map;
}

function castBool(v: unknown): boolean {
  return v === true || v === 1 || v === "1" || v === "true";
}

export async function getBootstrapFromMySQL() {
  const [settings, banners, announcements, timings, events, programs, gallery, pageBlocks] =
    await Promise.all([
      getSiteSettingsMap(),
      dbQuery<RowDataPacket[]>(
        "SELECT * FROM `home_banners` WHERE `is_active` = 1 ORDER BY `sort_order` ASC LIMIT 1"
      ),
      dbQuery<RowDataPacket[]>(
        "SELECT * FROM `announcements` WHERE `is_active` = 1 ORDER BY `id` DESC"
      ),
      dbQuery<RowDataPacket[]>(
        "SELECT * FROM `temple_timings` WHERE `is_active` = 1 ORDER BY `sort_order` ASC"
      ),
      dbQuery<RowDataPacket[]>(
        `SELECT e.*, COUNT(er.id) AS registrations_count
         FROM \`events\` e
         LEFT JOIN \`event_registrations\` er ON er.event_id = e.id
         WHERE e.is_published = 1
         GROUP BY e.id
         ORDER BY e.event_date ASC`
      ),
      dbQuery<RowDataPacket[]>(
        "SELECT * FROM `programs` WHERE `is_active` = 1 ORDER BY `sort_order` ASC"
      ),
      dbQuery<RowDataPacket[]>(
        "SELECT * FROM `gallery_items` WHERE `is_active` = 1 ORDER BY `sort_order` ASC"
      ),
      dbQuery<RowDataPacket[]>("SELECT * FROM `page_blocks` ORDER BY `id` ASC"),
    ]);

  return {
    settings,
    banner: banners[0]
      ? { ...banners[0], is_active: castBool(banners[0].is_active) }
      : null,
    announcements: announcements.map((a) => ({ ...a, is_active: castBool(a.is_active) })),
    timings: timings.map((t) => ({
      ...t,
      is_placeholder: castBool(t.is_placeholder),
      is_active: castBool(t.is_active),
    })),
    events: events.map((e) => ({
      ...e,
      is_location_tbc: castBool(e.is_location_tbc),
      registration_open: castBool(e.registration_open),
      is_featured: castBool(e.is_featured),
      is_published: castBool(e.is_published),
      registrations_count: Number(e.registrations_count || 0),
    })),
    programs: programs.map((p) => ({ ...p, is_active: castBool(p.is_active) })),
    gallery: gallery.map((g) => ({
      ...g,
      is_featured: castBool(g.is_featured),
      is_active: castBool(g.is_active),
    })),
    page_blocks: pageBlocks,
  };
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function csvEscape(value: unknown): string {
  const str = String(value ?? "");
  if (/[",\r\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
  return str;
}

export function nowSql(): string {
  return new Date().toISOString().slice(0, 19).replace("T", " ");
}
