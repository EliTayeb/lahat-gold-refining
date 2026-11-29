# Lahat Jewelers – Gold refining guide (aqua regia)

Bilingual (Hebrew / Russian) static site for the factory: purchasing list with supplier SKUs, CAS numbers and a ready
order message, plus a step-by-step aqua-regia refining SOP with a batch calculator and verified YouTube videos.

- `index.html` – page shell
- `js/data.js` – all content (chemicals, equipment, steps, videos, troubleshooting) as `{ he, ru }`
- `js/app.js` – UI strings, rendering, calculator, order-message builder (state in `localStorage`)
- `img/products/` – product photos from the supplier catalog (cs-chemicals.co.il); `img/ghs/` – UN GHS pictograms (public domain)

No build step. Served by GitHub Pages from `main`.
