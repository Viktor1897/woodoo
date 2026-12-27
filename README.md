# SIMPLE Barbershop

React and TypeScript starter with the Next.js App Router and CSS Modules.

Use Node.js 24 and npm. Run `npm ci` to install dependencies and `npm run dev`
to start the development server. Run `npm run lint`, `npm run typecheck`, and
`npm run build` to verify the site. The production build writes static files to
`out/`.

Every push to `poc_beton` is checked, built and published to GitHub Pages by
`.github/workflows/deploy-pages.yml`. The site is served from a folder there, so
the workflow sets `NEXT_PUBLIC_BASE_PATH`. Use `SiteImage` instead of
`next/image`: it adds that folder to image paths.

The homepage lives in `src/app/page.tsx`. Site metadata lives in
`src/app/layout.tsx`. The original favicon set, manifest, and social preview
image keep their public URLs. Additional original photos can be recovered from
`assets/images/` at Git revision `c9e621a`.

The [design system preview](http://localhost:3000/design-system) is available
with `npm run dev` and shows section, card, heading, and action examples.
Edit `src/styles/tokens.css` to change shared
colors, fonts, and spacing. Import primitives from `@/components/ui` and use CSS
Modules for page-specific composition. See [AGENTS.md](AGENTS.md) for the rules
that apply to frontend changes.
