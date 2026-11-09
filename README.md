# Adaeze Africa Group website

React 18 + Vite + React Router. Built from the design handoff "Adaeze Africa Redesign" (Classic layout, Heritage Crimson).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```

## Before launch
1. **Photos**: put files in `public/images/` and set `src` and `alt` for each slot in `src/photos.js`. Empty slots show the labelled placeholder.
2. **Contact form**: set `VITE_FORM_ENDPOINT` (for example a Formspree form URL; any endpoint that accepts a JSON POST works). Until it is set, the form opens a prefilled email to info@adaezeafrica.com.
3. **Instagram**: set `VITE_INSTAGRAM_URL`. The footer hides the link until it is set.
4. **Logo**: ask the client for an SVG or a high-resolution transparent PNG.

See `.env.example`. Site constants are in `src/config.js`.

## Deploy
SPA rewrites are included for Vercel (`vercel.json`) and Netlify (`public/_redirects`). Set the env vars in the host dashboard.
