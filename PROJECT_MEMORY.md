# PROJECT MEMORY — Daily Style Guide

## Project
- **Name:** Daily Style Guide
- **Stack:** Astro + Tailwind CSS
- **i18n routes:** `/en`, `/tr`, `/de`; root `/` redirects to `/en` (Vercel IP-country redirects: TR → `/tr/`, DE|AT|CH → `/de/`, default → `/en/`)
- **Deployment:** Vercel
- **Config files:** `astro.config.mjs`, `tailwind.config.mjs`, `vercel.json`

## Typography
- **Body:** `Inter` (400, 500, 600)
- **Headings:** `Playfair Display` with `font-weight: 600`
- **Defined in:** `tailwind.config.mjs` (`fontFamily.sans`/`serif`, `fontWeight`) and `src/layouts/BaseLayout.astro` (global `<style>` for `body`, `h1`–`h3`, `.font-serif`, and `article .prose` headings)
- **Google Fonts preconnect + import** in `BaseLayout.astro`: Inter wght@400;500;600, Playfair Display ital,wght@0,500;0,600;0,700;1,400

## Model note
- NVIDIA endpoint fallback: `nvidia/nemotron-3.5-super-vl-120b-a12b` when `nvidia/nemotron-3-ultra-550b-a55b` is degraded

## Completed milestone
- Typography & heading weight fixes pushed to `main` — commit `639d1f3`

## Guardrails
- Never invent affiliate rates, fees, or referral codes
- Never commit `.env` or secrets

## Next steps
1. Commit memory files (`PROJECT_MEMORY.md`, `.clinerules`) — DONE (commit `4e8367f`)
2. Add Wise transfer guide — DONE (`src/pages/[lang]/wise.astro`, generates `/en/wise`, `/tr/wise`, `/de/wise`)
3. Design `affiliate-ops-hub`:
   - Idea / Pinterest trends radar
   - Pinterest pin / board automation
   - Non-Pinterest syndication
4. About page — DONE (`src/pages/[lang]/about.astro`, generates `/en/about`, `/tr/about`, `/de/about`, footer-linked via `BaseLayout.astro`)

## Completed work
- Wise transfer guide added for all three i18n locales (`/en/wise`, `/tr/wise`, `/de/wise`)
  - Wise-themed colors (#9FE870 accent, #163300 dark, #F2F5F7 surface) scoped to Wise guide pages only
  - Affiliate disclosure near top and above every CTA
  - Referral URL: https://wise.com/invite/ilpc/hakanb115 on all Wise CTAs
  - 2026 pricing & comparison table (mid-market rate, route/funding variance, bank transfer vs card/SWIFT, CHF/Switzerland large-transfer note)
  - No invented savings percentages or unverified promo codes; live rates/fees disclaimer included
  - Build passes (`npm run build`, 11 pages)
- Homepage & navigation updated with localized Wise Guide links
- Header nav: Wise Guide link removed from top menu (only TR/EN/DE language switcher remains); footer Wise link removed; footer retains Privacy Policy + About only
- Homepage: standalone horizontal Wise box removed; Wise moved into post grid as savings-category cover card with /<lang>/wise link, short summary, region-dependent referral benefit (no cash bonus), affiliate disclosure and /invite CTA; Wise colors (#9FE870, #163300, #F2F5F7) scoped to Wise card only; build passes (11 pages)
  - `BaseLayout.astro`: Wise Guide link added to header nav (`/${lang}/wise`) and footer, localized labels (EN: Wise Guide, TR: Wise Rehberi, DE: Wise Ratgeber)
  - `src/pages/[lang]/index.astro`: Featured Wise Guide card section added on homepage with Wise colors scoped to card only (#9FE870 accent, #163300 dark text/icon, #F2F5F7 surface), affiliate disclosure included, CTA uses https://wise.com/invite/ilpc/hakanb115
  - Build passes (`npm run build`, 11 pages)
- Added region-dependent referral sign-up benefit note to Wise guide hero + bottom CTA (EN/TR/DE); no cash-bonus claims, no fixed amounts; tells users to check live offer on Wise's sign-up screen; build passes (11 pages)
- Homepage Wise card cover image and Wise guide hero image changed to /images/wise-guide.jpg; build passes (11 pages)
- 2026-12-28: travel posts added (tr/venedikte-istanbul-esintileri, en/murano-glass-island), photos in public/images/venedik; article table/list/link/image styles in BaseLayout.
