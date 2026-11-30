# Sepatuku V2 — Premium Footwear Storefront

Sepatuku V2 is a premium footwear commerce experience with product discovery, detailed product views, shopping flows, and customer account screens. It is built as a responsive single-page application.

## Key Features

- Browse new drops, silhouettes, craftsmanship, and archived collections.
- Product detail views with color, size, and image selection.
- Cart, checkout, and purchase confirmation flows.
- Account and dashboard screens with customer-focused navigation.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Routing:** React Router
- **Styling and UI:** Tailwind CSS 4, Motion, Lucide React
- **Tooling:** npm, TypeScript

## Project Structure

```text
src/
  components/        Store navigation, product, and cart UI
  context/           Shop and authentication state
  data/              Product catalog and content
  pages/              Store and account pages
  types/              Shared TypeScript types
  App.tsx             Routes and storefront shell
.env.example          No environment variables are currently required
package.json          Scripts and dependencies
```

## Local Setup

**Prerequisites:** Node.js 20+ and npm. No environment variables are required for the current local build.

```bash
npm ci
npm run dev
```

Type-check and build for production with `npx tsc --noEmit` and `npm run build`.

## Live Demo

[sepatuku-v2.vercel.app](https://sepatuku-v2.vercel.app)
