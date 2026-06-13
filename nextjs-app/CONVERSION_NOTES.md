# Doccure HTML → Next.js conversion notes

This file documents the conventions used to convert the static "Doccure" HTML
template (repo root, `*.html` + `assets/`) into this Next.js (App Router,
TypeScript) project. It exists so every page is converted the same way,
whether done by hand or by an agent.

## 1. Status

| Source page | Route | Group | Status |
|---|---|---|---|
| `index.html` | `/` | `(site)` | ✅ done (reference implementation) |
| `about-us.html` | `/about-us` | `(site)` | ✅ done |
| `contact-us.html` | `/contact-us` | `(site)` | ✅ done |
| `pricing.html` | `/pricing` | `(site)` | ✅ done |
| `faq.html` | `/faq` | `(site)` | ✅ done |
| `search.html` | `/search` | `(site)` | ✅ done |
| `doctor-profile.html` | `/doctor-profile` | `(site)` | ✅ done |
| `login.html` | `/login` | `(site)` | ✅ done |
| `privacy-policy.html` | `/privacy-policy` | `(site)` | ✅ done |
| `terms-condition.html` | `/terms-condition` | `(site)` | ✅ done |
| `booking.html` | `/booking` | `(auth)` | ✅ done (custom per-page header) |
| `signup.html` | `/signup` | `(auth)` | ✅ done |
| `doctor-dashboard.html` | `/doctor-dashboard` | `(site)` | ✅ done (reference for §10, uses `DoctorSidebar`) |
| `appointments.html` | `/appointments` | `(site)` | ✅ done (§10) |
| `available-timings.html` | `/available-timings` | `(site)` | ✅ done (§10) |
| `my-patients.html` | `/my-patients` | `(site)` | ✅ done (§10) |
| `invoices.html` | `/invoices` | `(site)` | ✅ done (§10) |
| `doctor-profile-settings.html` | `/doctor-profile-settings` | `(site)` | ✅ done (§10) |
| `chat-doctor.html` | `/chat-doctor` | `(site)` | ✅ done (§10, no sidebar) |
| `admin/index.html` | `/admin` | `admin` | ✅ done (reference for §11, uses `AdminHeader`/`AdminSidebar`) |
| `admin/appointment-list.html` | `/admin/appointment-list` | `admin` | ✅ done (§11) |
| `admin/doctor-list.html` | `/admin/doctor-list` | `admin` | ✅ done (§11) |
| `admin/patient-list.html` | `/admin/patient-list` | `admin` | ✅ done (§11) |
| `admin/profile.html` | `/admin/profile` | `admin` | ✅ done (§11) |
| `admin/settings.html` | `/admin/settings` | `admin` | ✅ done (§11) |
| `admin/specialities.html` | `/admin/specialities` | `admin` | ✅ done (§11) |
| `admin/reviews.html` | `/admin/reviews` | `admin` | ✅ done (§11) |
| `admin/transactions-list.html` | `/admin/transactions-list` | `admin` | ✅ done (§11) |
| `admin/invoice.html` | `/admin/invoice` | `admin` | ✅ done (§11) |
| `admin/invoice-report.html` | `/admin/invoice-report` | `admin` | ✅ done (§11) |
| `admin/calendar.html` | `/admin/calendar` | `admin` | ✅ done (§11) |
| `admin/components.html` | `/admin/components` | `admin` | ✅ done (§11) |
| `admin/blank-page.html` | `/admin/blank-page` | `admin` | ✅ done (§11) |

All 12 Phase-1 routes verified: `npm run dev`, every route returns 200,
`tsc --noEmit` is clean, and all `/assets/...` references resolve to real
files. Note: a few pages had static `checked` attributes on inputs (carried
over from the static template) — these were changed to `defaultChecked` to
avoid React's controlled-input warning, since there's no `onChange`/`readOnly`
handler.

## 2. Architecture already in place

- **Multiple root layouts**: there is no top-level `app/layout.tsx`. Per the
  Next.js docs (`node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/layout.md`,
  "Any layout without a `layout.js` above it is a root layout"), each route
  group's `layout.tsx` is its **own** root layout — full `<html>/<head>/<body>`.
  This lets `(site)`/`(auth)` (public-site asset bundle, `/assets/...`) and the
  future `/admin` panel (its own `admin/assets` bundle) coexist without their
  colliding `style.css`/`custom.css` classes (`.header`, `.sidebar`, `.content`,
  etc.) ever landing in the same `<head>`. Navigating between root-layout
  groups is a full page load — acceptable since `/admin` is opened in a new tab
  anyway.
- `app/(site)/layout.tsx` — root layout for the public site. `<head>` loads
  `bootstrap.min.css`, `fontawesome` (+ `all.min.css`), `iconsax.css`,
  `feather.css`, `style.css`, plus the extra `<link>`s shared by most public
  pages (`animate.css`, `slick`, `wow`, `select2`, `fancybox`). `<body>` renders
  `theme-script.js`/`jquery`/`bootstrap.bundle` (`beforeInteractive`),
  `<Header/>{children}<Footer/>` + cursor divs + the "ScrollToTop" progress SVG,
  then the shared plugin scripts (`feather.min.js`, `backToTop.js`, `select2`,
  `slick`, `fancybox`, `counter.js`, `wow`) and finally `script.js`
  (`afterInteractive`, `async={false}`, rendered **last** so it runs after every
  plugin script). `<html suppressHydrationWarning>` because `theme-script.js`
  mutates `documentElement.className` before hydration.
- `app/(auth)/layout.tsx` — its own root layout for pages that **don't** use
  the standard header/footer (same global `<head>` assets as `(site)`, but
  `<body>` is just `<div className="main-wrapper">{children}` + cursor divs +
  `script.js`). Used by `booking.html` and `signup.html` (see §6).
- `components/site/Header.tsx` — the full mega-menu header (topbar + nav)
  **plus** the `#support_item` offcanvas, extracted from `index.html`.
- `components/site/Footer.tsx` — the standard footer. Takes an optional
  `variant` prop for the `footer-info` modifier class (only `index.html`'s
  footer has it; not currently passed from the layout — see §5).
- `components/site/DoctorSidebar.tsx` — the doctor-dashboard profile sidebar
  (`profile-sidebar doctor-sidebar profile-sidebar-new`), extracted from
  `doctor-dashboard.html`. **Client component** using `usePathname()` to add
  the `active` class to the nav item matching the current route — shared by
  all 6 `/doctor-*`-style dashboard pages in §10, each with a different active
  link. Several of its links (`/doctor-request`, `/doctor-specialities`,
  `/accounts`, `/doctor-payment`, `/doctor-blog`, `/social-media`,
  `/doctor-change-password`) point at pages not yet converted and will 404 —
  same documented situation as Phase 1's `/doctor-signup` link.
- `app/(site)/page.tsx` — the converted home page (`index.html` body, between
  `</header>` and `<footer>`).
- `scripts/html-to-jsx.mjs` — mechanical converter, see §3.

## 3. Mechanical conversion rules (`scripts/html-to-jsx.mjs`)

Run on a **fragment** of the original page (not the full `<html>` doc):

```
node scripts/html-to-jsx.mjs /tmp/fragment.html > /tmp/fragment.jsx
```

It applies:

1. `<!-- comment -->` → `{/* comment */}`
2. `class=` → `className=`
3. Attribute renames: `for`→`htmlFor`, `tabindex`→`tabIndex`, `readonly`→`readOnly`,
   `maxlength`→`maxLength`, `minlength`→`minLength`, `crossorigin`→`crossOrigin`,
   `novalidate`→`noValidate`, `contenteditable`→`contentEditable`,
   `frameborder`→`frameBorder`, `allowfullscreen`→`allowFullScreen`,
   `cellpadding`→`cellPadding`, `cellspacing`→`cellSpacing`, `colspan`→`colSpan`,
   `rowspan`→`rowSpan`, `usemap`→`useMap`, `datetime`→`dateTime`,
   `autocomplete`→`autoComplete`, `autofocus`→`autoFocus`, `accesskey`→`accessKey`,
   `srcset`→`srcSet`, `xlink:href`→`xlinkHref`, `accept-charset`→`acceptCharset`
4. `src="assets/..."` / `srcSet="assets/..."` / `href="assets/..."` →
   `"/assets/..."`
5. Internal page links: `href="X.html"` / `href="X.html#hash"` (also
   `<form action="X.html">`) → `href="/X"` (drops `index` segments, e.g.
   `index-2.html` → `/index-2`, `index.html` → `/`). `href="#"` and
   `href="javascript:void(0)"` are left as-is.
6. `tabIndex="-1"` → `tabIndex={-1}` (must be a number, not a string, in JSX)
7. Self-closes void elements (`img`, `input`, `br`, `hr`, `source`, `meta`,
   `area`, `col`, `embed`, `wbr`, `param`, `track`)

**After running the script, by hand:**

- Wrap the output in a default-exported component and a single root element
  (Fragment `<>...</>` if there are multiple top-level siblings).
- Double-check there are no stray `.html`, `class=`, `style="`, ` for=`,
  `tabindex`, `srcset`, or unescaped `{`/`}` left (grep for these — anything
  remaining is a conversion bug, not an intentional JSX expression).
- If a fragment has an inline `style="..."` attribute, convert it to a JS
  object: `style={{ camelCaseProp: "value" }}`. (None of the remaining 11
  pages have this — only `index.html`'s ScrollToTop SVG did, already handled
  in `(site)/layout.tsx`.)

## 4. Per-page recipe for `(site)` pages

For `about-us.html`, `contact-us.html`, `pricing.html`, `faq.html`,
`search.html`, `doctor-profile.html`, `login.html`, `privacy-policy.html`,
`terms-condition.html`:

1. The header and footer are **already** covered by `Header`/`Footer` via
   `app/(site)/layout.tsx` — don't copy them.
2. Extract the page body: everything **between** `</header>` and `<footer`
   (exclusive on both ends). Line ranges in the source files:

   | Source | Extract lines |
   |---|---|
   | `about-us.html` | 480–1060 |
   | `contact-us.html` | 483–608 |
   | `pricing.html` | 480–643 |
   | `faq.html` | 482–708 |
   | `search.html` | 567–1236 |
   | `doctor-profile.html` | 567–1193 |
   | `login.html` | 480–562 |
   | `privacy-policy.html` | 480–555 |
   | `terms-condition.html` | 480–555 |

3. Run through `html-to-jsx.mjs`, wrap in
   `app/(site)/<route>/page.tsx`:
   ```tsx
   export default function PageName() {
     return (
       <>
         {/* converted content */}
       </>
     );
   }
   ```
4. Add any page-specific `<link>`/`<Script>` tags (see §5) directly in that
   page's component — Next.js hoists/dedupes `<link>` tags to `<head>`
   automatically, and `Script` with `strategy="afterInteractive"` +
   `async={false}` preserves load order.

## 5. Page-specific CSS/JS beyond the shared set

The root layout + `(site)/layout.tsx` already load: bootstrap, fontawesome
(x2), iconsax, feather, style, animate, slick (css+js), slick-theme,
wow (css+js), select2 (css+js), fancybox (css+js), counter.js, backToTop.js,
feather.min.js, script.js. The following pages need **extra** assets, added
as `<link>`/`<Script>` in that page's `page.tsx`:

| Page | Extra `<link>` | Extra `<Script>` (declare in this order) |
|---|---|---|
| `about-us.html` | – | – (ignore the page's `assets/js/slick.js` — it's a duplicate of `plugins/slick/slick.min.js`, already loaded) |
| `contact-us.html` | `/assets/plugins/daterangepicker/daterangepicker.css` | `/assets/js/moment.min.js`, then `/assets/plugins/daterangepicker/daterangepicker.js` |
| `pricing.html` | – | – |
| `faq.html` | `/assets/plugins/daterangepicker/daterangepicker.css` | `/assets/js/moment.min.js`, then `/assets/plugins/daterangepicker/daterangepicker.js` |
| `search.html` | `/assets/css/bootstrap-datetimepicker.min.css` | `/assets/js/moment.min.js`, then `/assets/js/bootstrap-datetimepicker.min.js` |
| `doctor-profile.html` | `/assets/css/owl.carousel.min.css` | `/assets/js/owl.carousel.min.js` |
| `login.html` | – | – |
| `privacy-policy.html` | – | – |
| `terms-condition.html` | – | – |
| `booking.html` | `/assets/css/bootstrap-datetimepicker.min.css` | `/assets/js/moment.min.js`, then `/assets/js/bootstrap-datetimepicker.min.js` |
| `signup.html` | – | – |

Example for a page needing extras:

```tsx
import Script from "next/script";

export default function Search() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/bootstrap-datetimepicker.min.css" />

      {/* ...converted content... */}

      <Script src="/assets/js/moment.min.js" strategy="afterInteractive" async={false} />
      <Script src="/assets/js/bootstrap-datetimepicker.min.js" strategy="afterInteractive" async={false} />
    </>
  );
}
```

(`script.js` calls `.datetimepicker()` / `.daterangepicker()` / `.owlCarousel()`
on page load, so these plugins must be registered before it runs — placing the
`Script` tags inside the page content guarantees that, because of React's
child-before-parent effect order: page scripts → `(site)` layout's shared
plugin scripts → root layout's `script.js`, which is the dependency order
needed.)

## 6. `(auth)` group — `booking.html` and `signup.html`

These two pages do **not** use the standard mega-menu header/footer, so they
don't fit `(site)/layout.tsx`:

- **`signup.html`**: no header, no footer, no offcanvas. `app/(auth)/layout.tsx`
  already provides `<div className="main-wrapper">{children}` + cursor divs.
  Extract lines 54–104 (the `login-content-info` page-content block) into
  `app/(auth)/signup/page.tsx`.
- **`booking.html`**: has its own minimal logo-only header
  (`header header-custom header-fixed inner-header`, lines 60–79) and no
  footer. Extract lines 60–79 (header) + 81–1030 (the `doctor-content`/
  booking-wizard content) into `app/(auth)/booking/page.tsx`, self-contained
  (this page's own header isn't shared, so it lives in the page itself).
  Ignore the `search_popup`/`support_item` offcanvas markup at the end of the
  file — the minimal header has no trigger buttons for them.

Both pages also have a body class in the original (`account-page` for
`login.html`, `login-body` for `signup.html`) — see §7, known deviation.

## 7. Known deviations (documented, not blocking)

- **Header topbar**: only `index.html` has the `header-topbar` (contact
  info / language / social icons) above the main nav. `Header.tsx` always
  renders it, so every `(site)` page shows it. Acceptable for now; could be
  made conditional later (e.g. hide on routes other than `/`).
- **Active nav highlighting**: the mega-menu's `active` classes (which nav
  item / "Home" sub-link is highlighted) are static, copied from
  `index.html`. A future pass could make `Header` a client component and use
  `usePathname()` to compute `active` dynamically.
- **Footer `footer-info` modifier**: only `index.html`'s footer has the extra
  `footer-info` class. `Footer` accepts a `variant` prop for this but
  `(site)/layout.tsx` doesn't pass it, so all pages (including `/`) currently
  render the plain `footer inner-footer` footer.
- **Body classes** (`account-page` on `login.html`, `login-body` on
  `signup.html`): `<body>` is defined once in the root layout, so per-page
  body classes are dropped. Check `assets/css/style.css` (`.account-page`,
  `.login-body`) if a converted page's spacing/layout looks off; can be
  worked around by adding the class to that page's outermost wrapper `<div>`.

## 8. Future sections (not started — for later passes)

The remaining pages map to future route groups/sections, same overall approach
(own layout(s), own Header/Footer if needed, same mechanical rules):

- `(patient)` ← root `patient-*.html` dashboard pages, plus `chat.html` and
  `profile-settings.html` (patient-side; deprioritized in Phase 2 in favor of
  the doctor dashboard pages in §10)
- `/admin/*.html` — **separate asset bundle** (`admin/assets`, not the root
  `assets/`); core 14-page subset done (§11). Still deferred: the
  6 `form-*` variants, `data-tables`/`tables-basic`, and the 6
  `login`/`register`/`forgot-password`/`lock-screen`/`error-404`/`error-500`
  admin auth/error pages — `AdminSidebar` already links to all of these
  (`/admin/form-basic-inputs`, `/admin/login`, etc.) so they will 404 until
  converted, same documented situation as `DoctorSidebar`'s not-yet-converted
  links (§2)
- `(pharmacy)` ← `/pharmacy/*.html` + root `pharmacy-*.html`, `cart.html`,
  `checkout.html`, `product-*.html` — **separate asset bundle**
  (`pharmacy/assets`); deprioritized in Phase 2

For `/admin` and `(pharmacy)`, copy their asset bundles to
`public/admin-assets` / `public/pharmacy-assets` (or similar) to avoid
colliding with the root `public/assets`, and rewrite paths accordingly.

## 9. Verify

```
cd nextjs-app && npm run dev
```

- `/` — header/mega-menu, hero, footer render with correct styling; dark/light
  toggle and mobile nav work.
- Spot-check each new route for: no leftover `.html`/`class=`/`style="`
  strings, all `/assets/...` paths return 200, no console hydration errors.

## 10. Doctor dashboard pages (`/doctor-dashboard`, `/appointments`, etc.)

These pages reuse the standard `(site)` `Header`/`Footer` (same
`header header-default inner-header` / `footer inner-footer` markup as the
rest of `(site)`), plus the new `DoctorSidebar` component (§2) for the
profile-sidebar column.

### `doctor-dashboard.html` → `/doctor-dashboard` (done, reference)

- `components/site/DoctorSidebar.tsx` extracted from the
  `profile-sidebar doctor-sidebar profile-sidebar-new` block (source lines
  599–728).
- Page body: source lines 566–1377 (breadcrumb through the `<div
  class="content">` close), with the sidebar block replaced by
  `<DoctorSidebar />`.
- Extra `<Script>`s (afterInteractive, `async={false}`, in this order):
  `/assets/plugins/theia-sticky-sidebar/ResizeSensor.js`,
  `/assets/plugins/theia-sticky-sidebar/theia-sticky-sidebar.js`,
  `/assets/plugins/apex/apexcharts.min.js`,
  `/assets/plugins/apex/chart-data.js`.

### Remaining 5 sidebar pages

For `appointments.html`, `available-timings.html`, `my-patients.html`,
`invoices.html`, `doctor-profile-settings.html` — same recipe as
`doctor-dashboard.html`:

1. Extract the source lines in the table below (between `</header>` and
   `<footer`, exclusive on both ends) and run through `html-to-jsx.mjs`.
2. Replace the `<!-- Profile Sidebar -->`...`<!-- /Profile Sidebar -->` block
   (the `profile-sidebar doctor-sidebar profile-sidebar-new` div) with
   `<DoctorSidebar />` (`import DoctorSidebar from
   "@/components/site/DoctorSidebar"`).
3. Wrap in `app/(site)/<route>/page.tsx` as `export default function
   <Name>() { return (<>...</>); }`.
4. Add the page's extra `<link>`/`<Script>` tags (second table below) inside
   the page component, same ordering convention as §5 — page scripts declared
   first so they register before the shared `(site)/layout.tsx` plugin
   scripts / `script.js` run.

| Source | Route | Extract lines | Outer `content` div className |
|---|---|---|---|
| `appointments.html` | `/appointments` | 567–1874 | `content` |
| `available-timings.html` | `/available-timings` | 567–1183 | `content doctor-content` |
| `my-patients.html` | `/my-patients` | 569–1386 | `content doctor-content` |
| `invoices.html` | `/invoices` | 563–967 | `content doctor-content` |
| `doctor-profile-settings.html` | `/doctor-profile-settings` | 567–885 | `content doctor-content` |

Extra assets per page, **in addition to** the shared `(site)/layout.tsx` set
(`select2`, `fancybox`, `slick`, `wow`, etc. are already loaded globally —
`theia-sticky-sidebar`, `bootstrap-datetimepicker`, `daterangepicker`,
`bootstrap-tagsinput` are **not** and must be added per page):

| Page | Extra `<link>` | Extra `<Script>` (afterInteractive, `async={false}`, in this order) |
|---|---|---|
| `appointments.html` | `/assets/plugins/daterangepicker/daterangepicker.css` | `/assets/js/moment.min.js`, `/assets/plugins/daterangepicker/daterangepicker.js`, `/assets/plugins/theia-sticky-sidebar/ResizeSensor.js`, `/assets/plugins/theia-sticky-sidebar/theia-sticky-sidebar.js` |
| `available-timings.html` | `/assets/css/bootstrap-datetimepicker.min.css` | `/assets/plugins/theia-sticky-sidebar/ResizeSensor.js`, `/assets/plugins/theia-sticky-sidebar/theia-sticky-sidebar.js`, `/assets/js/moment.min.js`, `/assets/js/bootstrap-datetimepicker.min.js` |
| `my-patients.html` | `/assets/css/bootstrap-datetimepicker.min.css`, `/assets/plugins/daterangepicker/daterangepicker.css` | `/assets/plugins/theia-sticky-sidebar/ResizeSensor.js`, `/assets/plugins/theia-sticky-sidebar/theia-sticky-sidebar.js`, `/assets/js/moment.min.js`, `/assets/js/bootstrap-datetimepicker.min.js`, `/assets/plugins/daterangepicker/daterangepicker.js` (source loads `moment.min.js` twice — include it only once, before both date plugins) |
| `invoices.html` | – | `/assets/plugins/theia-sticky-sidebar/ResizeSensor.js`, `/assets/plugins/theia-sticky-sidebar/theia-sticky-sidebar.js` |
| `doctor-profile-settings.html` | `/assets/plugins/bootstrap-tagsinput/css/bootstrap-tagsinput.css` | `/assets/plugins/theia-sticky-sidebar/ResizeSensor.js`, `/assets/plugins/theia-sticky-sidebar/theia-sticky-sidebar.js`, `/assets/plugins/bootstrap-tagsinput/js/bootstrap-tagsinput.js`, `/assets/js/profile-settings.js` |

### `chat-doctor.html` → `/chat-doctor` (no sidebar, no `<footer>` in source)

Standalone chat UI — does **not** use `DoctorSidebar` or the
`row > col-lg-4/col-lg-8` two-column layout. Extract source lines **566–1413**
(`<div class="page-wrapper chat-page-wrapper">` through its matching closing
`</div>` — everything between `</header>` and the trailing
`search_popup`/`support_item` offcanvas markup). **Ignore that trailing
offcanvas markup** (same precedent as `booking.html`/`signup.html` in §6):
`#support_item` is already provided globally by `Header.tsx`, and
`#search_popup`'s only trigger button lives in this page's own header markup
(which isn't used — `Header.tsx` replaces it).

The source has no `<footer>`, so `(site)/layout.tsx`'s `<Footer/>` renders
immediately after this content — documented deviation (consistent with how
other header/footer mismatches are handled per §7).

Extra assets:
- `<link>`: `/assets/plugins/swiper/swiper.min.css`
- `<Script>` (afterInteractive, `async={false}`): `/assets/plugins/swiper/swiper.min.js`

## 11. Admin panel (`/admin`, `/admin/appointment-list`, etc.)

The `/admin` panel is a **separate design system** from `(site)`/`(auth)` —
its own root layout, its own asset bundle (`admin/assets` → copied to
`public/admin-assets`, not `public/assets`), and its own header/sidebar
components. It does **not** reuse `Header`/`Footer`/`DoctorSidebar`.

### Architecture (done, reference)

- `public/admin-assets/` — copy of `admin/assets/` (includes `css/`, `fonts/`,
  `img/`, `js/`, `plugins/`, `scss/`).
- `app/admin/layout.tsx` — its **own root layout** (own `<html><head><body>`,
  no `suppressHydrationWarning` needed — admin has no theme-toggle script).
  - `<head>`: favicon (`/admin-assets/img/favicon.png`),
    `/admin-assets/css/bootstrap.min.css`,
    `/admin-assets/plugins/fontawesome/css/fontawesome.min.css` + `all.min.css`,
    `/admin-assets/css/feathericon.min.css`, `/admin-assets/css/custom.css`.
  - `<body>`: `<div className="main-wrapper">` containing `<AdminHeader/>`,
    `<AdminSidebar/>`, and `<div className="page-wrapper">{children}</div>`.
  - Scripts: `/admin-assets/js/jquery-3.7.1.min.js` +
    `/admin-assets/js/bootstrap.bundle.min.js` (`beforeInteractive`), then
    `/admin-assets/plugins/slimscroll/jquery.slimscroll.min.js`
    (`afterInteractive`), then `/admin-assets/js/script.js`
    (`afterInteractive`, **last** — same "runs last" convention as
    `(site)/layout.tsx`).
  - `metadata.title` = `"Doccure - Dashboard"`.
- `components/admin/AdminHeader.tsx` — extracted from `admin/index.html`'s
  `<div class="header">` (lines 47–179): logo (→ `/admin`), search box,
  mobile toggle, notifications dropdown, user dropdown (`profile.html` →
  `/admin/profile`, `settings.html` → `/admin/settings`, `login.html` →
  `/admin/login` — the last one 404s until the admin auth pages are converted,
  per §8).
- `components/admin/AdminSidebar.tsx` — extracted from `admin/index.html`'s
  `<div class="sidebar" id="sidebar">` (lines 182–294). **Client component**
  using `usePathname()`. Top-level `<li>` items get `className="active"` when
  `pathname` matches their `href` (e.g. `/admin`, `/admin/appointment-list`,
  ...). For the one submenu with a real target in this phase ("Reports" →
  "Invoice Reports"), the **leaf `<a>`** gets `className="active"` (matches
  source convention — see `admin/invoice-report.html`'s sidebar, where the
  `<li class="submenu">` itself stays unmarked and the inner `<ul>` stays
  `display: none`; only `<a class="active" href="invoice-report.html">` is
  marked). All other submenus (Authentication, Error Pages, Forms, Tables,
  Multi Level) are converted mechanically with `style={{ display: "none" }}`
  and no active-state logic — their targets are deferred/placeholder pages.
  Internal admin links rewrite as `index.html` → `/admin`, `X.html` →
  `/admin/X` (note the `/admin/` prefix — different from `(site)`'s
  root-relative rewrite). `javascript:void(0);` placeholders (Multi Level)
  are left as-is.
- `app/admin/page.tsx` — dashboard content, source lines 299–784
  (`<div class="content container-fluid">` through its matching closing
  `</div>`): 4 stat cards, Morris.js Sales/Invoice charts (`#morrisArea`,
  `#morrisLine`), 3 tables (Doctors List, Patients List, Appointment List).
  Extra assets: `<link rel="stylesheet" href="/admin-assets/plugins/morris/morris.css">`
  + `<Script>`s (afterInteractive, `async={false}`, in this order, declared
  **before** the layout's shared scripts so they register first):
  `/admin-assets/plugins/raphael/raphael.min.js`,
  `/admin-assets/plugins/morris/morris.min.js`,
  `/admin-assets/js/chart.morris.js`. Table avatar/profile links
  (`profile.html`) → `/admin/profile`. 5x `checked` → `defaultChecked` on the
  status-toggle checkboxes (no `onChange`/`readOnly`).

### Remaining 13 pages (all done)

Same overall recipe for each: extract `<div class="content container-fluid">`
through its matching closing `</div>` (the table below gives the exact
1-indexed line range — for `specialities.html`, `reviews.html`,
`transactions-list.html` and `invoice-report.html` there are also **sibling
modal `<div>`s** between the main content and `<!-- jQuery -->` that must be
included as trailing fragment siblings, same pattern as `chat-doctor.html`'s
voice/video modals). No header/sidebar/page-wrapper markup needed — those
come from `app/admin/layout.tsx` for free. Wrap as `export default function
<Name>() { return (<>...</>); }`.

Link/asset rewrite rules (same as the dashboard):
- `assets/...` → `/admin-assets/...`
- `index.html` → `/admin`, `X.html` → `/admin/X` (e.g. `profile.html` →
  `/admin/profile`)
- static `checked`/`value` with no `onChange`/`readOnly` → `defaultChecked`/`defaultValue`
- page-specific `<Script>`s declared first (afterInteractive, `async={false}`)
  so they register before the layout's `slimscroll`/`script.js`

| Source | Route | Extract lines (main) | Extract lines (modals) |
|---|---|---|---|
| `appointment-list.html` | `/admin/appointment-list` | 299–599 | – |
| `doctor-list.html` | `/admin/doctor-list` | 299–540 | – |
| `patient-list.html` | `/admin/patient-list` | 299–554 | – |
| `profile.html` | `/admin/profile` | 298–515 | – |
| `settings.html` | `/admin/settings` | 296–351 | – |
| `specialities.html` | `/admin/specialities` | 299–453 | 459–539 (Add/Edit/Delete Specialities modals) |
| `reviews.html` | `/admin/reviews` | 299–695 | 700–714 (Delete modal) |
| `transactions-list.html` | `/admin/transactions-list` | 299–549 | 554–569 (Delete modal) |
| `invoice.html` | `/admin/invoice` | 299–447 | – |
| `invoice-report.html` | `/admin/invoice-report` | 299–601 | 606–677 (Edit/Delete modals) |
| `calendar.html` | `/admin/calendar` | 302–432 | – (Add Category modal is already inside the main range) |
| `components.html` | `/admin/components` | 296–1811 | – |
| `blank-page.html` | `/admin/blank-page` | 296–318 | – |

Extra assets per page, **in addition to** the layout's shared set (bootstrap,
fontawesome, feathericon, custom.css, jquery, bootstrap.bundle, slimscroll,
script.js):

| Page(s) | Extra `<link>` | Extra `<Script>` (afterInteractive, `async={false}`, in this order) |
|---|---|---|
| `appointment-list.html`, `doctor-list.html`, `patient-list.html`, `specialities.html`, `reviews.html`, `transactions-list.html`, `invoice.html`, `invoice-report.html` | `/admin-assets/plugins/datatables/datatables.min.css` | `/admin-assets/plugins/datatables/jquery.dataTables.min.js`, `/admin-assets/plugins/datatables/datatables.min.js` |
| `profile.html` | `/admin-assets/css/bootstrap-datetimepicker.min.css` | `/admin-assets/js/moment.min.js`, `/admin-assets/js/bootstrap-datetimepicker.min.js` |
| `calendar.html` | `/admin-assets/css/bootstrap-datetimepicker.min.css`, `/admin-assets/css/fullcalendar.min.css` | `/admin-assets/js/moment.min.js`, `/admin-assets/js/bootstrap-datetimepicker.min.js`, `/admin-assets/js/fullcalendar.min.js`, `/admin-assets/js/jquery.fullcalendar.js` |
| `settings.html`, `components.html`, `blank-page.html` | – | – |
