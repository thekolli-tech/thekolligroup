# THEKOLLI Technologies — Website Rebuild: Day 1 Architecture & Plan

## 1. Repository & Stack Inventory
- **Framework**: Next.js `16.4.4` (App Router, Turbopack, Cache Components, Partial Prefetching)
- **Runtime / Language**: React `19.3.0`, TypeScript `5`
- **Styling**: Tailwind CSS `4` (`@tailwindcss/turbopack`), CSS Custom Properties
- **Typography**: `Bricolage Grotesque` (Display), `Instrument Sans` (Body), `IBM Plex Mono` (Technical / Mono)
- **Package Manager**: `pnpm@12.8.1`
- **Preserved Backend & Workspace**: `/app/**` and `/api/**` routes, Prisma schema (`prisma/schema.prisma`), and Vercel/domain configs remain untouched.

---

## 2. Brand & Design System Tokens
- **Primary Brand Colour (Burgundy / Vermilion)**: `--burgundy: #8E1B22` / `--vermilion: #A52E27`
- **Secondary Accent (Metallic Gold / Sandalwood)**: `--gold: #C5963E` / `--sandalwood: #B77A50`
- **Primary Background (Ivory White)**: `--ivory: #F8F4EC`
- **Supporting Contrast (Deep Walnut)**: `--walnut: #342722`
- **Master Logo Asset**: [`public/brand/thekolli-logo.png`](../public/brand/thekolli-logo.png) rendered via [`src/components/brand/BrandLogo.tsx`](../src/components/brand/BrandLogo.tsx) with preserved aspect ratio (`object-contain`), `mix-blend-multiply` on Ivory, and a gold-bordered Ivory plate on Deep Walnut.

---

## 3. Information Architecture (9 Core Routes)
1. **Home** (`/`) — Architectural Hero, 3 Core Divisions, Hybrid Business Model (Products vs. Services), Engineering Approach, Global Clocks, Contact CTA.
2. **About** (`/about`) — Company overview, hybrid model, founder Charan Teja Kolli.
3. **Enterprise Software** (`/enterprise-software`) — Division 01.
4. **Artificial Intelligence** (`/artificial-intelligence`) — Division 02.
5. **Cybersecurity** (`/cybersecurity`) — Division 03.
6. **Products** (`/products`) — Proprietary products (`TK Business Suite`), kept strictly distinct from divisions.
7. **Services** (`/services`) — Bespoke engineering and advisory across the 3 divisions.
8. **Insights** (`/insights`) — Architectural notes and engineering perspectives.
9. **Contact** (`/contact`) — Direct inquiry form and verified contact channels (`thekolli.in@gmail.com`, `+91 6366850605`).

*(Legacy routes `/company`, `/engineering`, `/innovation`, `/careers`, `/privacy`, `/terms` remain active so existing links do not break.)*

---

## 4. Multi-Day Roadmap
- **Day 1 (Completed)**: Repository audit, design system & tokens, burgundy-and-gold K logo integration, shared Header/Menu/Footer, homepage architectural direction, 9-route scaffolding, build & lint verification.
- **Day 2 (Recommended Next)**: Deepen the three division pages (`/enterprise-software`, `/artificial-intelligence`, `/cybersecurity`) and `/services` with architectural diagrams, detailed technical engagement models, and responsive visual QA across desktop and mobile.
- **Day 3**: Deepen `/products` (TK Business Suite) and `/insights` editorial reading experience, wire `/contact` form to a verified server/email endpoint if desired, and run final pre-deployment QA.
