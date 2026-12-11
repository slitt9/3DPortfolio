# Research desk implementation plan

**Goal:** Replace the detached monogram and generic homepage with a personal, explorable desk.
**Architecture:** A demand-rendered React Three Fiber scene drives accessible HTML content. Laptop, notebook and note select work, markets and background. Standard navigation remains available. Mobile and reduced-motion users receive a static scene with the same HTML controls; mobile can enable 3D.
**Tech stack:** Existing React, Three, R3F and Drei. No new dependencies.
**Design:** User approved the desk with soccer-ball and Zyzz photo stickers on the laptop. No separate sport/training props or section. Warm desk surface, dark green notebook, metal laptop; compact sans-serif introduction. No fake prices, returns, holdings, research papers or new biography claims. Remove repeated diagonal arrows.

- [x] Build a detailed laptop, notebook and personal note; locally source the photo with attribution.
- [x] Replace homepage with scene-driven work/interests/background panels and direct links. Preserve all project content and Game of Liars live-link restriction.
- [x] Add responsive fallback, keyboard controls, reset, reduced-motion and WebGL recovery.
- [x] Update meaningful interaction tests; run lint, build and tests. Inspect desktop, phone, large text, fallback, selected panels, and save screenshots.
- [ ] Review and publish the verified tree, then inspect the deployed site.
