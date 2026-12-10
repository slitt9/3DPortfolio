# Editorial portfolio implementation plan
**Goal:** Replace the old 3D environment with a professional portfolio and one deliberate 3D centerpiece.
**Architecture:** Shared navigation, footer, typography, and project data. Lazy-load the sculpture only on the homepage. Contact progressively enhances direct email with configured EmailJS.
**Spec:** PRODUCT.md and DESIGN.md; user approved editorial portfolio with one polished 3D centerpiece.
## Tasks
- [x] Build route and accessibility browser checks; observe failures against existing site.
- [x] Replace shared shell, page styles, project data, and all four pages; add a not-found route and resume download.
- [x] Build the lazy 3D sculpture with mobile, motion, loading, failure, and pause states. Capture its static fallback.
- [x] Check contact validation, pending, success and retry paths using mocked requests, never real email.
- [x] Run production build, lint, browser tests, responsive and visual review; fix findings.
- [ ] Publish tested files through GitHub with a checked base revision and verify Vercel and the live routes.
## Review focus
WebGL unavailable must not break navigation; reduced motion must not download/run the scene; long text must wrap; missing EmailJS configuration must preserve direct email; removed live link must stay absent.
## Execution notes
Work occurs in the existing isolated portfolio checkout on codex/editorial-portfolio, separate from the Expo starter. Keep May 2027 graduation rather than claiming completed education. Use only documented resume claims.
