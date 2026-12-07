# Bharath JnanaYatra — Design & Content Rulebook

This rulebook defines the visual, architectural, and content standards for **Bharath JnanaYatra**.

## 1. Brand Color System (Heritage Palette)
Always use the official Tailwind / CSS custom properties in `src/styles/tailwind.css`:
- **Cream Base (`--background`)**: `#FEFAE0`
- **Deep Indigo (`--indigo`)**: `#264653`
- **Saffron Primary (`--primary`)**: `#FF6B35`
- **Forest Secondary (`--secondary`)**: `#2D6A4F`
- **Warm Gold (`--gold`)**: `#F4A261`
- **Ink Foreground (`--foreground`)**: `#1C1410`

Do not introduce off-brand neon colors or cold generic blues.

## 2. Executive Multi-Page Architecture
- Keep pages focused and scannable (inspired by high-trust product sites like `secvault.rakshachakra.com`):
  - `/` — Landing overview (Hero, Research Metrics, Architecture, Route Hub)
  - `/worlds` — Full-bleed **Knowledge Worlds** slide showcase + 3-step methodology
  - `/schools` — NEP 2020 alignment & school partnership
  - `/about` — Founder's Story
  - `/waitlist` — Early-access waitlist (`POST /api/waitlist`)
- Do **not** embed gameplay/player HUDs (`XP`, `Streaks`, `Enter World` game lobbies) into the public showcase navigation.

## 3. Knowledge Worlds Slide Standard
- Present the 6 Knowledge Worlds as **full-bleed interactive slides** where each world's regional theme acts as the full slide background (`WorldsPreview.tsx`), never as a cluttered grid of small cards.
- Every world must be anchored in a real Indian cultural region:
  1. **Observatory of Aryabhata** — *Hanle, Leh-Ladakh*
  2. **Forest of Ayurveda** — *Kerala & Western Ghats*
  3. **Valley of Yoga** — *Rishikesh, Uttarakhand*
  4. **Kingdom of Stories** — *Varanasi & Deccan Courtyards*
  5. **Garden of Ecology** — *Mawphlang Sacred Groves, Meghalaya*
  6. **Temple of Arts** — *Thanjavur & Hampi*

## 4. Imagery & Iconography Rules
- **No AI-looking thumbnails or generic stock screenshots** on cards.
- Use clean `lucide-react` vector icons and pure typographic/gradient theme backgrounds unless authentic, high-resolution, properly licensed regional photography is explicitly approved.
- Keep `public/assets/images/` lean; avoid unreferenced duplicates.

## 5. Child Safety & Privacy (DPDP Act 2023)
- Zero third-party analytics or tracking scripts.
- Collect minimum data on `/waitlist`; require verifiable parental consent for any under-18 learner accounts.
