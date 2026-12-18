# Orioro Website

The Orioro website, built with React, Vite and Tailwind CSS.

## Requirements

- [Node.js](https://nodejs.org/) (a recent LTS version)
- npm (comes with Node.js) or [Yarn](https://yarnpkg.com/)

## Getting started

| Task | npm | Yarn |
|---|---|---|
| Install dependencies | `npm install` | `yarn` |
| Start the dev server (hot reload) | `npm run dev` | `yarn dev` |
| Build for production | `npm run build` | `yarn build` |
| Preview the production build | `npm run preview` | `yarn preview` |
| Lint the code | `npm run lint` | `yarn lint` |

- **Dev server:** opens at http://localhost:5173.
  - To view the site on your phone on the same Wi-Fi, run `npm run dev -- --host` or `yarn dev --host`, then open the "Network" URL it prints.
- **Build:** writes the files to `dist/`.
- **Preview:** serves the `dist/` build at http://localhost:4173. Run the build first.

> **Note:** The repo has both `package-lock.json` (npm) and `yarn.lock` (Yarn). Use only one package manager in your copy, or the two lockfiles can install different dependency versions.

## Tech stack

- [React 19](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Motion](https://motion.dev/) for animations
- [React Icons](https://react-icons.github.io/react-icons/)
