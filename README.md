# Kloyya — Official Website

Marketing site for **Kloyya**, the operating system for service businesses. The site is a fully responsive Vite + React + TypeScript application with a light, editorial design, a real-looking operations workspace, an interactive workflow explorer, human-oversight controls, pricing, and an early-access form.

## Stack

- **Vite 8** + **React 19** + **TypeScript**
- **Tailwind CSS 4** via `@tailwindcss/vite`
- **Framer Motion** for section and interface transitions
- **Lucide** icons
- **Supabase** for the early-access integration point
- Local font files via Fontsource (Instrument Sans + Geist Mono)

## Run locally

```bash
npm install
npm run dev
```

The dev server runs at **http://localhost:5173/** and listens on the local network as well (`--host`).

Other scripts:

```bash
npm run typecheck   # TypeScript check
npm run build       # typecheck + production build to /dist
npm run preview     # preview the production build at http://localhost:4173/
```

## Deploy

- **Production URL:** https://www.kloyya.com
- **Repository:** https://github.com/kloyya123/kloyya-mi-website
- **Vercel project:** https://vercel.com/kloyyami/kloyya-mi-website
- **Host:** Vercel, deployed automatically from the `main` branch

The Supabase project is provisioned and the early-access schema is applied. `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set for local development in `.env.local` and committed as browser-safe build values in `.env.production`. Full handoff steps and the post-deploy checklist are in [`DEPLOYMENT.md`](./DEPLOYMENT.md). `vercel.json` handles the SPA routes.

To confirm the Supabase connection, the `early_access` table rejects an empty insert with a `23502` not-null violation instead of a `404` — the table and insert policy are live.

## Pages

| Route | Description |
| --- | --- |
| `/` | Full marketing landing page |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |
| `/sign-in` | Workspace sign-in information (invite-only during early access) |

The app uses a small client-side router (`src/lib/router.tsx`). Hosts need an SPA fallback rewrite for these routes:

- **Netlify:** `public/_redirects` is included.
- **Vercel:** `vercel.json` is included.
- **Other hosts:** rewrite unknown paths to `/index.html`.

## Brand assets

- `src/assets/kloyya-logo.png` — the primary Kloyya mark on light surfaces.
- `src/assets/kloyya-logo-white.png` — the inverted mark for dark surfaces.
- `public/favicon-32.png`, `public/icon-192.png`, `public/icon-512.png`, `public/apple-touch-icon.png` — browser and device icons built from the same mark.
- `public/og.png` — the 1200×630 social share image, rendered with the current logo and typography.
- `public/site.webmanifest` — install metadata for the icons.

The mark is rendered through `src/components/ui/logo.tsx`, so the header, footer, dialog, page shell and architecture panel all use the same asset.

## Product visuals

The dashboard, workflow, oversight and payment surfaces are interactive product UI, not screenshots:

- Dashboard tabs switch between Overview, Requests, Jobs and Payments; filters work.
- Workflow explorer auto-advances through the job lifecycle for job #2841 and pauses on hover or focus so you can step through it manually.
- Permissions panel has working toggles and approval actions.
- The operating loop below the hero cycles through the six stages Kloyya handles, with reduced-motion support.
- Pricing has a monthly/yearly toggle. Yearly billing is 15% off and reveals an animated annual price card on every plan.
- The "who it's for" cards use custom animated sector emblems for cleaning, maintenance, plumbing and electrical, landscaping, home services, construction and trades, and other job-based services.

Product dates use a fixed December 2026 operating scenario (`src/lib/date.ts`) so the workspace, workflow and booking views stay consistent. The workspace uses a consistent set of customers, jobs and team members across every view. There are no customer logos, testimonials or invented performance statistics.

## Early-access form + Supabase integration

The form collects full name, work email, business name, service type and employee count. It validates on the client, shows success/error states, and is reusable from both the final CTA section and the modal.

### 1. Create the table

Create a Supabase project and run:

```
supabase/migrations/0001_early_access.sql
```

This creates `public.early_access`, enables RLS, and allows **insert-only** access for the public anon key. There is deliberately no select/update/delete policy for `anon`, so submissions can only be reviewed from the Supabase dashboard or a trusted server.

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and fill in:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
```

These are browser-safe values. **Never put a Supabase service-role key in a `VITE_` variable** — Vite exposes those to the browser.

### 3. Where the integration lives

- `src/lib/early-access.ts` — creates the Supabase browser client and inserts into `early_access`.
- `src/components/early-access/early-access-form.tsx` — form state, validation, success/error UI.
- `supabase/migrations/0001_early_access.sql` — database schema and RLS policies.

### Behaviour without Supabase

If the environment variables are missing, the form **does not pretend to save anything**. It validates the details, then shows a clearly labelled message explaining that nothing was stored and how to connect Supabase. This keeps unconfigured deployments honest for visitors.

## Design notes

- Light theme built around warm paper (`#f7f7f4`), near-black ink, and an indigo accent.
- 2026–2027 timeframe for the public site and product scenario.
- Pricing is shown as early-access pricing and clearly states that final plans may change. Monthly plans are $49, $149 and $399; yearly billing applies 15% off and is shown with the annual total.
- The footer links and sign-in route are real destinations — there are no dead placeholder buttons.

## Accessibility + performance

- Semantic sections, one `h1`, keyboard-accessible controls, visible focus states.
- Dialog and mobile menu handle Escape, scroll lock and focus return; the dialog traps focus.
- Form fields use labels, `aria-invalid` and inline error descriptions.
- `prefers-reduced-motion` is respected in CSS and Framer Motion.
- Local font assets prevent third-party font requests.
- Production build is a single-page app; images are avoided in favour of UI rendering.

## Before launch

1. Canonical URLs point at `https://www.kloyya.com` in `index.html`, `public/robots.txt` and `public/sitemap.xml`.
2. Review the privacy policy and terms with counsel; they are written to be accurate for the current site.
3. Connect Supabase and submit a real test entry to confirm the insert policy.
4. Connect a real authentication/workspace provider before changing the sign-in page to an actual login.
5. Refresh `public/og.png` and the icon set if the logo changes again.

See [`DEPLOYMENT.md`](./DEPLOYMENT.md) for the full production checklist.
