# Shafira's CV website

React + Vite. All content lives in `src/data.js` – edit it there, nothing else needs to change.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs ./dist
```

## Deploy (free)
Push this folder to a GitHub repo, then pick one:

**Render (static site)** – New + > Static Site > connect the repo
- Build command: `npm install && npm run build`
- Publish directory: `dist`

**Vercel / Netlify / Cloudflare Pages** – import the repo; the Vite preset is detected automatically
(build `npm run build`, output `dist`).

## Add Banting Raket details
In `src/data.js`, edit the first item in `projects`: improve `text` and set `url` to the live link.
