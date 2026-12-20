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
1. Commit memory files (`PROJECT_MEMORY.md`, `.clinerules`)
2. Add Wise transfer guide
3. Design `affiliate-ops-hub`:
   - Idea / Pinterest trends radar
   - Pinterest pin / board automation
   - Non-Pinterest syndication