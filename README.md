# Shyam Prasad — portfolio

A static, dark-only portfolio built with Vite, HTML, CSS and browser JavaScript. No account, API keys or backend required.

## Local development

Use Node 22.12+ and npm. From this directory run `npm ci`, then `npm run dev`. For a production check run `npm run build` followed by `npm run preview`. The static output is in `dist/`. Serve at the domain root and configure the host to return `404.html` for missing pages.

## Editing

- Edit the main content and repository links in `index.html`. Keep `resume.html` in sync.
- Theme variables and responsive styles live in `style.css`. The fonts are bundled locally.
- `portrait.js` draws ASCII from `assets/portrait.txt`. The original selfie is intentionally outside the repository. Only for regenerating the character map, run `node scripts/portrait.mjs` with the original 900×1600 photo in the sibling content folder. New photos require adjusting the subject polygon.
- `main.js` contains the workspace hotspots, fictional radio lines and certificate order. Put new certificate images in `public/certificates/`. The second desk view is AI-edited to obscure screen contents.
- The circuit is a stylised illustration of the [Las Vegas layout](https://www.f1-fansite.com/f1-circuits/las-vegas-strip-circuit-layout-records/). The jump-smash graphic is an AI-generated illustration using a [Lee Chong Wei action photo](https://commons.wikimedia.org/wiki/File:Yonex_IFB_2013_-_Quarterfinal_-_Lee_Chong_Wei_vs_Boonsak_Ponsana_12.jpg) as a pose reference.
- Before public release, review the internship descriptions, email, certificate images and third-party artwork credits. The source PDFs and full photo collection are not part of the build.
