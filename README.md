# Biswarup.me

Personal portfolio website for Biswarup Chatterjee, built with React, TypeScript, Vite, and Material UI.

## Scripts

- `npm run dev` starts the local development server.
- `npm run build` creates a production build.
- `npm run lint` runs ESLint.
- `npm test` runs the Vitest test suite.
- `npm run preview` previews the production build locally.

## Stack

- React 19
- TypeScript
- Vite
- Material UI
- React Router

## Local Setup

```sh
npm install
npm run dev
```

## Editing content

Content lives in `src/content`: profile, page texts, experience, projects and
technologies. (The contact email is in `src/data/profile.ts`.) Edit the JSON
files directly, or online with [Pages CMS](https://app.pagescms.org), which is
configured in `.pages.yml` and saves each change as a commit.

To update the CV, replace the PDF in `src/assets/cv`. Its preview image is
generated before every dev start, build and test run.
