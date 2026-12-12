# Deployment

The site is a static Vite single-page app. It deploys to Vercel with no server runtime, and the early-access form writes to Supabase through the public anon key.

Everything in this folder is ready to deploy. Supabase is connected and the GitHub repository is created; only the Vercel project remains.

## What is needed from you

| Item | Why |
| --- | --- |
| Vercel account access or project | Hosting |
| Final domain, if not `kloyya.com` | Canonical links, sitemap and social metadata |
| Contact email for the privacy page, if different from the current one | Legal page accuracy |

Supabase project URL and publishable key are already set in `.env.local` (local development) and `.env.production` (production builds). They are browser-safe.

## Current connections

- **Supabase:** project `kxyayqxqzjhlvpggamsy`; `early_access` table and insert-only RLS policy applied.
- **GitHub:** https://github.com/kloyya123/kloyya-mi-website (`main` branch).
- **Vercel:** https://vercel.com/kloyyami/kloyya-mi-website.

Never send a Supabase **service-role** key. The site only needs the public anon key.

## 1. Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run the contents of `supabase/migrations/0001_early_access.sql`.
   This creates `public.early_access`, enables RLS and allows insert-only access for the anon role. The public key cannot read submissions.
3. Go to **Project Settings → API** and copy:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **anon / publishable key** → `VITE_SUPABASE_ANON_KEY`

Submissions can be reviewed from **Table Editor → early_access**, or with the SQL editor:

```sql
select created_at, full_name, work_email, business_name, service_type, employees, plan, source
from public.early_access
order by created_at desc;
```

## 2. Local environment

Create `.env.local` from `.env.example`:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
```

Restart `npm run dev` after changing env values. `.env.local` is gitignored.

Without these values the form still validates, but it clearly reports that nothing was stored. It never pretends a submission succeeded.

## 3. GitHub

The folder is a git repository pushed to https://github.com/kloyya123/kloyya-mi-website:

```bash
git init
git add .
git commit -m "Kloyya marketing site"
git branch -M main
git remote add origin https://github.com/kloyya123/kloyya-mi-website.git
git push -u origin main
```

`.gitignore` already excludes `node_modules`, `dist` and local env files. `.env.production` is intentionally committed because it only contains browser-safe public values.

## 4. Vercel

1. **Add New → Project** and import the GitHub repository.
2. Framework preset: **Vite**. Vercel detects it automatically.
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
3. Add environment variables for **Production** and **Preview**:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy.

`vercel.json` already rewrites every path to `/index.html`, so `/privacy`, `/terms` and `/sign-in` work on refresh and direct links.

If the repository lives in a subfolder of a monorepo, set the Vercel **Root Directory** to that subfolder (`WEBSITE LANDING PAGE`).

## 5. Domain and SEO

If the final domain is not `kloyya.com`, update:

- `index.html` — canonical URL, Open Graph URL/image, Twitter image, JSON-LD URLs
- `public/robots.txt` — sitemap URL
- `public/sitemap.xml` — page URLs

Then add the domain in Vercel under **Settings → Domains** and follow the DNS instructions.

## 6. Post-deploy checks

1. Open the deployed URL and confirm the homepage loads with no console errors.
2. Submit a real test entry through the early-access form and confirm the success state.
3. Confirm the row appears in the Supabase `early_access` table.
4. Test direct loads of `/privacy`, `/terms`, `/sign-in` and an unknown path (404 page).
5. Submit the same email twice to confirm the duplicate state.
6. Check mobile widths for horizontal scroll and open the mobile menu.
7. Run Lighthouse against the production URL and confirm the social preview image (`/og.png`) resolves.

## Notes

- Build output is a single JS bundle around 553 kB minified (163 kB gzip), mostly React and Framer Motion. Vite prints a chunk-size warning; it is informational, not an error. Code-splitting can be added later if the bundle becomes a concern.
- Fonts are bundled locally, so there are no third-party font requests.
- Pricing is shown as early-access pricing and states that final plans may change.
