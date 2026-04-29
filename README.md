# Moony — workforce + time-tracking SaaS (clone)

A modern reimplementation of [moony.si](https://moony.si) — a multi-tenant
admin panel for security-guard staffing companies covering employees,
worksites, shift planning, GPS-aware clock-in, monthly hour records, and
payroll handoff. Built from a live crawl of the original admin (logged in
as a real tenant) plus the user-supplied CSS and architecture blueprint.

## What's in this repo

```
README.md                         You are here
docs/
  crawl-report.md                 Findings from the live moony.si admin
  architecture.md                 Stack picks + module boundaries
  data-model.md                   Entity-by-entity schema
  design-tokens.md                Colors / type / shape pulled from real CSS
  api-mapping.md                  Legacy PHP endpoints → modern REST routes
prisma/
  schema.prisma                   Full Postgres schema (UUIDs, multi-tenant)
  seed.ts                         Demo tenant + admin user
src/
  app/
    layout.tsx                    HTML <html lang="sl">
    page.tsx                      "/" → "/admin"
    login/page.tsx                The Prijava form, pixel-matched to live
    api/auth/[...nextauth]/       Credentials provider + session
    (admin)/
      layout.tsx                  Sidebar shell, requires session
      page.tsx                    Dashboard with 3 stat cards + locations
      timetracker/page.tsx        Monthly time-tracker datatable
      schedule/planer/page.tsx    Shift planner (stub)
      archive/page.tsx, …         Stubs for the rest of the menu
      users/employees/page.tsx    Employees datatable + IZVOZ buttons
      codelists/locations/page.tsx Real codelist with drag handles
  components/
    sidebar.tsx                   Floating gradient sidebar
    logo.tsx                      MOONY mark (SVG)
    stat-card.tsx                 Dashboard stat tile
    data-table.tsx                Search + page-size + paginator
    breadcrumb.tsx                "DOMOV > …"
    page-stub.tsx                 Placeholder for not-yet-built pages
  lib/
    db.ts                         Prisma singleton
    auth.ts                       NextAuth config + access log
    utils.ts                      cn, date helpers, hh:mm formatter
  messages/sl.json                Slovenian copy for nav, dashboard, status
  styles/globals.css              Tokens — see docs/design-tokens.md
moony_arch/                       User-supplied: blueprint MD, AJAX inventory
moony_css_files/                  User-supplied: original CSS files
```

## Tech stack

| Concern | Pick |
|---|---|
| Runtime | Node.js 20 + TypeScript |
| Framework | Next.js 15 (App Router) |
| ORM | Prisma 5 |
| DB | PostgreSQL 16 |
| Auth | NextAuth (credentials) + bcrypt |
| UI | Tailwind CSS + Radix primitives |
| Tables | TanStack Table v8 (data-table.tsx is a thin wrapper) |
| Forms | react-hook-form + zod |
| Calendar | FullCalendar React (planner stub) |
| Mail | Resend |
| Locale | Slovenian default |

See `docs/architecture.md` for module boundaries and tenancy strategy.

## Getting started

```bash
# 1. Install
pnpm install     # or npm install / yarn

# 2. Configure
cp .env.example .env
# edit DATABASE_URL + NEXTAUTH_SECRET

# 3. Database
pnpm prisma migrate dev
pnpm prisma db seed

# 4. Run
pnpm dev
# → http://localhost:3000
# Demo login: admin@demo.moony / demo1234
```

## What was crawled

Logged in as `vlasta.merzel@gmail.com` to the live tenant (FIT VAROVANJE d.d.,
280 employees, 62 currently on shift). All sidebar pages were visited and
documented; the company was logged out at the end of the session. Full
findings: `docs/crawl-report.md`.

The original site uses a PHP MVC monolith (`/admin/{controller}/{action}`)
with jQuery 3.4 + Bootstrap 3.4 sprinkles, DataTables, FullCalendar Scheduler,
Select2, Dropzone, Toastr, Parsley, and Jodit. The user-supplied
`moony_arch/moony_rebuild_blueprint.md` reaches the same conclusion and
recommends the React/Next.js port we've implemented.

## What's done vs. stubbed

**Working pages:**
- `/login` — pixel-matched to the live `Prijava` form
- `/admin` — dashboard with 3 stat cards (live data) and locations table
- `/admin/timetracker` — monthly time-entry table with Year/Month picker
- `/admin/users/employees` — datatable + IZVOZ UR/PLANER/ARHIV/VASCO buttons
- `/admin/codelists/locations` — datatable with drag handles

**Stubbed (route renders, content is "v izdelavi"):**
- Planer, Arhiv, Poročila o delu, Evidenca, Email obvestila, Obvestila,
  Kvota ur, Objekti, Fond ur, Delovna mesta, Podpisniki, Kompetence, Oprema,
  Prazniki, Arhiv uporabnikov, Zgodovina prijav, Nastavitve,
  Employee detail (`/admin/users/view/[id]`)

The Prisma schema covers **all** of these — the stubs are UI work, not
modeling work. `docs/api-mapping.md` already maps every legacy AJAX endpoint
to the modern REST route it should land on.

## Domain glossary (sl → en)

| Slovenian | English |
|---|---|
| Nadzorna plošča | Dashboard |
| Zaposleni | Employees |
| Časovni sledilnik | Time tracker |
| Planer | Shift planner |
| Evidenca | Hour record |
| Arhiv | Archive |
| Kvota ur | Hour quota |
| Lokacija | Location |
| Fond ur | Monthly hour fund |
| Delovno mesto | Job role |
| Oprema | Equipment |
| Praznik | Public holiday |
| Odsotnost | Absence |
| Dopust | Vacation |
| Bolniška | Sick leave |
| NZP | Excused absence |
| Višja sila | Force majeure |
| Prihod / Odhod | Arrival / Departure |
| Prijava | Login |
| Geslo | Password |
| Šifranti | Codelists / lookups |
| Naročnik | Customer |
| Podpisnik | Signatory |
| Kompetenca | Competence / certification |

## Deploying to Vercel

The Vercel build is fully automated. Once you set the env vars below and
redeploy, the build will:

1. `prisma generate`
2. `prisma db push` — apply the schema to the connected Postgres
3. Run the idempotent seed (creates `admin@demo.moony` / `demo1234`)
4. `next build`

If `DATABASE_URL` is unset, steps 2–3 are skipped and only the static
landing page ships — no failed deploy.

### Required environment variables

| Variable | Where to get it |
|---|---|
| `DATABASE_URL` | Vercel → Storage → Postgres (auto-injected) — or Neon / Supabase |
| `NEXTAUTH_SECRET` | `openssl rand -base64 32` |
| `NEXTAUTH_URL` | Optional on Vercel — auto-detected |

After the first deploy with these set, log in at `/login` with
`admin@demo.moony` / `demo1234`.

## Roadmap

1. Wire up the Planer (FullCalendar React + `@dnd-kit/core` for drag-drop)
2. Build the employee detail form (1 large screen, lots of sections)
3. Implement the monthly archive cron + emailing
4. VASCO export (XML for Slovenian payroll)
5. Mobile companion app for clock-in (geofence + GPS)
