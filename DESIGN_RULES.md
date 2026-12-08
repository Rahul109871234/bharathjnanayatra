# Bharath JnanaYatra — Design & Content Rulebook

This rulebook defines the visual, architectural, and content standards for **Bharath JnanaYatra**.

## 1. Brand Color System (Indigo/Navy + Crisp White + Warm Amber)
Always use the official Tailwind / CSS custom properties in `src/styles/tailwind.css`:
- **Crisp White Base (`--background`)**: `#FFFFFF` (Subtle surface `--muted`: `#F8FAFC`)
- **Deep Indigo / Navy (`--indigo`)**: `#1B2A4A`
- **Warm Amber Primary (`--primary`)**: `#D97706` / `#F59E0B`
- **Highlight Gold (`--gold`)**: `#F59E0B` / `#FBBF24`
- **Slate Ink (`--foreground`)**: `#0F172A`
- **Clean Hairline Border (`--border`)**: `#E2E8F0`

Do not introduce off-brand neon colors or heavy cream backgrounds.

## 2. Executive Multi-Page Architecture
- Keep pages focused and scannable (inspired by high-trust product sites like `secvault.rakshachakra.com`):
  - `/` — Landing overview (Hero, Research Metrics, Architecture, Route Hub)
  - `/worlds` — Full-bleed **Knowledge Worlds** slide showcase + 3-step methodology
  - `/schools` — NEP 2020 alignment & school partnership
  - `/about` — Founder's Story
  - `/waitlist` — Early-access waitlist (`POST /api/waitlist`)
- Do **not** embed gameplay/player HUDs (`XP`, `Streaks`, `Enter World` game lobbies) into the public showcase navigation.

## 3. Knowledge Worlds Slide Standard
- Present the 6 Knowledge Worlds as **full-bleed interactive slides** where each world's biome theme acts as the full slide background (`WorldsPreview.tsx`), never as a cluttered grid of small cards.
- Use **one unified slide navigation bar** (the bottom 6-world selector strip + keyboard arrows + auto-scroll) rather than duplicate arrow controls.
- Use **evocative biome themes** rather than specific real-world place names to avoid trademark or geographic disputes:
  1. **Observatory of Aryabhata** — *High-Altitude Starry Sky*
  2. **Forest of Ayurveda** — *Tropical Herb Forest*
  3. **Valley of Yoga** — *Serene River Valley*
  4. **Kingdom of Stories** — *Heritage Story Courtyard*
  5. **Garden of Ecology** — *Ancient Sacred Grove*
  6. **Temple of Arts** — *Classical Stone Courtyard*

## 4. Imagery & Iconography Rules
- **No AI-looking thumbnails or generic stock screenshots** on cards.
- Use clean `lucide-react` vector icons and pure typographic/gradient theme backgrounds unless authentic, high-resolution, properly licensed regional photography is explicitly approved.
- Keep `public/assets/images/` lean; avoid unreferenced duplicates.

## 5. Child Safety & Privacy (DPDP Act 2023)
- Zero third-party analytics or tracking scripts.
- Collect minimum data on `/waitlist`; require verifiable parental consent for any under-18 learner accounts.
