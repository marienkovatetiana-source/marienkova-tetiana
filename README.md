# portfolio-system

Portfolio website of Tetiana Marienkova, built on its own design system.
Live: https://marienkova-tetiana.vercel.app

Next.js (App Router), TypeScript, Tailwind CSS v4, Storybook.

## Run

```bash
npm install
npm run dev        # site, http://localhost:3000
npm run storybook  # components and tokens, http://localhost:6006
npm run lint
npm run build      # Storybook and the site
```

The contact form sends mail through Resend and needs `RESEND_API_KEY`.

## Structure

- `src/app/` — pages
- `src/components/` — design system components and their stories
- `src/components/sections/` — page sections; `case/` renders all case studies
- `src/data/cases/` — texts, scenes and timing of the case studies
- `src/app/globals.css` — design tokens
- `public/cases/` — screens of the case studies
- `docs/` — decisions about pages and tokens
