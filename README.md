# CloudRTech demo portfolio

One main website for CloudRTech with 15 industry demo websites inside it. React + Vite, Tailwind CSS v4, no backend.

## Run it (Windows PowerShell or VS Code terminal)

    cd CloudRTech_Demo_Portfolio
    npm install
    npm run dev          # opens on http://localhost:5173

    npm run build        # dist/         upload this folder to any web server
    npm run build:single # dist-single/  one HTML file you can open by double-clicking

You need Node.js 22 or newer.

## Change things

| To change | Edit |
| --- | --- |
| Your phone, email, WhatsApp, address | `src/data/company.js` |
| Demo names, card text, filters | `src/data/industries.js` |
| Main website | `src/pages/Home.jsx`, `src/pages/main-site.css` |
| One demo | `src/industries/<name>/` (one `.jsx` for content, one `.css` for its look) |
| Pictures | `src/industries/art1.jsx`, `art2.jsx`, or put an `<img>` in the demo |

## How it works

- Addresses are `#hotel`, `#school` and so on, so Nginx or S3 needs no rewrite rules.
- Every form goes through `saveLead()` in `src/lib.jsx`. It saves in the visitor's browser only, and the `#inbox` page lists it.
- To receive real enquiries, change `saveLead()` to POST to your Django REST Framework endpoint.
- Businesses, people, prices and phone numbers in the demos are made up. Payments and bookings are not real.
