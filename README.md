# Best Tile · Raleigh 3D Virtual Warehouse

Polished prototype of a regional operations web app for Best Tile’s Raleigh branch. The default view is a full-bleed, 360° WebGL warehouse you can orbit, pan, zoom, and click into on desktop or mobile. Companion tabs cover regional transfers, dye-lot exceptions, and branch KPIs.

All inventory, dye lots, POs, and KPIs are **clearly labeled sample / placeholder data**.

## Local development

```bash
npm install
npm run dev
```

Then open the URL Vite prints (typically `http://localhost:5173/Best-Tile-3D-warehouse/`).

```bash
npm run build
npm run preview
```

## GitHub Pages (one-click)

This repo is already configured for project Pages:

- Vite `base` is `/Best-Tile-3D-warehouse/`
- `.github/workflows/deploy.yml` builds on push to `main` and deploys with `actions/upload-pages-artifact` + `actions/deploy-pages`

Enable Pages once:

1. Open the GitHub repository
2. Go to **Settings → Pages**
3. Set **Source** to **GitHub Actions**

After the workflow succeeds, the app is served at:

`https://<owner>.github.io/Best-Tile-3D-warehouse/`

## What’s inside

- React + TypeScript + Vite + Tailwind CSS
- Three.js via `@react-three/fiber` and `@react-three/drei`
- 3D Warehouse hero view with stock / turnover / lots lenses
- Regional Transfers, Dye-Lot & Remnants, and Branch Pulse tabs
