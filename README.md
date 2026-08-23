# FLOII Contest 2026 — Frontend

A React + Tailwind CSS frontend built from the "bew-dongs" Figma design
(file key `sgkQgpvsyqcXeu7av6pQTW`). This scaffold currently implements the
**Home** page pixel-close to the Figma frame, and wires up routing to the
rest of the transactional flow so the pages connect to one another as you
build them out.

## Stack

- **React 19** + **Vite** — fast dev server & build
- **React Router v6** — client-side routing between flow steps
- **Tailwind CSS v3** — utility-first styling, matched to the Figma design
  tokens (see `tailwind.config.js`)
- **Poppins** (Google Fonts) — matches the typeface used in the Figma file

## Getting started

```bash
npm install
npm run dev       # start local dev server (http://localhost:5173)
npm run build     # production build → dist/
npm run preview   # preview the production build locally
```

## Project structure

```
src/
├── assets/images/       # Image assets (placeholders — see below)
├── components/
│   ├── Header.jsx        # Top-right cart button, links to /keranjang
│   ├── CardGrid.jsx       # Responsive 3-column grid of contest cards
│   ├── ClassCard.jsx      # Single contest card (thumbnail, categories, CTA)
│   └── ComingSoon.jsx     # Placeholder screen for not-yet-built steps
├── data/
│   └── classes.js         # Content for the 6 contest classes shown on Home
├── pages/
│   ├── Home.jsx            # Fully built -- matches the Figma "Home" frame
│   ├── PilihKelas.jsx       # Placeholder -- will match "Pilih Kelas" frame
│   ├── Keranjang.jsx        # Placeholder -- will match "Keranjang" frame
│   ├── DataDiri.jsx         # Placeholder -- will match "Data Diri" frame
│   ├── Pembayaran.jsx       # Placeholder -- will match "Pembayaran" frame
│   └── NotFound.jsx         # Fallback 404 route
├── App.jsx                 # Route definitions
└── main.jsx                 # App entry point + BrowserRouter
```

## Routing / flow

```
/                         Home - browse the 6 contest classes
/pilih-kelas/:classId     Choose category & quantity for a class
/keranjang                Cart summary (from the Header cart icon)
/data-diri                Participant details form
/pembayaran                Payment method selection
```

Each "Pilih Kelas Ini" button on the Home cards already navigates to
`/pilih-kelas/:classId` with the correct class id (e.g. `bucephalandra`,
`tillandsia`, `platycerium`, `aroid`, `aquascape`, `orchid`), so once that
page is built it will automatically receive the right class through
`useParams()`.

## About the images

Every JPEG/PNG referenced in the Figma file has been swapped for a
generated placeholder with the same aspect ratio and a visible
"IMAGE PLACEHOLDER" label, so the layout is accurate even before real
photos are in place:

- `src/assets/images/card-bucephalandra.jpg`
- `src/assets/images/card-tillandsia.jpg`
- `src/assets/images/card-platycerium.jpg`
- `src/assets/images/card-aroid.jpg`
- `src/assets/images/card-aquascape.jpg`
- `src/assets/images/card-orchid.jpg`
- `src/assets/images/hero-background.jpg`

**To use your real images:** just overwrite these files in place (same
filename, any real image) with your local exports from Figma/your camera
roll -- no code changes needed. If you'd rather use different filenames,
update the `import` lines at the top of `src/data/classes.js` (for the
cards) or `src/pages/Home.jsx` (for the hero background).

## Design tokens

Pulled directly from the Figma file and centralized in
`tailwind.config.js`:

| Token | Value | Usage |
|---|---|---|
| `brand.bg` | `#afcea9` | Page background |
| `brand.dark` | `#002720` | Buttons, headings |
| `brand.accent` | `#fbbf24` | Cart button |
| `rounded-card` | `17.441px` | Card corner radius |
| `rounded-thumb` | `8.721px` | Thumbnail / button corner radius |
| `shadow-card` | -- | Card drop shadow |

## Next steps

1. Build out `PilihKelas`, `Keranjang`, `DataDiri`, and `Pembayaran` to
   match their respective Figma frames (metadata for all of them has
   already been read from your file, so this should go quickly).
2. Replace the placeholder images with your real assets.
3. Wire up real state management (cart contents, form data) across the
   flow -- currently each page is a static placeholder with no shared state.
4. Hook up a payment/backend API for the checkout flow.
