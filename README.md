# Sahil Litt — Portfolio

Personal portfolio built with React, Vite, and a lazy-loaded interactive React Three Fiber desk.

## Run locally

```sh
npm ci
npm run dev
```

## Verify

```sh
npm run lint
npm run build
npm test
```

Browser tests use installed Microsoft Edge on Windows and Playwright Chromium elsewhere. On non-Windows machines, first run `npx playwright install chromium`. Tests intercept EmailJS requests; they never send email.

For screenshots, run the dev server on port 5175, then `node scripts/capture.mjs`. Screenshots are saved to the ignored `artifacts/` directory.

## Content

- Project entries: `src/data/projects.js`
- Experience and education: `src/pages/About.jsx`
- Shared style tokens: `src/index.css`
- Downloadable resume: `public/sahil-litt-resume.pdf`
- Design intent: `PRODUCT.md` and `DESIGN.md`

Game of Liars deliberately has no live link. Souvenote has no invented screenshot or public repository link.

## Contact form

Configure `VITE_APP_EMAILJS_PUBLIC_KEY`, `VITE_APP_EMAILJS_SERVICE_ID`, and `VITE_APP_EMAILJS_TEMPLATE_ID` in Vercel or a local `.env`. These are public browser configuration values; never add private API credentials. Without them, the page offers direct email instead. Check the EmailJS template recipient and reply-to configuration when changing email addresses.

## 3D and accessibility

The desk loads only on the homepage. It is opt-in on small screens and static with reduced motion. Drag to inspect the objects, or use the labeled HTML buttons to select content with a keyboard. Reset view restores the camera; Use still image exits 3D. Rendering is demand-driven with no idle animation. WebGL failures fall back to a captured still. The content, resume, and navigation work independently of 3D.

## Deployment

Vercel builds from GitHub `main`. Existing `/projects`, `/about`, and `/contact` routes are preserved. The old model assets remain in Git history/source but are not imported or shipped in the application bundle. Self-hosted fonts include their OFL licenses.

## Desk redesign
The homepage uses a locally modeled React Three Fiber desk. Select the laptop, notebook or note, or use the accessible controls below it. Drag to inspect; Reset view restores the camera. Mobile can enable 3D; reduced motion and WebGL failure retain a still image and full HTML navigation.

Laptop photo source: [Shavershian Fitness — Zyzz](https://shavershianfitness.com/pages/zyzz), [original photograph](https://cdn.shopify.com/s/files/1/0054/3067/3490/files/Zyzz-and-Turtle-at-a-festival_1.jpg). Used as the user-requested Zyzz sticker. Photo remains credited to its original source; no ownership claimed.
