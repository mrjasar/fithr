# Moony clone — architecture

A modern reimagining of the moony.si admin, keeping the same domain model and
URL conventions but built on a current stack.

## Stack choice

| Concern | Pick | Why |
|---|---|---|
| Runtime | Node.js 20 + TypeScript | Single language across server + client |
| Framework | Next.js 15 (App Router) | Server-rendered, file-system routing — closest "feel" to the original PHP MVC |
| ORM | Prisma 5 | Typed, migration-first |
| DB | PostgreSQL 16 | UUIDs, time-zones, JSONB for audit log |
| Auth | NextAuth (credentials provider) + bcrypt | Email/password like the original |
| UI primitives | Tailwind CSS + shadcn/ui (Radix) | Build the dark-sidebar look without Bootstrap legacy |
| Tables | TanStack Table v8 | DataTables replacement, headless |
| Forms | react-hook-form + zod | Replaces Parsley |
| Calendar | FullCalendar (kept) | Same library the original uses for the planner |
| Files | UploadThing or S3-compatible | Logos, archive PDFs |
| Mail | Resend / nodemailer | Access invites, monthly archive emails |
| i18n | next-intl | sl-SI default, en-US fallback |
| Background jobs | node-cron + a `jobs/` worker | Monthly rollovers, report generation |

## Tenancy

- Every row that isn't a code list scoped globally has a `companyId UUID NOT NULL`.
- Middleware loads `session.user` → `session.companyId`. Every Prisma query
  goes through a `db(company)` helper that injects the filter.
- Cross-tenant access is impossible from the app layer; admin-of-admins is a
  separate `superadmin` flag with its own routes.

## URL convention

Mirror the original to make port-over of bookmarks/scripts easy:

```
/login
/admin                       → dashboard
/admin/timetracker
/admin/schedule/planer
/admin/archive
/admin/workreports
/admin/hours                 (Evidenca)
/admin/users/employees
/admin/users/view/[id]
/admin/notifications
/admin/tips
/admin/quota
/admin/codelists/locations
/admin/codelists/facility
/admin/codelists/fonds
/admin/codelists/employee-roles
/admin/codelists/signature-roles
/admin/codelists/knowledges
/admin/codelists/equipments
/admin/codelists/holidays
/admin/codelists/archives
/admin/access-log
/admin/companies/view/[id]   (Settings)
```

## Module boundaries

```
src/
  app/
    (public)/login
    (admin)/                  ← layout with sidebar, requires session
      dashboard
      timetracker
      schedule/planer
      ...
    api/
      auth/[...nextauth]
      employees/[...]
      timetracker/[...]
      ...
  components/
    sidebar/
    data-table/
    forms/
    planer/
  lib/
    db.ts             ← Prisma client
    auth.ts           ← NextAuth config + helpers
    tenancy.ts        ← getCompanyId, withCompany()
    i18n.ts
  messages/
    sl.json
    en.json
  jobs/
    monthly-archive.ts
    quota-rollover.ts
prisma/
  schema.prisma
  seed.ts
```

## Roles

- `SUPERADMIN` — Moony staff, manages tenants
- `COMPANY_ADMIN` — "Administrator podjetja" — full admin within a company
- `MANAGER` — supervisor (planner edits, can sign timecards)
- `EMPLOYEE` — clock-in via mobile app, sees own profile only

## Mobile companion

Out of scope for the initial scaffold but the schema makes room for it:
the `Location` table has lat/lng, the `Employee` table has `gpsRequired`, and
the `TimeEntry` table will carry `clockInLat/Lng` and `clockInDistanceM`.

## Slovenian localization

All UI strings live in `src/messages/sl.json`. The login form, sidebar, and
status badges are the highest-traffic strings — the seed file ships realistic
Slovenian copy so the first boot looks right.
