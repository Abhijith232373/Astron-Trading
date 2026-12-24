# Astron Trading Co — Corporate Website

Corporate frontend for **Astron Trading Co** (Hyderabad, India), built with React, Vite, Tailwind CSS, and React Router from the Stitch design system.

## Tech Stack
- React 19 (JSX)
- Vite 8
- Tailwind CSS 3 + `@tailwindcss/forms`
- React Router DOM

## Project Structure
```text
frontend/
├── src/
│   ├── app/                      # App.jsx, routes.jsx
│   ├── assets/                   # Local images & asset manifest (assets.js)
│   ├── components/               # Shared UI (Navbar, Footer, EnquiryStrip, PageMeta)
│   ├── features/
│   │   ├── home/                 # Home page & sections
│   │   ├── sea-aquatic-foods/    # Sea & Aquatic Foods catalog page
│   │   ├── horticultural-products/ # Horticultural Products catalog page
│   │   └── not-found/            # 404 page
│   └── lib/                      # Mock API (api.js)
```

## Getting Started
```bash
cd frontend
npm install
npm run dev
```

## Build & Lint
```bash
cd frontend
npm run lint
npm run build
```
