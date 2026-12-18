# BornUp landing — notes for Claude Code

Next.js (App Router, TypeScript) landing for BornUp, a Ukrainian studio that builds websites and digital products end to end. All site copy is in Ukrainian.

## Source of truth

The design lives on a Claude Design canvas: artboards `Design-Landing.dc.html` (part 1) and `Design-Landing-2.dc.html` (part 2), 1440 px wide. The section components in `components/sections/` were generated from that HTML with `tools/html2jsx.py` and then edited by hand. That is why they use inline `style={{…}}` objects. Keep them pixel-faithful to the design unless asked otherwise.

## Design rules (agreed with the client)

- Font: Montserrat only (via `@fontsource/montserrat`). H2 is 68px/800 with letter-spacing -0.035em.
- Colours: ink #121611, dark #141a14, lime #D2F53F, deep lime #8DBF00, sage #E6E8DF, sand #f3efe9 / #efebe3, muted text #55584f / #33362f.
- The vertical gap between sections is 120px.
- No eyebrow labels above headings. No lime highlight plates on headings.
- No drop shadows under the 3D objects (cube, star, sphere).
- Service cards on hover only reveal the lime arrow. They do not lift, glow or outline.
- Buttons: black or lime pill with a round arrow badge.

## Behaviour

- Every link to `#contact` opens the lead popup (`components/Popup.tsx`).
- `components/LeadForm.tsx` posts to `/api/lead`, which forwards the lead to Telegram and/or SMTP. See `.env.example`.
- Selectors like `[style*="…"]` do not work, because React serialises inline styles differently. Use class names for CSS hooks (see `app/design.css`).

## Responsive

Breakpoints: desktop ≥ 1200px (the design, fluid up to 1440px), tablet 768–1199px, mobile < 768px.
All tablet/mobile rules live in `app/responsive.css`. Because sections use inline styles, overrides there use `!important` and target class hooks (`.sec`, `.h2x`, `.svc-grid`, `.case-mock`, …) added to the section markup. The header (`components/SiteHeader.tsx`) and hero (`components/sections/Hero.tsx`) use classes only.

## Next steps

Add a `/privacy` page, real social links and final FAQ copy.
