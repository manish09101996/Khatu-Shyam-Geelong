# Khatu Shyam Geelong – Cultural and Educational Society

Premium, modern, spiritual, and fully responsive full-stack web platform for **Khatu Shyam Geelong – Cultural and Educational Society, Australia**.

## Architecture

- **`frontend/`** — Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS
- **`backend/`** — Laravel 11 REST API, Sanctum Authentication, Role-based Admin Access, Eloquent ORM, SMTP Mail, CSV Export, Stripe Checkout integration
- **Database** — MySQL-ready migrations & seeders (configured with SQLite out of the box for instant local testing; see `backend/.env.mysql.example` for MySQL / XAMPP / production)
- **Branding** — Uses the original unmodified Khatu Shyam Geelong logo (`frontend/public/images/khatu-shyam-logo.jpg`), Deep Maroon (`#800000`), Royal Gold (`#D4AF37`), Ivory White (`#FFF9F0`), Dark Brown (`#302020`)
- **Localisation** — Australian English + Hindi (`हिन्दी`) toggle, AUD currency, `Australia/Melbourne` timezone

## Honesty & Placeholder Policy

No fabricated testimonials, registration numbers, temple addresses, phone numbers, verified donation totals, or tax-deductible claims are included. All TBC items are clearly labelled and editable through the **Admin Dashboard**.

---

## Quick Start (Local Development)

### 1. Start the Laravel REST API (`backend/`)

```bash
cd backend
php artisan serve --port=8000
```

> **Note:** To switch to **MySQL** (e.g., via XAMPP):
> 1. Start Apache & MySQL in XAMPP Control Panel.
> 2. Create database `khatu_shyam_geelong` in phpMyAdmin or MySQL CLI.
> 3. Copy settings from `backend/.env.mysql.example` into `backend/.env` (keeping your `APP_KEY`).
> 4. Run:
>    ```bash
>    php artisan migrate:fresh --seed
>    ```

### 2. Start the Next.js Frontend (`frontend/`)

```bash
cd frontend
npm run dev
```

Open **http://localhost:3000** in your browser.  
The Next.js proxy forwards `/api/backend/*` to `http://127.0.0.1:8000/api/*` automatically.

---

## Admin Dashboard Access

Navigate to **`http://localhost:3000/admin`**.

Default development credentials seeded by `DatabaseSeeder.php` (override via `.env` before deploying to production):

- **Super Admin:** `admin@khatushyamgeelong.org.au` / `ShyamAdmin@2027`
- **Staff Coordinator:** `staff@khatushyamgeelong.org.au` / `ShyamStaff@2027`

### Admin Capabilities

- Dashboard overview & live database statistics
- Homepage hero banner & editable page section management (`Welcome`, `About Shri Khatu Shyam Ji`)
- Announcement bar management
- Temple opening hours, Morning/Evening Aarti, Special Darshan, Bhajan & Visitor Info CRUD
- Events & Festivals CRUD + View Event Registrations
- Cultural & Educational Programs management
- Photo & Video Gallery CRUD (image upload + YouTube embeds)
- Donations ledger & **one-click CSV export** (UTF-8 BOM Excel compatible)
- Membership applications, Volunteer/Seva/Sponsorship submissions, Contact Enquiries, Newsletter Subscribers
- Email broadcast tool (via SMTP)
- Organisation settings, Social links, Google Maps embed URL, YouTube Live Darshan URL, Tax-deductible flag
- SEO settings (Meta Title/Description, Google Analytics 4, Search Console verification)
- Role-based user management (`super_admin`, `admin`, `staff`, `editor`)

---

## Payment & Email Configuration (`backend/.env`)

- **Stripe Checkout:** Set `STRIPE_SECRET_KEY` and `FRONTEND_URL` for live AUD one-time and monthly recurring donations. When keys are unset, contributions are safely stored as pending pledges with unique receipt references (`KSG-YYYYMMDD-XXXXXX`).
- **PayPal:** Set `PAYPAL_CLIENT_ID`, `PAYPAL_SECRET`, and `PAYPAL_MODE`.
- **SMTP Email:** Configure `MAIL_MAILER=smtp`, `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_FROM_ADDRESS`, and `ADMIN_NOTIFY_EMAIL`.

---

## Public Pages

- `/` — Home (Hero, Countdown, Welcome, Shri Khatu Shyam Ji, Mission, Temple & Darshan, Events, Activities, Donations, Gallery, Membership/Volunteer, Contact)
- `/about` — About Us
- `/shri-khatu-shyam-ji` — Sacred significance & story of Barbarika
- `/temple-darshan` — Opening hours, Aarti, Darshan, Live Darshan (YouTube), Location
- `/events` — Events & Festivals (Cards & Calendar views, registration modal, poster download, share)
- `/activities` — Cultural & Educational Activities
- `/gallery` — Photo & Video Gallery (category filters, lightbox, YouTube modal)
- `/membership` — Membership registration
- `/volunteer` — Volunteer, Seva & Event Sponsorship forms
- `/donations` — AUD Donations (`$11`, `$21`, `$51`, `$101`, `$501`, Custom; One-time / Monthly)
- `/contact` — Contact info, map, WhatsApp, enquiry form
- `/privacy-policy`, `/terms`, `/donation-policy`
- `/sitemap.xml` & `/robots.txt`

---

Copyright © 2027 Khatu Shyam Geelong – Cultural and Educational Society. All Rights Reserved.
