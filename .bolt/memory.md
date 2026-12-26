# Project memory

## Product intent & audience

- Marketing site for a boutique hair salon, single-page "2027 Blueprint" structure with 9 sections: Hero, Wall of Love, Pain Point, Services & Pricing, Value Props + Before/After, First Visit steps, Team, FAQ, Final Recap.
- Primary conversion: booking via Booksy (`salonData.booksyUrl`); secondary: phone contact.
- Audience: primarily female clients seeking color services (esp. blonde); concerns: damaged hair, hidden pricing, brassy blonde, being unheard.

## Brand personality & voice

- Boutique, luxurious, warm; benefit-driven Polish copy emphasizing trust: individual pricing before treatment, expert colorists, aftercare plans.

## Visual design & UX direction

- Luxury palette: gold accents + dark graphite; serif display typography.
- Animation system (Framer Motion), "modern luxury" — calm, not excessive:
  - Shared easing `[0.22, 1, 0.36, 1]`, durations 0.6–0.8s.
  - `src/components/Reveal.tsx`: scroll-reveal wrapper (`y: 24→0`, fade, `viewport={{ once: true, amount: "some" }}`), optional `delay`/`className`; `StaggerGroup`/`StaggerItem` variants (~0.08s per card) for testimonial, value, steps, and team cards.
  - Hero parallax via `useScroll`/`useTransform` on section ref: image drifts slower (`y` 0→14%, scale 1→1.06); heading lifts and fades to opacity 0.65 on scroll; initial cascade entrance within ~0.7s. Container uses `overflow-hidden` to prevent mobile horizontal scroll.
  - All section headings wrapped in `<Reveal>`.
  - Services tabs: animated active pill via shared `layoutId`; soft list swap with `AnimatePresence mode="wait"`.
  - `MotionConfig reducedMotion="user"` set at app root for reduced-motion accessibility.
- Sections: sticky header (max 5 links + Booksy CTA, new tab); Hero above the fold with eyebrow, benefit H1, subtitle, CTA, 3 FUD-reducer icons, star rating, large result image; Wall of Love = 6-testimonial responsive grid (never carousel) with stars, first name, "Booksy" badge; dark high-contrast Pain Point; per-service "Umów" rows; accessible `BeforeAfterSlider` (drag/touch/keyboard); 3 numbered steps; 5-item FAQ accordion; gold Final Recap with CTA + clickable phone. `MobileStickyBar` (phone + Booksy, on scroll) must remain active.

## Decisions, constraints & rationale

- All content sourced from the salon data file (typed fields) — edit data, page updates automatically; do not change copy, colors, `BeforeAfterSlider`, `MobileStickyBar`, or data fetching during refactors.
- Grid over carousel for trust/visibility.
- Before/after and portrait images are stock placeholders pending real URLs.
- Framework: Vite + React; deps installed via bun.
- Do not change texts, colors, components, or data fetching when adding animation work.

## Open questions & assumptions

- Verify real location, phone, Booksy URL, rating/review count (currently placeholders in data file).
- Replace stock before/after and team photos with authentic images.