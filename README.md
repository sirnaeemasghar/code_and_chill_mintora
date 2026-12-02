# Mintora

This local preview uses the published Mintora frontend bundles, including the original styles, animations, and demo data. The browser build lives in `public/mintora`. The preview runs locally and banking actions use demo data stored in the browser.

Start the preview with Node.js 20 or newer.

```sh
npm run dev
```

Open [Mintora](http://127.0.0.1:4173/mintora/). The account menu includes Sign out. The sign-in screen shows the demo credentials.

Run `npm run check` to validate the server, frontend bundles, and required assets.

The GitHub Pages workflow checks and publishes the static preview from `main`.
Run `npm run build:pages` to generate the same preview in `dist/` locally.
Set `PAGES_BASE_PATH` when hosting under a different path.
