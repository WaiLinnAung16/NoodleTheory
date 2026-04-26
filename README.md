# Noodle Theory

A one-page marketing site for **Noodle Theory**—a late-night, Japanese-style ramen bar concept in Sanchaung, Yangon—built with the App Router, responsive layout, and a static menu, hours, and contact block.

## Tech stack

- [Next.js](https://nextjs.org/) 16 (App Router, Turbopack in dev)
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [shadcn/ui](https://ui.shadcn.com/) + [Radix UI](https://www.radix-ui.com/) primitives, [Lucide](https://lucide.dev/) icons
- [next-themes](https://github.com/pacocoursey/next-themes) for theming in the app shell (landing uses a fixed warm palette)

## Prerequisites

- [Node.js](https://nodejs.org/) 20+ (recommended for current Next.js releases)
- [pnpm](https://pnpm.io/), [npm](https://www.npmjs.com/), or [Yarn](https://yarnpkg.com/) for installing dependencies

## Getting started

```bash
# install dependencies
npm install

# development server (http://localhost:3000)
npm run dev

# production build
npm run build
npm start
```

## Scripts

| Script              | Description                      |
| ------------------- | -------------------------------- |
| `npm run dev`       | Dev server with `--turbopack`    |
| `npm run build`     | Production `next build`          |
| `npm start`         | Run the production build         |
| `npm run lint`      | ESLint                           |
| `npm run format`    | Prettier for `*.ts` / `*.tsx`    |
| `npm run typecheck` | `tsc --noEmit` (no build output) |

## Project layout (high level)

- `app/` — App Router entry: `layout.tsx` (fonts, `ThemeProvider`), `page.tsx` (metadata, landing)
- `components/landing/landing-content.tsx` — Main landing sections (hero, menu, location, contact, mobile nav)
- `lib/menu-data.ts` — Menu items, prices in MMK, and image URLs
- `components/ui/` — shadcn-style UI (e.g. `button`)

## Customizing content

- **Page title & SEO** — `app/page.tsx` (`metadata` and Open Graph)
- **Address, phone, map embed, hero image** — constants at the top of `components/landing/landing-content.tsx`
- **Menu** — `lib/menu-data.ts` (`MenuItem` type and `menuItems` array)

Images default to [Unsplash](https://unsplash.com/) URLs; replace with your own assets or a CDN as needed.
