# Blessed Redondo — Engineering with Purpose

A personal software engineering portfolio that pairs an editorial profile with an optional first-person 3D world. It presents selected experience, projects, and technical skills, while letting visitors explore a mountain path and glass observatory.

**Live site:** [portfolioooo-seven-taupe.vercel.app](https://portfolioooo-seven-taupe.vercel.app/)

## What’s inside

- Responsive portfolio pages for profile, experience, selected work, skills, and contact.
- Light and dark themes, saved in the browser and initialized from the visitor’s system preference.
- First-person 3D exploration built with React Three Fiber and Three.js.
- Keyboard, mouse, and touch controls; paper-like field notes; and a main-page return control.
- Resume download and direct email, GitHub, and LinkedIn links.

The site is static and has no API, database, or runtime environment variables. The contact link opens the visitor’s email application.

## Technology

- React 19 and Vite 8
- React Three Fiber and Three.js
- Framer Motion
- Lucide React
- Nginx and Docker for optional containerized hosting

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```powershell
npm ci
npm run dev
```

Open the local URL printed by Vite. To check a production build locally:

```powershell
npm run build
npm run preview
```

Run the linter with:

```powershell
npm run lint
```

## Explore the 3D world

Choose **Enter the experience** on the home page.

- Desktop: use **WASD** or the arrow keys to move; hold **Shift** to sprint.
- Mouse: click and drag to look around.
- Touch: drag to look and use the on-screen directional pad to move.
- Field notes: press **E** near a marker, or tap it on a touch device.
- Return: use **Main page** in the world HUD to leave the full-screen experience.

Movement remains available while a field note is open.

## Project structure

```text
src/
  App.jsx                 Portfolio layout, content, and theme state
  App.css                 Portfolio and experience UI styles
  ExperienceWorld.jsx     3D scene, movement, observatory, and lighting
  WorldExperience.jsx     Lazy-loaded React Three Fiber canvas
  WorldNote.jsx           Paper-style field note panel
  worldLocations.js       World field-note locations and content metadata
  worldTerrain.js         Terrain, path, sky, and mountain geometry
  assets/                 Images used by the portfolio
public/
  Blessed_Redondo_Resume.pdf
  favicon.svg
  icons.svg
```

## Run with Docker

With Docker Desktop running in Linux-container mode:

```powershell
docker compose up --build -d
```

Open [http://localhost:8081](http://localhost:8081). Stop the container with:

```powershell
docker compose down
```

The multi-stage image builds the app with Node.js and serves the generated `dist/` files with Nginx. If port 8081 is already in use, change the host-side port in `docker-compose.yml`.

## Deploy to Vercel

Import the GitHub repository into Vercel. The Vite defaults are:

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- Environment variables: none

Vercel builds and deploys the site on each push to the configured production branch. The Docker configuration is optional and is not required for Vercel.

## Privacy and project notes

Professional healthcare work is described at a high level. Patient information, employer-owned source code, and private system details are not part of this portfolio. The included resume is intentionally published for prospective employers.

When contributing, run `npm run lint` and `npm run build` before submitting changes.
