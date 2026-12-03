# Mintora

[![Live Preview](https://img.shields.io/badge/Live_Preview-Visit_Website-2ea44f?style=for-the-badge)](https://sirnaeemasghar.github.io/code_and_chill_mintora/)

## Credits & Disclaimer

**This is not my original design.** I wrote my own recreation code for Mintora as a learning and showcase project, using the original Code and Chill preview as a reference. The original design and product belong to Code and Chill. This repository also includes published frontend bundles as described below; I do not claim authorship of those third-party components.

> **Disclaimer:** I am **not** the original creator of Mintora. I saw this design, liked it, and recreated this frontend preview for learning and showcase purposes. All original design and product rights belong to the original creators—no copyright infringement is intended.

- **Original Creators / Full Source Code:** Full credit goes to **Code and Chill**. If you want to purchase the complete original source code, please visit their official website: [https://codeandchill.store/](https://codeandchill.store/).
- **This Repository:** If this recreation looks good or suits your needs, feel free to download the source code from this GitHub repository—and if you find it helpful, please hit the **Star** button!

---

## Local Preview

This local preview uses the published Mintora frontend bundles, including the original styles, animations, and demo data. The browser build lives in `public/mintora`. The preview runs locally and banking actions use demo data stored in the browser.

Start the preview with Node.js 20 or newer:

```sh
npm run dev
```

Open [Mintora](http://127.0.0.1:4173/mintora/). The account menu includes **Sign out**, and the sign-in screen shows the demo credentials.

Run `npm run check` to validate the server, frontend bundles, and required assets.

## GitHub Pages

The GitHub Pages workflow checks and publishes the static preview from `main`.
Run `npm run build:pages` to generate the same preview in `dist/` locally.
Set `PAGES_BASE_PATH` when hosting under a different path.
