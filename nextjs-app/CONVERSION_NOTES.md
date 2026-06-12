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

All 12 routes verified: `npm run dev`, every route returns 200, `tsc --noEmit` is
clean, and all `/assets/...` references resolve to real files. Note: a few
pages had static `checked` attributes on inputs (carried over from the static
template) — these were changed to `defaultChecked` to avoid React's
controlled-input warning, since there's no `onChange`/`readOnly` handler.

## 2. Architecture already in place

- `app/layout.tsx` — root `<html>/<body>`. Loads the assets every page needs:
  `bootstrap.min.css`, `fontawesome` (+ `all.min.css`), `iconsax.css`,
  `feather.css`, `style.css`, plus `theme-script.js` / `jquery` /
  `bootstrap.bundle` (`beforeInteractive`) and `script.js` (`afterInteractive`,
  `async={false}`, rendered **last** so it runs after every plugin script).
  `<html suppressHydrationWarning>` because `theme-script.js` mutates
  `documentElement.className` before hydration.
- `components/site/Header.tsx` — the full mega-menu header (topbar + nav)
  **plus** the `#support_item` offcanvas, extracted from `index.html`.
- `components/site/Footer.tsx` — the standard footer. Takes an optional
  `variant` prop for the `footer-info` modifier class (only `index.html`'s
  footer has it; not currently passed from the layout — see §5).
- `app/(site)/layout.tsx` — renders `<Header/>{children}<Footer/>` + the
  cursor divs + the "ScrollToTop" progress SVG, plus the extra
  `<link>`/`<Script>` tags shared by most public pages (`animate.css`,
  `slick`, `wow`, `select2`, `fancybox`, `counter.js`, `feather.min.js`,
  `backToTop.js` — all `afterInteractive` + `async={false}`).
- `app/(auth)/layout.tsx` — minimal layout for pages that **don't** use the
  standard header/footer (`<div className="main-wrapper">{children}` + cursor
  divs). Used by `booking.html` and `signup.html` (see §6).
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

The remaining ~190 pages map to future route groups, same overall approach
(own layout(s), own Header/Footer if needed, same mechanical rules):

- `(patient)` ← root `patient-*.html` dashboard pages
- `(doctor)` ← root `doctor-*.html` dashboard pages (note: `doctor-profile.html`
  is the *public* profile page, already in `(site)`)
- `(admin)` ← `/admin/*.html` — **separate asset bundle** (`admin/assets`,
  not the root `assets/`)
- `(pharmacy)` ← `/pharmacy/*.html` + root `pharmacy-*.html`, `cart.html`,
  `checkout.html`, `product-*.html` — **separate asset bundle**
  (`pharmacy/assets`)

For `(admin)` and `(pharmacy)`, copy their asset bundles to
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
