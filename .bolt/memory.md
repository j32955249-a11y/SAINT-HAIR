# Project memory

## Product intent & audience

- Marketing site for Saint Hair, a boutique hair salon in Poznań; single-page "2027 Blueprint" structure with 9 sections: Hero, Wall of Love, Pain Point, Services & Pricing, Value Props + Before/After, First Visit steps, Team, FAQ, Final Recap.
- Primary conversion: booking via Booksy (`salonData.booksyUrl`); secondary: phone contact.
- Audience: primarily female clients seeking color services (esp. blonde); concerns: damaged hair, hidden pricing, brassy blonde, being unheard.

## Brand personality & voice

- Boutique, luxurious, warm; benefit-driven Polish copy emphasizing trust: individual pricing before treatment, expert colorists, aftercare plans.
- Direction evolved toward a "luxury beauty magazine" feel — editorial typography + paper-grain texture, without changing section layout or logic.
- Grain texture intent: should feel like matte-paper texture on a cream background, subtle but perceptible.

## Visual design & UX direction

- Luxury palette: gold accents + dark graphite; grain overlay tuned for a cream-background matte-paper effect.
- Typography (Google Fonts): Cormorant Garamond (400/500/600 + italic) for h1–h3 and `.eyebrow` section headings; Plus Jakarta Sans (400/500/600) for body, menu, pricing, buttons.
- Fixed full-page grain overlay: SVG feTurbulence/fractalNoise, opacity 0.08, `mix-blend-mode: multiply`, `pointer-events: none`, fixed inset-0 z-50 — matte-paper effect on cream background (user-tuned; keep these exact values).
- Animation system (Framer Motion), "modern luxury" — calm, not excessive:
  - Shared easing `[0.22, 1, 0.36, 1]`, durations 0.6–0.8s.
  - `src/components/Reveal.tsx`: scroll-reveal wrapper (`y: 24→0`, fade, `viewport={{ once: true, amount: "some" }}`), optional `delay`/`className`; `StaggerGroup`/`StaggerItem` variants (~0.08s per card).
  - Hero parallax via `useScroll`/`useTransform` on section ref (image drifts, heading lifts/fades); container `overflow-hidden` to prevent mobile horizontal scroll.
  - All section headings wrapped in `<Reveal>`; services tabs use shared `layoutId` pill + `AnimatePresence mode="wait"`.
  - `MotionConfig reducedMotion="user"` at app root.
- Sections: sticky header (max 5 links + Booksy CTA, new tab); Hero above the fold with eyebrow, benefit H1, subtitle, CTA, 3 FUD-reducer icons, star rating, large result image; Wall of Love = 6-testimonial responsive grid (never carousel); dark high-contrast Pain Point; per-service "Umów" rows; accessible `BeforeAfterSlider` (drag/touch/keyboard); 3 numbered steps; 5-item FAQ accordion; gold Final Recap with CTA + clickable phone; `MobileStickyBar` (phone + Booksy, on scroll) must remain active.

## Decisions, constraints & rationale

- All content sourced from the salon data file (typed fields) — edit data, page updates automatically; do not change copy, colors, `BeforeAfterSlider`, `MobileStickyBar`, or data fetching during refactors.
- Grain overlay: user explicitly requested opacity 0.08 + `mix-blend-mode: multiply`; multiply darkens light backgrounds — may be more visible on dark sections, offer to soften if needed.
- Grid over carousel for trust/visibility.
- Before/after and portrait images are stock placeholders pending real URLs.
- Framework: Vite + React; deps installed via bun.
- Code style constraint from user: no backtick template literals with `${...}` in JSX attributes — use plain string concatenation with `+`.

## Open questions & assumptions

- Verify real location, phone, Booksy URL, rating/review count (currently placeholders in data file).
- Replace stock before/after and team photos with authentic images.
- Grain at 0.08 + multiply not yet user-confirmed in preview; may need rebalancing, especially on dark sections.