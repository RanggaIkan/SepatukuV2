# SEPATUku V2 — Editorial Footwear & Private Vault

[![CI](https://github.com/RanggaIkan/SepatukuV2/actions/workflows/ci.yml/badge.svg)](https://github.com/RanggaIkan/SepatukuV2/actions/workflows/ci.yml)

**SEPATUku V2** is a lightweight, 100% client-side luxury footwear e-commerce Single-Page Application (SPA) inspired by Porto cordwainery and Milan editorial design (`#F9F8F6` alabaster, `#111315` obsidian, `#964400` / `#E8DCC4` warm accents).

## Highlights & Architecture

- **100% Client-Side SPA:** Built with React 19, TypeScript, Vite 6, Tailwind CSS 4, and React Router 7—zero backend server required.
- **Direct-Route SPA Rewrites (`vercel.json`):** Configured so direct browser visits and refreshes on `/vault`, `/new-drops`, `/silhouettes`, `/craftsmanship`, `/archive`, `/purchase`, `/auth`, `/dashboard`, and `/confirmation` resolve cleanly to `index.html` (`200 OK`).
- **Persistent Client State (`localStorage`):** Safe, versioned JSON persistence (`src/utils/storage.ts`) across:
  - `sepatuku_v2_cart_v1` — Atelier Reserve bag with line-item merging by `{ product, size, colorway }`, live quantities, and 21% Vault Member allocation math.
  - `sepatuku_v2_favorites_v1` — Saved silhouette wishlist synced with Collector Dashboard.
  - `sepatuku_v2_orders_v1` — Minted allocation passes (serial numbers strictly bounded `001–500`) and itemized cryptographic receipts.
  - `sepatuku_v2_vip_v1` — VIP key, re-edition, and private salon consultation registrations.
  - `sepatuku_v2_auth_v1` — Collector session and customizable fit profile (`EU size`, width, shipping coordinates).
- **Optimized WebP Visual Assets:** Studio, editorial, and workshop photography stored in `assets/images/*.webp` (~1.6 MB total across 17 images) with `loading="lazy"` and `decoding="async"` on below-the-fold media.

## Project Structure

```text
assets/images/             Optimized WebP product, salon, and workshop photography
src/
  components/              Navbar (mobile drawer, search, notifications), CartDrawer, modals, Footer
  context/                 Persistent AuthContext & ShopContext
  data/                    Product catalog, silhouette series, and permanent archive data
  pages/                   VaultSale, NewDrops, Silhouettes, Craftsmanship, Archive, PDP, Auth, Receipt, Dashboard
  test/                    Vitest + React Testing Library unit and integration tests
  types/                   Strict TypeScript interfaces
  utils/                   Pure catalog/cart helpers and safe localStorage wrappers
vercel.json                Vercel SPA rewrite configuration
```

## Local Development & Verification

**Prerequisites:** Node.js 20+ and npm. No `.env` secrets are required.

```bash
# Install dependencies cleanly
npm ci

# Start local dev server (http://localhost:3000)
npm run dev

# Run strict TypeScript check
npx tsc --noEmit

# Run automated Vitest + React Testing Library suite
npm test

# Create production bundle in dist/
npm run build
```

## Live Demo

[sepatuku-v2.vercel.app](https://sepatuku-v2.vercel.app)
