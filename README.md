# GCTechies — Website

Marketing site for GCTechies, a technology education platform. Built with
React 19, Vite, React Router, Bootstrap 5.3 and custom CSS.

## Stack

- **Framework:** React 19 + JavaScript (JSX)
- **Build tool:** Vite 8
- **Routing:** React Router DOM 7 (lazy-loaded routes)
- **Styling:** Bootstrap 5.3 (grid/utilities) + custom design system in
  `src/styles/global.css` (CSS variables for tokens)
- **Animation:** Motion (Framer Motion) scroll reveals
- **Forms:** React Hook Form + Zod validation
- **SEO:** React Helmet Async
- **Testing:** Vitest

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Scripts

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start the Vite dev server          |
| `npm run build`   | Build for production               |
| `npm run preview` | Preview the production build       |
| `npm run lint`    | Run ESLint                         |
| `npm run format`  | Format with Prettier               |
| `npm test`        | Run Vitest                         |

## Project structure

```
src/
├── app/            # Router, scroll restoration
├── assets/         # Images and icons
├── components/     # Reusable UI (layout, forms, course card, reveal)
├── data/           # Static content (courses, learning path, values…)
├── pages/          # Route-level pages (lazy loaded)
├── schemas/        # Zod validation schemas
├── sections/       # Page-specific sections (home/about/contact)
├── services/       # Form submission layer (swap mock for real API)
├── seo/            # React Helmet SEO component
└── styles/         # global.css — design tokens + component styles
```

## Forms

The contact and newsletter forms validate with Zod and submit through
`src/services/formService.js`. Until `VITE_API_BASE_URL` is set (see
`.env.example`), submissions report that the endpoint is not configured —
no fake success is shown. The contact form accepts `?programme=<name>`
for preselecting a programme of interest.

## Routes

`/` home · `/about` · `/programmes` (catalogue, `?category=` filter) ·
`/programmes/cybersecurity` · `/programmes/:slug` (course details) ·
`/courses` redirects to `/programmes` · `/why-choose-us` · `/contact` ·
`/privacy-policy` · `/terms` · `*` 404
