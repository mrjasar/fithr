# moony.si admin — crawl report (2026-04-29)

Logged in as `vlasta.merzel@gmail.com` (Administrator podjetja, FIT VAROVANJE d.d.).
Crawled with the Claude-in-Chrome MCP and logged out at the end of the session.

## What the product is

A multi-tenant SaaS for security-guard staffing companies in Slovenia. Each
tenant ("podjetje") manages employees ("zaposleni"), worksites ("lokacije"),
shift schedules ("planer"), real-time clock-ins ("časovni sledilnik"), and
month-end hour reports ("evidenca", "arhiv"). The administrator account here
owns "FIT VAROVANJE d.d." with 280 employees and 62 currently on shift.

## URL convention

```
/admin/{controller}/{action}[/{id}]
```

Classic PHP MVC routing — typical of Zend / CodeIgniter / custom ZF1.
UUID v4 used for all primary keys (e.g. company id `46bd4e7e-b579-4eaa-87f8-5b30e209bde4`).

## Frontend tech stack (observed via DOM)

| Layer | Library | Version |
|---|---|---|
| DOM | jQuery | 3.4.0 |
| UI | Bootstrap | 3.4.0 |
| Icons | Font Awesome | 5.9.0 |
| Icons | Line Awesome | 1.3.0 |
| Tables | DataTables + Responsive ext. | 1.10.9 |
| Selects | Select2 | latest |
| Calendars | FullCalendar + Scheduler | 3.9.0 / 1.9.3 (with `sl` locale) |
| Date range | daterangepicker + moment.js | — / 2.21.0 |
| Time picker | jquery-timepicker | 1.3.5 |
| Forms | Parsley (validation) | — |
| Rich text | Jodit | 3.2.46 |
| Uploads | Dropzone | — |
| Drag/drop | Dragula (kanban) | — |
| Tooltips | qtip2 | 3.0.3 |
| Toasts | Toastr | — |
| Custom | `/library/js/admin.js`, `/library/css/admin.css` | — |

Server returns full HTML; the SPA-feel is jQuery sprinkled on top.

## Sidebar inventory (Slovenian → English)

| Slovenian | URL | English | Type |
|---|---|---|---|
| Nadzorna plošča | `/admin/index/index` | Dashboard | top-level |
| Časovni sledilnik | `/admin/timetracker/index` | Time tracker (live + monthly) | top-level |
| Planer | `/admin/schedule/planer` | Shift planner | top-level |
| Arhiv | `/admin/archive/index` | Monthly hour-record archive | top-level |
| Poročila o delu | `/admin/workreports/index` | Work reports | top-level |
| Evidenca | `/admin/hours/index` | Hours record per employee/month | top-level |
| Zaposleni | `/admin/users/employees` | Employees | top-level |
| Email obvestila | `/admin/notifications/index` | Email notifications | top-level |
| Obvestila | `/tips` | In-app announcements | top-level |
| Kvota ur | `/admin/quota/index` | Hour quota per employee | top-level |
| **Šifranti** (group) | — | Code lists / lookups | section |
| Lokacije | `/admin/codelists/locations` | Worksite locations (with lat/lng) | sub |
| Objekti | `/admin/codelists/facility` | Facilities | sub |
| Fond ur | `/admin/codelists/fonds` | Monthly hour fund | sub |
| Delovna mesta | `/admin/codelists/employee-roles` | Job titles | sub |
| Podpisniki | `/admin/codelists/signature-roles` | Signatory roles | sub |
| Kompetence | `/admin/codelists/knowledges` | Competencies / certs | sub |
| Oprema | `/admin/codelists/equipments` | Equipment (Orožje, Plinski razpršilec, …) | sub |
| Prazniki | `/admin/codelists/holidays` | Public holidays | sub |
| Arhiv uporabnikov | `/admin/codelists/archives` | Archived employees | sub |
| Zgodovina prijav | `/admin/index/access-log` | Login history (IP + time) | system |
| Nastavitve | `/admin/companies/view/{uuid}` | Company settings | system |
| Logout | `/admin/index/logout` | — | top-bar icon |

## Page-by-page notes

### Dashboard (`/admin/index/index`)
- Greeting "Zdravo, {Name}!"
- Three stat cards: **Zadnja prijava** (last login), **Št. vseh zaposlenih** (total employees: 280), **Št. zaposlenih na delu** (currently on shift: 62)
- "Pregled po lokacijah" table (search + page-size 50): Lokacija, Zaposlen, Status (Odsoten / Prisoten badge), Prihod, Odmor, Odhod

### Časovni sledilnik (`/admin/timetracker/index`)
- Header "Časovni sledilnik {MM/YYYY}" + Year/Month dropdowns + IZBERI button
- Datatable columns: Datum, Zaposlen, Lokacija, Prihod, Odmor, Odhod, **Ročno zaključi** (manual close icon), **Podpis** (signature status), Status badge
- Live row data; "Prisoten" status when employee is currently checked in

### Planer (`/admin/schedule/planer`) — shift planner
- Top action buttons: IZBRIŠI, PRENOS, ARHIVIRAJ, ZAKLJUČI
- Location selector + month nav arrows
- Grid: rows = employees with monthly hour totals; columns = days; each cell holds shift block(s) with start/end and duration
- Special cell labels: **Višja sila** (force majeure), **NZP** (excused absence)
- Color-coded weekends, holidays, special states

### Arhiv (`/admin/archive/index`)
- Per-month rows (Mesec, Leto) with **Pošlji evidenco** (envelope icon → email),
  **Poslano** (sent check/X), and delete

### Poročila o delu (`/admin/workreports/index`)
- Mesec, Leto, Prenos (download icon), delete

### Evidenca (`/admin/hours/index`)
- Per-employee monthly hours
- Columns: Ime in priimek, Kadrovska številka, Delovno mesto, Št.ur v mesecu

### Zaposleni (`/admin/users/employees`)
- Top right exports: **IZVOZ UR**, **IZVOZ PLANER**, **IZVOZ ARHIV**, **IZVOZ VASCO**
  (VASCO is a Slovenian payroll/accounting program — payroll handoff)
- + **Nov zaposlen** to add
- Columns: Ime in priimek, Delovno mesto, Email, Poslovna enota, Primarna lokacija, Sekundarna lokacija, delete
- Row click → `/admin/users/view/{uuid}` employee detail

### Employee detail (`/admin/users/view/{uuid}`)
Left column **Osnovni podatki** (basic):
Ime, Priimek, E-pošta*, Telefon, Delovno mesto (select), Kadrovska številka,
Primarna lokacija, Sekundarna lokacija, Št. ur dnevno (select),
Mesečna obveza % fond-a ur, Mesečna obveza fiksno št.ur,
Obvezno sledenje GPS (DA/NE), Poslovna enota.

**Ostali podatki**:
Kompetence (multiselect), Oprema (multiselect), Št. vzdrževanih družinskih
članov, Št. dni stari dopust, Št. dni tekoči dopust, Št. nadur (signed),
Invalidnost (DA/NE), Starejši delavec (DA/NE), Status (Dela…), Status uporabnika,
Dodatne lokacije *za urnik.

**Prijavni podatki**: Uporabniška vloga (Administrator podjetja / Zaposleni / …),
Status dostopa, **POŠLJI DOSTOP** (auto-generates password and emails it).

**Zamenjava gesla** input.

**Dnevnik urejanja** (audit log):
"22.04.26 11:52 Uporabnik/ca Manca Bevc je posodobil/a polja (Telefon, Starejši delavec)"

Right side ledgers (per month):
- **Odsotnosti** (bolniška/dopust): Naziv, Začetek, Konec, Št.ur, delete
- **Evidenca stari dopust**: Mesec/Leto, Začetek, Promet, Konec
- **Evidenca dopust**: same shape
- **Evidenca nadure**: same shape (signed)
- **Izplačila nadur**: Mesec, Št.ur, DODAJ IZPLAČILO
- **Izplačila dopusta**: Mesec, Št.dni, DODAJ IZPLAČILO

### Email obvestila / Obvestila
- `/admin/notifications/index`: Zadeva, Vsebina, Prejemniki, Poslano (template-style email blasts)
- `/tips`: Naslov, Datum objave, Tip objave (in-app announcement banner)

### Kvota ur (`/admin/quota/index`)
- For current month: Priimek in ime, Št.ur/Fond ur (e.g. 119:57 / 176:00), Manjko ur (deficit)

### Codelists
- **Lokacije** — Ime, Naslov, Poslovna enota, Naročnik (Customer), Longitude, Latitude
  (drag handle to reorder). Geofencing implied.
- **Objekti** — single-column lookup (Objekt)
- **Fond ur** — Leto, Mesec, Št.ur v mesecu (e.g. 168, 176, 184)
- **Delovna mesta** — single-column (VARNOSTNIK)
- **Podpisniki / Vloga podpisnika** — single-column (Vloga)
- **Kompetence** — Naziv, Opomba
- **Oprema** — Naziv, Opomba (Orožje, Plinski razpršilec, Sredstva za vezanje in vklepanje, Delovna obleka)
- **Prazniki** — Datum, Naziv (Slovenian holidays preloaded)
- **Arhiv uporabnikov** — Mesec, Leto

### Settings (`/admin/companies/view/{uuid}`)
Ime, Naslov, Poštna številka, Pošta, Začetek nočnega dela (default 22:00),
Konec nočnega dela (default 06:00), Logotip (Dropzone upload).

### Login history (`/admin/index/access-log`)
Uporabnik, Email, IP, Čas.

## Visual design tokens

- Sidebar: dark navy (~`#1F2230`) with white text; rounded MOONY logo at top
- Active nav item: lighter inset block with subtle accent
- Dashboard cards: dark navy background, white text, large numbers
- Primary buttons: blue→navy gradient pill (`PRIJAVA`, `SHRANI`, `IZBERI`)
- Secondary buttons: white pill with navy text
- Status badges: pink "Odsoten", green "Prisoten"
- Tables: light grey alternating rows, subtle hover, drag handles where reorderable
- Toggles: pill DA / NE with active blue background
- Logo: two overlapping circles (grey + purple gradient) with "MOONY" wordmark
- Language: Slovenian (sl-SI). Currency/numbers Slovenian style.

## Inferred backend/architecture

- PHP MVC monolith, server-rendered HTML
- PostgreSQL or MySQL with UUID primary keys
- Multi-tenant by `company_id` UUID
- Email service for: access invitations, monthly archive emails, notifications
- File storage for company logos and (likely) signed monthly archive PDFs
- Cron-like job for monthly rollover (archive → arhiv tab) and report generation
- Likely a paired mobile app for employees (clock-in with GPS — the "Obvezno sledenje GPS" toggle and the lat/lng on every location implies geofenced check-in)

## Out of scope but visible
- VASCO export — payroll integration with the Slovenian VASCO accounting suite
- Audit log per record (Dnevnik urejanja)
- Per-employee role: "Administrator podjetja" vs ordinary user (likely also a "Vodja" / supervisor tier)
