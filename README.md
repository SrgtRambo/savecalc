# SaveCalc — Niche free-tool site: savings & CD calculators

A portfolio of single-purpose calculators in **one niche — savings & CDs** —
built from a single reusable template. Idea #1 from the research report
(`~/workspace/research_notes/automated-money-ideas-teen-ai-20261205-0438/report.md`):
programmatic SEO as code, monetised later by parent-owned AdSense + affiliate
links. Nothing here is live, published, or monetised yet — see "Still needs a tap".

## The niche

**Savings & certificate-of-deposit calculators.** Chosen because the maths is
self-contained and verifiable (no external tax tables to keep current), the
keywords are specific long-tail phrases with clear intent
("CD ladder calculator", "APY to APR converter", "how much to save each month
to reach a goal"), and finance topics carry the highest display-ad rates in
the report's monetisation notes.

## The 7 calculators (all working, all verified)

| Page | URL slug | Target keyword |
|---|---|---|
| Compound Interest Calculator | `compound-interest-calculator` | compound interest calculator with monthly deposits |
| CD Calculator | `cd-calculator` | certificate of deposit calculator |
| CD Ladder Calculator | `cd-ladder-calculator` | CD ladder calculator |
| Savings Goal Calculator | `savings-goal-calculator` | how much to save each month to reach a goal |
| APY to APR Converter | `apy-to-apr-converter` | APY to APR calculator |
| Emergency Fund Calculator | `emergency-fund-calculator` | emergency fund calculator |
| Inflation-Adjusted Savings Calculator | `inflation-adjusted-savings-calculator` | inflation calculator for savings |

Each page has: live calculator UI, how-it-works explainer with the formula
shown, 4 FAQs, JSON-LD `FAQPage` + `WebApplication` schema, unique
title/meta description, and internal links to related calculators.

## Stack

- **Next.js 15 (App Router) + React 19 + TypeScript**, `output: "export"` —
  `next build` produces a plain static `out/` folder. No server, no database,
  no API keys, no backend of any kind. Calculations run 100% in the browser.
- **Zero runtime dependencies** beyond Next/React. No analytics, no tracking.
- Styling is hand-written CSS in `app/globals.css` (deep green + warm paper,
  serif display type). No gradients, no emoji icons.

## Structure

```
app/
  layout.tsx            Site header/footer, default metadata
  page.tsx              Homepage (hero + all-tools grid)
  globals.css           All styles
  calculators/
    page.tsx            /calculators/ index
    [slug]/page.tsx     Template: renders any calculator from the registry
                        (metadata, JSON-LD, explainer, FAQs, related links)
  sitemap.ts / robots.ts  Generated from the registry (update SITE_URL on deploy)
components/
  ui.tsx                Shared inputs, result cards, split bar
  calculators.tsx       The 7 calculator UIs (client components)
lib/
  calc.ts               Pure math functions — no React/Next imports
  calculators.ts        Registry: slug, SEO title/description, keyword,
                        intro, how-it-works, formula, FAQs, related links
scripts/
  verify-math.ts        Math test runner (Node 24 runs .ts directly)
  verify-math-results.md  Recorded results
```

## Verification

```bash
npm test        # runs scripts/verify-math.ts — 31 checks, 0 failures
npm run build   # typecheck + static export into out/
```

Expected values were computed **independently with Python's Decimal module**
before being asserted against the TypeScript implementation — see
`scripts/verify-math-results.md` for the full table. The built site was also
served locally and every page fetched: all 7 return HTTP 200 with the correct
title, FAQ schema, and default computed value already in the HTML.

## How to add a new calculator

1. Add the formula as a pure function in `lib/calc.ts`.
2. Add a case to `scripts/verify-math.ts` with an expected value computed
   independently (Python `Decimal`, a spreadsheet, or a known reference) and
   run `npm test` until it passes.
3. Add the calculator UI component in `components/calculators.tsx`.
4. Add one entry to `CALCULATORS` in `lib/calculators.ts` (slug, title,
   description, keyword, intro, how-it-works, formula, 3–5 FAQs, related).
5. Add the component to the `CALCULATOR_COMPONENTS` map in
   `app/calculators/[slug]/page.tsx`. (The map must live in that server file,
   not in the client components file — see note below.)
6. `npm run build` — the page, sitemap entry, nav and homepage card appear
   automatically. Nothing else to wire up.

### Gotcha worth knowing

A plain object exported from a `"use client"` file is **not readable in a
server component** — the server only gets client-reference proxies, so a
lookup returns `undefined` (this silently rendered every calculator page as a
404 during the first build). Keep the slug→component map in the server page
file; keep the components themselves in the client file.

Other build notes: `next.config.ts` fails to load on Next 15.5.29 in this
environment (`fileExists` error), so the config is `next.config.mjs`. npm
installs TypeScript 7 by default — Next 15 requires TS 6, so it is pinned
(`typescript@^6`). `robots.ts`/`sitemap.ts` need `export const dynamic =
"force-static"` for static export. Next 15.5's generated `next-env.d.ts`
does not declare global CSS imports, so `css.d.ts` adds the declaration.

## Deploy to Vercel (free tier) — repo pushed, Vercel import is the remaining tap

Repo: **https://github.com/SrgtRambo/savecalc** (public, `main`, commit
`d03c018`, pushed 2026-12-05; commit author SrgtRambo
<quinn.jones2500@gmail.com>).

**Why not deployed yet:** the Vercel CLI is not authenticated in this
environment and the Vercel connector is not connected, so no deploy could
be run from here. The repo is ready to import — no code changes needed.

**Exact tap (Jones or his parent, in the Vercel dashboard):**

1. vercel.com → Add New → Project → Import Git Repository →
   `SrgtRambo/savecalc`.
2. Framework Preset: **Other** (static export — NOT the Next.js preset).
3. Build Command: `npm run build` · Output Directory: `out`.
4. Deploy. The site goes live at `https://<project>.vercel.app` — $0, no
   card, no domain purchase.
5. After the URL is known: update `SITE_URL` in `app/layout.tsx`
   (`metadataBase`), `app/sitemap.ts` and `app/robots.ts` from
   `https://savecalc.example.com` to the real URL, rebuild, redeploy.
6. Submit the sitemap in Google Search Console once the domain is final.

Local verification (2026-12-05, fresh `npm run build`): build clean, all
9 routes exported; local server returned HTTP 200 for `/`, `/calculators/`,
all 7 calculator pages, `/sitemap.xml`, `/robots.txt`. Live-route
verification still to do after the import.

## Monetisation — NOT done, needs a parent tap

- **Domain (~$10–15/year, parent pays):** buy a `.com` (suggested names:
  `savecalc.app`, `savingscalc.io`, `cdcalc.co` — check availability at
  purchase; none bought, none checked) and point it at the Vercel project.
  A free `vercel.app` subdomain works until then.
- **Google AdSense (parent-owned — applicants must be 18):** a parent creates
  the AdSense account, links the deployed site, and gives Jones the ad-unit
  code. Each calculator page already has a marked `.ad-slot` placeholder
  ("Ad space — reserved for a parent-owned Google AdSense unit") where the
  unit goes. No ad code exists in the repo yet.
- **Affiliate links:** only where they genuinely follow from the result
  (e.g. a CD result linking to a high-yield savings account comparison).
  None added — needs a parent decision on which programs, plus a disclosure.
- **Honest expectations (from the research report):** $0 for the first 3–6
  months is normal; ranking takes months. A realistic good outcome is
  $100–$500/month after 9–12 months across a portfolio — this site alone,
  with 7 tools, is the start of that portfolio, not the whole thing.

## Still needs Jones's (or his parent's) tap

1. **Deploy** — repo pushed to https://github.com/SrgtRambo/savecalc
   (2026-12-05). Remaining tap: import it in the Vercel dashboard
   (Framework Preset: Other, Build `npm run build`, Output `out`) —
   Vercel CLI/connector not authenticated here, so it could not be
   deployed from this environment. No account was created, nothing is
   live yet.
2. **Domain** — ~$10–15/year, parent pays, parent's card. Optional;
   the free Vercel subdomain works first.
3. **AdSense** — parent-owned account (18+ rule), then paste the ad-unit
   code into the `.ad-slot` placeholders.
4. **Search Console** — submit the sitemap once deployed; check monthly
   which pages get impressions but no clicks.
5. **More tools** — the template supports cloning fast; the next obvious
   additions are a high-yield savings comparison calculator, a "rule of 72"
   calculator, and a Roth IRA contribution calculator (each needs the same
   verify-first workflow above).
