# WedLuk — Coming Soon Page

Static "Coming Soon" landing page for WedLuk. No build step required — just static HTML/CSS/JS, deployable anywhere (Netlify, Vercel, GitHub Pages, S3, etc.).

## Contents

- `index.html` — landing page markup
- `styles.css` — styling (Google Fonts: Playfair Display + Inter)
- `script.js` — email notify form validation and success messaging after submission.
- The notify form posts to Web3Forms and returns to the page after a successful submission. It requires a Web3Forms access key configured in `index.html`.

## Local preview

```bash
npx serve .
# or
python -m http.server 8080
```

Then open http://localhost:8080.

## Deploy

Drag the folder onto Netlify Drop, or connect the repo to Vercel/Netlify/GitHub Pages — no configuration needed.
