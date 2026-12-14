# Metal Beasts

A personal wall of records. The site is **expository only** — no shop, no cart, no accounts, no API: albums are presented as spinning discs with their credits, a sleeve photo and short notes about why each one matters. It is a plain static site, hosted on GitHub Pages.

The home page opens on a reel of records drifting along a diagonal; the centre disc spins slowly, with its title, credits and two personal takes around it. Arrow keys, a swipe, the corner controls or a click on a neighbouring disc move the reel; a click on the centre disc opens the record. Below the reel: the rest of the collection and the records that are always spinning.

## Run it

```sh
bun install
bun run dev        # http://localhost:5367 (Vite)
bun run build      # dist/ (the script copies index.html to 404.html for deep links)
bun run typecheck
```

## Edit it

- **`src/data.ts` holds every string, album and note.** Start there.
  - `STUDIO`, `NAV`, `INDEX_MENU`: name, contact, nav and Index menu.
  - `ALBUMS`: title, artist, year, label, country, genres, `hook` (one line), `story` (longer notes), `takes` (two short ones), cover/sleeve art and how the title prints on the disc (`print`). `FEATURED` orders the home-page reel.
  - `GENRES`, `DECADES`, `ARTISTS` are derived from `ALBUMS` — the filter chips and selects follow the collection automatically.
  - `HOME`, `FOOTER`: the rest of the copy.
  - The eight records shipped here are **real albums with real metadata used as placeholders**; the `hook`/`story`/`takes` texts are stand-ins. Replace the list with your own collection when ready.
- **Photos all go through one constant, `IMAGES`, in `src/data.ts`.** The files in `public/images/` are generated placeholders. Swap the files, or point entries at your own covers and sleeve shots. Discs are drawn in CSS from the cover, so new art updates them all.
- **Tokens** (colours, type, radii, shadows, motion) are under `@theme` in `src/styles.css`, with the disc and reel geometry below them. The reel's slot positions per breakpoint are at the top of `src/components/DiscStage.tsx`.
- **Components** are in `src/components/`, **pages** in `src/pages/`, routes in `src/App.tsx` (react-router).

## Deploy (GitHub Pages)

`bun run build` produces a plain `dist/` folder: `dist/index.html` plus `dist/404.html` (an identical copy, so deep links like `/albums/paranoid` load the app instead of a GitHub 404). Assets use relative paths, so the site works from a project sub-path (`https://<user>.github.io/my_bands/`) or a custom domain without changes.

Point Pages at the `dist/` folder (or a GitHub Actions build of `bun run build`) and publish.

Everything on the site belongs to its owner; the placeholder records are named in `src/data.ts`.