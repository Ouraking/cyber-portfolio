![Cyber Portfolio banner](./repo-banner.svg)

# Security Portfolio — Koffi Jean-Marie Amedjonekou

Personal portfolio for a cybersecurity engineer, covering identity, cloud security, vulnerability management, and GRC.

Statically prerendered, no backend, no tracking scripts.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 — tokens in `src/app/globals.css`, no config file |
| Icons | lucide-react |
| UI primitives | shadcn/ui (`components.json`; components in `src/components/ui`) |
| Motion | CSS only — no animation library |
| Fonts | Figtree / JetBrains Mono via `next/font` (self-hosted at build time) |
| Contact form | Formsubmit.co (no server needed) |
| Hosting | Vercel |

## Running locally

```bash
npm install
npm run dev          # http://localhost:3000
```

```bash
npm run build        # production build
npm start            # serve the production build
npm run lint         # eslint
npm run typecheck    # tsc --noEmit
npm run check        # lint + typecheck
```

CI (`.github/workflows/ci.yml`) runs `npm ci`, lint, typecheck, and build on every push to `main` and every pull request.

## Routes

| Route | Notes |
| --- | --- |
| `/` | Single-scroll home page |
| `/work/[slug]` | One case study per project, prerendered, `dynamicParams = false` |
| `/resume` | Print-to-PDF résumé. `noindex`, and excluded from the sitemap |
| `/sitemap.xml`, `/robots.txt` | Generated from the data layer |
| `/opengraph-image` | Social card, generated at build time |

## Layout

```text
src/
├── app/
│   ├── layout.tsx              root layout, metadata, JSON-LD
│   ├── page.tsx                home section order
│   ├── globals.css             design tokens, motion, print rules
│   ├── opengraph-image.tsx     social card for /
│   ├── not-found.tsx           global 404
│   ├── robots.ts, sitemap.ts
│   ├── resume/page.tsx
│   └── work/[slug]/            case study, its 404, and its OG card
├── components/
│   ├── sections/               one file per home-page section
│   ├── ui/                     navbar, footer, Section, Headshot,
│   │                           FilterBar, ThemeToggle, ScrollReveal, shadcn button
│   └── og-card.tsx             shared social-card design
├── data/                       projects, skills, certifications,
│                               education, building, community, now
└── lib/
    ├── site.ts                 identity and contact — single source of truth
    ├── nav.ts                  nav links, shared by navbar and footer
    ├── jsonld.ts               Person + ProfilePage structured data
    └── utils.ts                cn() helper
```

**All content lives in `src/data` and `src/lib/site.ts`.** No component hardcodes a name, an email, or a project description. Counts shown on the page (certifications earned, case studies published) are derived from those arrays, so a number can never disagree with the list beneath it.

## Placeholders and the headshot

**Education** — `src/data/education.ts` holds real values, but the placeholder guard is still wired: if any field is ever set back to a `[BRACKETED — TODO]` value (say, while adding a degree whose dates are not yet known), the Credentials section and `/resume` render a visible warning and the JSON-LD omits `alumniOf` rather than publishing the placeholder as structured data. The pre-deploy check is unchanged:

```bash
grep -rn "— TODO\]" src/data/education.ts   # must return nothing
```

**Headshot** — `SITE.headshot` is `null`, so the hero shows no photo. To add a photo, drop a square image (roughly 800×800, under 200 KB) in `public/` and set:

```ts
headshot: { src: "/headshot.jpg", alt: "Koffi Jean-Marie Amedjonekou" },
```

No component change is needed. `next/image` serves it from `/_next/image` on the same origin, which the CSP's `img-src 'self'` already allows.

## Design system

Light by default, with a dark mode switch in the top ribbon. The choice is saved in `localStorage` and applied by a small inline script before first paint. The hero, metrics, contact, and footer bands stay dark in both modes.

Raw colour values live on `:root`; `@theme inline` maps them into Tailwind's namespace as `var()` references rather than literal hex. That indirection is load-bearing: `[data-mode="dark"]`, `.band-dark`, and `@media print` each repaint everything inside them by redeclaring variables, so components never need to know which surface they sit on.

Naming caveats, all documented in `globals.css`:

- `muted` is a **text** colour, not shadcn's muted surface. Use `text-muted`, never `bg-muted`. Surfaces are `surface` and `surface-2`; `band` is the alternating section background.
- `accent` is blue for **text**, links, and focus rings, darkened on light surfaces and lightened on dark ones to clear AA. `accent-solid` is the button fill. `brand` is for decoration and very large text only. It points at `--color-pillar-blue`, the GRC domain's colour, so changing one changes both. The hero canvas, social preview card, and icon files hold their own copies.
- `pillar-*` colours are decoration (dots, bars, card edges), never text.

`success` and `danger` are semantic only — an earned credential or sent message, a form error. Motion is CSS keyframes and transitions plus one canvas behind the hero, which stops when it is off screen and draws a single still frame under reduced motion.

> **Note:** sections own their `ScrollReveal` wrapper rather than being wrapped from `page.tsx`. `ScrollReveal` puts a `transform` on its wrapper while it animates, which makes it the containing block for any `position: fixed` descendant — wrapping a whole section breaks fixed-position children such as the contact toast.

## Security

The site is static and takes no user input beyond the contact form, but the headers in `next.config.ts` are set deliberately:

- `Content-Security-Policy` — `default-src 'self'`, with `connect-src`/`form-action` allowing only `formsubmit.co`
- `Strict-Transport-Security` — 2 years, `includeSubDomains`, preload-eligible
- `X-Frame-Options: DENY` and `frame-ancestors 'none'`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` — camera, microphone, geolocation, payment, and USB all denied
- `Cross-Origin-Opener-Policy: same-origin`
- `poweredByHeader: false` — no framework version disclosure

`script-src` allows `'unsafe-inline'`, a deliberate tradeoff: the App Router inlines the RSC flight payload into every prerendered page, and the nonce-based alternative requires middleware that would opt every route out of static generation. `object-src 'none'` and `base-uri 'self'` blunt the impact.

Contact form input is never rendered back as HTML — React escapes all JSX. There are two `dangerouslySetInnerHTML` uses, both in `layout.tsx`: a constant script that applies the saved theme, and a static JSON-LD object built from the data layer with `<` escaped. No user input reaches either.

## Configuration

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Absolute base for `og:image`, canonical URLs, the sitemap, and JSON-LD. Optional — falls back to Vercel's `VERCEL_PROJECT_PRODUCTION_URL` on deploys, then `localhost:3000`. Set this once a custom domain is attached. |

## Accessibility

Verified in a browser, not assumed:

- Skip-to-content link, landmark roles, and every section labelled
- Tab order runs skip link → nav → CTAs → cards → form, with no traps
- The collapsed mobile menu is `hidden`, so its links stay out of the tab order
- All animation is disabled under `prefers-reduced-motion: reduce`, and `ScrollReveal` reveals content immediately rather than leaving it at `opacity: 0`
- Form errors are wired with `aria-invalid` and `aria-describedby`, and focus moves to the first invalid field
- Domain tabs follow the ARIA tabs pattern: one tab stop, then arrow keys, Home, and End
- Skill bars are `aria-hidden`; the tier word carries the meaning
- Every text/background pair clears WCAG AA in both light and dark mode
- No horizontal scroll at 390px
