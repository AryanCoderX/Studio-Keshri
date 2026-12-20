# Studio Keshri

**Thoughtful photography, a personal approach, and a little Bhagalpur warmth in every frame.**

Established in 1965, Studio Keshri is a photography studio based in Bhagalpur, Bihar. This repository contains the studio website: a visual portfolio, service information, studio story, and direct ways to enquire or book a session.

## The website

- **Home** — studio introduction, featured work, gallery collections, client stories, location, and booking details.
- **Gallery collections** — Family, Couples, Portrait, and additional portfolio collections.
- **Services** — wedding, pre-wedding, and post-wedding photography.
- **The studio** — meet founder and lead photographer Raghunandan Prasad Keshri.
- **Contact** — call, email, find the studio, or start a WhatsApp conversation.

### Get in touch

- **Phone / WhatsApp:** [+91 99348 24640](https://wa.me/919934824640)
- **Email:** [hello@studiokeshri.in](mailto:hello@studiokeshri.in)
- **Location:** Bhagalpur, Bihar, India

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Vite will print the local address in the terminal. To create and preview a production build:

```bash
npm run build
npm run preview
```

## Built with

React, Vite, React Router, and CSS. The site uses a responsive layout, photography galleries, and lightweight interaction and reveal effects.

## Project structure

```text
src/
├── components/   # Shared navigation, footer, gallery, and interaction components
├── data/         # Studio location and gallery data
├── pages/        # Home, gallery, services, studio, and contact pages
├── styles/       # Global styles and page-specific styles
└── assets/       # Photography and other local assets
```

Gallery images are organized under `src/assets/Photos/` by collection. The gallery reads from those folders so the portfolio can be updated alongside its image files.
