# JP Motors — Authorised Yamaha Dealership

A modern, responsive single-page website for an authorised Yamaha dealer in New Delhi, paired with a Node.js backend that delivers contact-form enquiries straight to WhatsApp.

## Stack

- **Frontend:** Single static `index.html` — Tailwind CSS (via CDN), Inter + Barlow Condensed fonts, vanilla JS hash-router with 7 routes (Home, About, Motorcycles, Scooters, Gallery, Contact, Bike Detail)
- **Backend:** Node 24 + Express + SQLite (better-sqlite3) + Twilio WhatsApp adapter (with `wa.me` fallback)

## Project structure

```
yamaha-bikestore/
├── index.html               ← all 7 pages + JS app
├── assets/                  ← bike imagery (Yamaha India + extracted from PDF)
├── backend/                 ← Express API + SQLite DB
│   ├── server.js
│   ├── db.js
│   ├── seed.js              ← seeds 23 vehicles + full specs
│   ├── whatsapp.js          ← Twilio adapter + wa.me fallback
│   ├── package.json
│   └── README.md            ← backend-specific docs
└── README.md                ← this file
```

## Run locally

### Frontend
```bash
cd yamaha-bikestore
python3 -m http.server 8765
# open http://localhost:8765
```

### Backend
```bash
cd backend
npm install        # one-time
cp .env.example .env
npm run seed       # one-time (or after edits to seed.js)
npm start          # http://localhost:3000
```

## Features

- Hash-routed SPA with 6 main pages + per-bike detail pages (`#/bike/<slug>`)
- 23 vehicles (15 motorcycles, 6 scooters, 2 EVs) with verified Yamaha India prices and full technical specs
- Hero carousel, series-filter tabs, search overlay, image lightbox, mobile drawer
- IntersectionObserver-driven scroll-reveal animations + count-up stats + smooth-scroll
- Sticky bottom-tab nav for mobile (Home / Bikes / Scooters / Contact)
- Contact form posts to `POST /api/enquiries` → WhatsApp via Twilio (or `wa.me` fallback link)
- Fully responsive 375px → 1440px+
- Yamaha brand-aligned design (navy `#0A1A4A` + red `#E60012` accent)

## API endpoints

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/health` | Health check |
| `GET` | `/api/bikes` | All motorcycles |
| `GET` | `/api/scooters` | Scooters + EVs |
| `GET` | `/api/vehicles/:slug` | Vehicle + full specs |
| `POST` | `/api/enquiries` | Submit contact form (rate-limited 20/hr/IP) |
| `GET` | `/api/admin/enquiries` | List submissions (`X-Admin-Token` header) |

See `backend/README.md` for full backend docs and Twilio setup.
