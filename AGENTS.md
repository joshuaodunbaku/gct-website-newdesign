# Project notes

This is a React 19 + Vite SPA written in plain JavaScript (JSX). No Next.js,
no TypeScript. See README.md for the stack and structure.

- Dev server: `npm run dev` (Vite)
- Build: `npm run build` (vite build)
- Lint: `npm run lint` · Tests: `npm test` (Vitest)
- The `@` import alias maps to `src/` (configured in `vite.config.js`).
- Design tokens and component styles live in `src/styles/global.css`;
  Bootstrap is used for grid/utilities only.
