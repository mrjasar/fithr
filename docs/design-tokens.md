# Design tokens (extracted from `moony_css_files/admin.css` + `login.css`)

These are the actual values used by the live site. The Tailwind config and
global CSS in this repo target these exactly so the rebuild matches pixel-
for-pixel where it counts.

## Color

| Token | Hex | Use |
|---|---|---|
| `body-bg` | `#f0f1f6` | Page background |
| `text-default` | `#3d465a` | Body copy, page titles |
| `text-mute` | `#929eb8` | Breadcrumbs, secondary labels |
| `border-soft` | `#e9eaf3` | Inputs, selects, dividers |
| `border-table` | `#e6e6ed` | Table row separators |
| `card-soft` | `#fbfbfd` | Table headers, login title plate |
| `card-white` | `#ffffff` | Tables, modals, inputs |
| `sidebar-from` | `#1f1d2c` | Sidebar gradient start (top-right) |
| `sidebar-to` | `#383261` | Sidebar gradient end (bottom-left) |
| `sidebar-accent` | `#81b3ff` | Brand highlight ("y" in MOONY) |
| `primary-from` | `#00448d` | Primary button (top of gradient) |
| `primary-to` | `#00a2d7` | Primary button (bottom) |
| `primary-from-hover` | `#0456af` | Primary button hover |
| `primary-to-hover` | `#02b4ef` | Primary button hover |
| `error-soft` | `#f1847629` | `.missingData` validation flash |

## Typography

- Family: `'Muli', sans-serif` (`font-weight: 400` body, `600` for bold)
- Body: 14px
- Page title: 24px / 600
- Breadcrumb: 10px / 600 / `letter-spacing: 0.5px`
- Sidebar nav item: 13px / 600 / `letter-spacing: 0.5px`
- Table header: 12px
- Table cell: 14px / `padding: 15px 25px`

## Shape

- Page wrapper: `padding-left: 275px` (sidebar 230 + 16 margin + 30 right padding)
- Sidebar: `width: 230px`, gradient `linear-gradient(168deg, #1f1d2c 2%, #383261 97%)`,
  `border-radius: 12px`, `margin-top: 16px`, **floating** (not flush)
- Sidebar collapsed: 60px
- Card: `border-radius: 3px`, `box-shadow: 0 1px 15px 1px rgba(52, 40, 104, 0.01)`
- Table header card: `border-radius: 11px`, `background: #fbfbfd`, `padding: 27px`
- Pill button: `width: 192px`, `height: 42px`, `border-radius: 25px`,
  `box-shadow: 0 1px 16px 0 rgba(197, 197, 197, 0.5)`
- Pill secondary: white bg, `color: #00448d`, same shape
- Round + button (table header): 41×41, bg `#3D465A`, white icon
- Round edit icon: 28×28, bg `#f0f1f6`
- Inputs: `height: 38px`, `border-radius: 2px`, `border: 1px solid #e9eaf3`

## Special

- Body class `.archive` swaps the page bg to `#796bd763` (semi-transparent purple)
  for archived states — keep this as a Tailwind variant.
- All Select2 dropdowns are forced to `z-index: 10000`. Modals use the same.
- Status badges use a subtle 0.16 alpha pink/green; the original screenshot
  matches `#D7F1E7` / `#0E7C66` (present) and `#F8D7DF` / `#B83458` (absent).

## Recommended Next.js translation

In `tailwind.config.ts` we expose these as `colors.sidebar.from`, `colors.primary.from`,
etc., and the CSS classes `.btn-pill-primary`, `.tableHeader`, `.pageTitle` map 1:1
to the originals so we can paste-port any custom screen verbatim if needed.
