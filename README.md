# TECH DELICE

**Built on Trust. Driven by Performance.**

Full-stack marketing website + admin CMS for Tech Delice — a digital technology and marketing company.

- **Public site**: multi-page marketing site (services, pricing, offers, portfolio, case studies, blog, FAQs, legal pages) with enquiry, appointment and newsletter capture.
- **Admin panel**: `/admin` — dashboard, service/category management, pricing & packages, offers & discounts, leads mini-CRM, appointments, content, portfolio, case studies, testimonials, team, blogs, FAQs, SEO settings, media, users/roles, activity logs, website settings.
- **Stack**: Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · PostgreSQL · Prisma 7 · bcryptjs session auth.

## Requirements

- Node.js 20+
- PostgreSQL 14+ (or use the bundled local dev database — see below)

## Environment variables

Copy `.env.example` to `.env` and fill in values:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string, e.g. `postgresql://user:pass@localhost:5432/tech_delice` |
| `ADMIN_EMAIL` | Seeded super-admin login email |
| `ADMIN_PASSWORD` | Seeded super-admin password (**change after first login**) |
| `COMPANY_EMAIL` / `ADMIN_EMAIL` | Recipient for enquiry notification emails |
| `SMTP_HOST` `SMTP_PORT` `SMTP_USER` `SMTP_PASS` `SMTP_FROM` | Optional SMTP for email notifications (app logs instead of sending when unset) |
| `NEXT_PUBLIC_GA_ID` / `NEXT_PUBLIC_GTM_ID` | Optional analytics IDs |

## Local development

### Option A — embedded PostgreSQL (no install needed)

```bash
npm install
npm run db:local   # boots a user-space PostgreSQL 18 on localhost:5432
```

Leave it running in its own terminal, then in another terminal:

```bash
npm run db:migrate   # apply migrations (first run creates them)
npm run db:seed      # seed roles, admin user, settings, services, content
npm run dev          # http://localhost:3000
```

### Option B — your own PostgreSQL

Create the database, set `DATABASE_URL` in `.env`, then run `npm run db:migrate` and `npm run db:seed`.

## Admin access

After seeding, sign in at `/admin/login` with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env`.

Seeded roles: **Super Admin**, **Admin**, **Sales Executive**, **Content Manager** — module-level permissions are enforced server-side.

## Production build

```bash
npm run build
npm start
```

For deployment (Vercel, VPS, Docker, etc.):

1. Provision managed PostgreSQL and set `DATABASE_URL`.
2. Set `ADMIN_EMAIL` / `ADMIN_PASSWORD` (and SMTP vars if used) in the host's env settings.
3. Run `npm run db:deploy` once to apply migrations, then `npm run db:seed` if the DB is empty.
4. Deploy with `npm run build && npm start` (or the platform's Next.js build).

Public pages are statically prerendered with Cache Components; admin-driven content changes invalidate the `site-data` cache tag automatically, so pricing/offer/content updates appear on the public site without a redeploy.

## Useful scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / serve |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Typecheck |
| `npm run db:generate` | Regenerate Prisma client |
| `npm run db:migrate` | Create/apply migrations (dev) |
| `npm run db:deploy` | Apply migrations (production) |
| `npm run db:seed` | Seed database |
| `npm run db:local` | Start embedded local PostgreSQL |

## Notes

- Default currency is INR (₹). Offer scheduling uses server time; display timezone is Asia/Kolkata in admin labels.
- Do not commit `.env` — it contains credentials. `.env.example` documents the required keys.
- Legal page copy is seeded as editable drafts — replace with company-approved content before launch.
