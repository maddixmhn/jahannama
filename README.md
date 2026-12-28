# WebStruct Dark
## Live Demo

**https://soudaye-parvaz.vercel.app**

# React + TypeScript + Vite

[فارسی](README.fa.md) · Demo: [dark](https://maddixmhn-rhaegal.vercel.app) · [blue](https://maddixmhn-viserion.vercel.app)

A bilingual (Persian and English) website template with a dark theme, built with React 19, TypeScript, Tailwind CSS, GSAP and shadcn/ui.

## What it has

- Persian and English, with right-to-left and left-to-right layouts
- Dark and light mode
- Scroll animations with GSAP
- More than 40 shadcn/ui components in `src/components/ui`
- An RSS news section

## Quick start

```bash
git clone https://github.com/maddixmhn/jahannama && cd jahannama
npm install --legacy-peer-deps
npm run dev       # development server
npm run build     # production build in dist/
```

## Structure

```text
src/components/   reusable parts, with shadcn/ui in ui/
src/context/      React context providers
src/hooks/        React hooks
src/lib/          utilities and RSS
src/sections/     page sections
public/images/    images
```

Colours and fonts are in `tailwind.config.js`. To publish, import the repository in Vercel; `vercel.json` is ready.

## Licence

[MIT](LICENSE)
