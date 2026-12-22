# Wolbert Systems (`WS`) — Launch Site & 5-Question Workflow Audit

Zero-dependency static site (`index.html`, `tokens.css`, `styles.css`, `app.js`) built from frozen W3C DTCG OKLCH tokens (`tokens.dtcg.json`) and verified with `house-ui-craft` 10/10 headless Chrome mechanical locks.

## Preview Locally
```bash
python3 serve_local.py 8797
# Open http://127.0.0.1:8797/
```

## Deploy (Static — Cloudflare Pages / Netlify / GitHub Pages)
Deploy the repository root directly (zero build step required). Once `wolbertsystems.com` and `wolbertsystems.ca` are registered, point DNS to Cloudflare Pages and configure `hello@wolbertsystems.com` email routing (plus optional Formspree/Web3Forms webhook in `app.js`).
