# Blackbuck Courier Services

Next.js 15 (App Router, TypeScript, Tailwind CSS) landing page for Blackbuck Courier Services.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

- `npm run dev` – start the local development server
- `npm run build` – build the production bundle
- `npm run start` – serve the production build
- `npm run lint` – run ESLint (`next lint`)

## Customisation

- **Phone number, WhatsApp number & business details**: Edit `SITE` in `lib/site.ts` (`phoneDisplay`, `phoneHref`, `whatsappNumber`, `whatsappHref`, `businessName`, `legalName`).
- **Brand colours & theme tokens**: Edit the CSS variables under `:root`, `@media (prefers-color-scheme: dark)`, and `:root[data-theme="dark"]` at the top of `app/globals.css` (`--red`, `--dark`, `--dark2`, `--paper`, `--grid`, `--ink`, `--muted`, `--card`).
- **Copy, services, steps, reviews & FAQs**: Edit the typed arrays in `lib/data.ts`.
- **Fonts**: Configured via `next/font/google` (`Barlow_Condensed` and `Barlow`) in `app/layout.tsx` and exposed as `--head` and `--body`.
- **Images**: The brand icon uses the inline SVG component `components/CubeIcon.tsx`. If you add photos or a raster logo later, place them in `public/` and render them with `next/image`.

## Deploy to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [https://vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects Next.js (`npm run build`). Leave the default build settings and click **Deploy**.
4. Or deploy directly from the CLI:

```bash
npx vercel
```
