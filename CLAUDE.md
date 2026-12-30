# BornUp landing — notes for Claude Code

Next.js (App Router, TypeScript) landing for BornUp, a Ukrainian studio that builds websites and digital products end to end. The site has five languages: Ukrainian (`/`, the source), Russian (`/ru`), English (`/en`), Polish (`/pl`) and German (`/de`).

## Source of truth

The design lives on a Claude Design canvas: artboards `Design-Landing.dc.html` (part 1) and `Design-Landing-2.dc.html` (part 2), 1440 px wide. The section components in `components/sections/` were generated from that HTML with `tools/html2jsx.py` and then edited by hand. That is why they use inline `style={{…}}` objects. Keep them pixel-faithful to the design unless asked otherwise.

## Design rules (agreed with the client)

- Font: Montserrat only (variable files in `public/fonts`). H2 is 68px/800 with letter-spacing -0.035em.
- Colours: ink #121611, dark #141a14, lime #D2F53F, deep lime #8DBF00, sage #E6E8DF, sand #f3efe9 / #efebe3, muted text #55584f / #33362f.
- The vertical gap between sections is 120px.
- No eyebrow labels above headings. No lime highlight plates on headings.
- No drop shadows under the 3D objects (cube, star, sphere).
- Service cards on hover only reveal the lime arrow. They do not lift, glow or outline. The arrow pulses softly; the illustration plays its entrance once per hover, then only small inner loops run (`--in` / `--lp` in `app/design.css`).
- Buttons: black or lime pill with a round arrow badge.

## Behaviour

- Every link to `#contact` opens the lead popup (`components/Popup.tsx`).
- `components/LeadForm.tsx` posts to `/api/lead`, which forwards the lead to Telegram and/or SMTP. See `.env.example`.
- Write `-webkit-backdrop-filter` BEFORE `backdrop-filter`: in the other order the CSS minifier drops the unprefixed one and Chrome shows no blur.
- Selectors like `[style*="…"]` do not work, because React serialises inline styles differently. Use class names for CSS hooks (see `app/design.css`).

## Responsive

Breakpoints: desktop ≥ 1200px (the design, fluid up to 1440px), tablet 768–1199px, mobile < 768px.
All tablet/mobile rules live in `app/responsive.css`. Because sections use inline styles, overrides there use `!important` and target class hooks (`.sec`, `.h2x`, `.svc-grid`, `.case-mock`, …) added to the section markup. The header (`components/SiteHeader.tsx`) and hero (`components/sections/Hero.tsx`) use classes only.

## Languages

- Routes: `app/(uk)`, `app/ru`, `app/en`, `app/pl`, `app/de` are root layouts with thin files; the pages themselves are in `components/pages/`. Unknown addresses go through `[...rest]` to the 404 in that language.
- Ukrainian text stays in the components and is the key: `t("…")`, or `t.rich("Ми <0>поруч</0>", [<b />])` with numbered inline elements. One whole sentence is one key. Translations: `i18n/{ru,en,pl,de}.json` (also sent to the browser) and `i18n/{ru,en,pl,de}.pages.json` (legal pages, SEO text, metadata; server only). Keys use plain spaces and hyphens; non-breaking spaces are added by `lib/i18n.tsx` (`typo`), which also keeps hyphenated words such as «UI/UX-дизайн» on one line.
- Changing Ukrainian copy means changing the key in all dictionaries. A missing translation prints `[i18n]` during `next build` and falls back to Ukrainian.
- Client components use `useT()`; server components get `t` as a prop. Internal links go through `t.href("/…")`.
- Leads always arrive in Ukrainian (services, source) with a line «Мова сайту».
- `components/LangSwitch.tsx`: a list in the desktop header, a row of buttons in the top bar of the open menu on tablets and the first line of the menu on phones.
- hreflang, canonical and metadata: `lib/meta.ts`; share pictures per language: `app/{ru,en,pl,de}/opengraph-image.png`. Polish addresses the reader as «Ty», German as «Sie»; both start the phone field with their own country code.
- The translated legal pages say that the Ukrainian version is binding.

## Founder positioning (canvas «Ітерація 2 · Desktop — студія засновника», approved 28 Dec 2026)

- BornUp is a founder's studio: David runs every project himself, there is no team. Do not write «команда» about BornUp.
- Name: «BornUp Studio» in visible copy (logo stays the picture).
- Hero: «Від ідеї / до продукту, / готового до зростання», a two-line lead «Створюємо сайти під ключ: …» and the button; the stats row is hidden (`STATS` kept in `Hero.tsx`).
- «Про нас» (`About.tsx`, styles «Founder block» in `interactions.css`): a full-width white sheet (`.fd-sheet`, styles «Founder sheet» at the end of `responsive.css`) that «Наші послуги» overlaps from below, like «Кейси». Photo slot «Фото Давида» (TODO: real photo), heading, one paragraph (Senior UI/UX & Product Designer), three stats with dividers, small direction chips with icons.
- Services: six cards (incl. mobile app design and audit). Mobile apps: the studio does the design only and hands the mockups over, never promise app development. Audit is audit only, no branding. The lead form offers four services (no mobile app, no audit).
- Cases carry «Заглушка» marks (`.ph-pill`) until David sends real cases.
- FAQ 07 «Ви працюєте самі?». The consent checkbox starts unchecked.

## Service pages

- 404 and 500 (`components/pages/NotFoundPage.tsx`, `ErrorPage.tsx`, re-exported by each language folder) and `app/global-error.tsx` share `components/StatusScreen.tsx` inside `components/ServiceShell.tsx` (header + footer). Styles: `app/pages.css`.
- Legal pages share `components/LegalPage.tsx`: `/privacy`, `/oferta` (public offer), `/rekvizyty` (requisites). All are DRAFTS; the details live in `lib/legal.ts` as [placeholders] and need a lawyer's review.
- `robots.ts`, `sitemap.ts`, `manifest.ts`, `opengraph-image.png`, `apple-icon.png`. Base URL comes from `NEXT_PUBLIC_SITE_URL` (`lib/site.ts`).
- Header and footer links use `/#section` so they work from any page. The popup provider lives in `components/RootShell.tsx`.
- Interaction states (hover, focus, press) live in `app/interactions.css`, matching the «Інтерактивні стани» board.

## Behaviour added after the canvas port

- Desktop side padding is 64px (header, hero, sections, about plate, footer); the contact plate «Розкажіть про вашу ідею» is as wide as the «Наші послуги» block (12px from the edges).
- «Кейси»: the gap below the last case equals the side padding (96 / 40 / 20px).
- Form inputs: 50px tall, fully rounded (pill). No note under the submit button.
- FAQ (desktop): the left column (heading + «Не знайшли відповідь?») is sticky (top 96px) down to the section's bottom; the section uses `overflow: clip` so sticky works.
- Footer legal links: no underline, hover brightens to a soft white.
- «Етапи» illustrations loop while their card is open (class hooks `.proc-ill`, `.proc-ill__badge`, `.ill-bar`, `.ill-code`, `.ill-caret`, `.ill-pulse` + delays `.d0–.d7`; keyframes at the end of `interactions.css`).
- FAQ aside: «Запишіться на безкоштовну консультацію…», button «Записатися» (outline pill with a muted border, `.faq-cta`).
- No press-to-shrink (`scale` on `:active`) anywhere. Focus/selected states in the form are quiet: lighter grey border, no lime glow.

- Buttons: black, lime (`.is-lime`) and outline (`.btn-outline`) pills — see the families at the top of `app/interactions.css`. No shadows on buttons.
- Cases: the lime arrow reveals «Детальніше» on hover; it (or the case picture) opens the case viewer `components/CaseModal.tsx` (after the redisaas.digital lightbox): blurred backdrop, no box, a looping slider of screenshots from `/public/cases/<slug>-N.webp` (16:10): one big shot in the middle (no neighbours visible), the next one slides in from the side. Big round glass arrows at the screen edges, glass close button top-right, glass pill CTA «Сподобався кейс?» with the lime button at the bottom. No zoom, no dots. Wheel/trackpad, arrows, ←/→ and swipe switch slides. Data in `components/cases-data.ts` (placeholder screenshots and content).
- About direction chips and service cards open the lead popup with their own headline and subtitle (`data-topic` → `components/popup-copy.ts`).
- Lead form: no service chosen by default, but choosing one is required (checked in the form and in `/api/lead`); one at a time (tap again to clear), no dot on chips; on phones the bottom form hides «Новий продукт» and «UI/UX» (the popup keeps all six); phone mask per country (`COUNTRIES` in `LeadForm.tsx`: the 12 countries of the redisaas.digital form, same order), country dropdown with search and a radio marker. Browser autofill keeps the field's own background (`:-webkit-autofill` rules in `interactions.css`).
- Reviews scroll on their own (29 Dec 2026): three columns (`.rw-marquee`, styles «Reviews marquee» at the end of `interactions.css`), the outer ones up and the middle one down, each at its own speed; hover pauses a column; no «Показати ще» button, no button under the columns, only one quiet line saying where the reviews come from (asked for later; no marketplace links). Tablet: two columns, phone: one. Data: `components/reviews-data.ts`; real client reviews, no highlighted phrase and no kind of order on the cards (the client removed both). Only Golden Shave is signed, the other cards have no name row (client's decision). Add only real reviews, never invent names.
- «Стек» section (`components/sections/Stack.tsx`, data in `components/tools-data.ts`, icons from Simple Icons, always in brand colour) sits between «Етапи» and «Відгуки». Heading «Інструменти, які ми використовуємо» + a one-sentence lead (no button). The lime «3D-графіка» card (Blender, Three.js, WebGL, GSAP; 30 Dec 2026) is there because the client plans to use a lot of 3D graphics on the site. Desktop/tablet: the original bento grid. Phones only: the cards stick under the header one by one and pile up (after the «Експертиза» block on redisaas.digital); `components/StackStick.tsx` shrinks and dims the covered ones.
- «Етапи»: the section has its natural height (the client did not want the empty space a tall pinned track left on big screens). `ProcessStages.tsx`: wheel/trackpad rests the page with the block in the middle of the window, one gesture = one stage, then the page scrolls on; with touch/keyboard the stage follows the scroll without holding the page. Collapsed rows have no rounding; the open card tightens only on short screens (≤ 820px / ≤ 680px tall).

## Mobile (< 768px)

- Header: a compact «Консультація» button (opens the popup) sits between the logo and the burger.
- Menu (reference: redisaas.digital): dark blurred full-screen layer, links in a frosted card, centred contacts and socials, lime CTA at the bottom; light logo while open; the page underneath doesn't scroll. On phones: only Послуги, Кейси, Технології and Контакти, messengers as two frosted pills under each other, a compact lime CTA under the copyright.
- «Етапи»: `components/process/MobileStages.tsx`, a swipe slider of light cards with a small animated picture, arrows and dots; the desktop scene (`.proc-plate`) and the CTA button are hidden.
- Cases: stories (`components/CaseStories.tsx`): avatars, 6 s progress bar, tap left/right or swipe; it pauses off screen, while pressed and while a case is open (`case-modal` event). «Детальніше» opens `components/CaseSheet.tsx`, a white full-screen page about the case (rendered by `CaseModal`). Case pictures shared with desktop live in `components/case-covers.tsx`.
- Privacy page: the contents are a sticky bar that opens into a list (`components/LegalToc.tsx`, `tocBar`); the offer page keeps the plain list.
- Case page gallery: the cover and drawn screens (`components/case-screens.tsx`; Lumen so far), otherwise real screenshots.
- Tablet (768–1199px): overrides sit at the end of `app/responsive.css` («Tablet only»). Menu as on phones; cases two by two; the pinned stages block must fit in the window (checked down to 690px tall); from 960px the hero, the form and the footer go in columns.
- `.only-phone` / `.not-phone` switch copy and elements between phones and wider screens.
- Service illustrations keep their desktop layout and are zoomed to the card (`components/SvcFit.tsx`, below 1200px).
- Phones (30 Dec 2026): a round lime «Обговорити проєкт» button (`components/TalkFab.tsx`, styles «Talk button» at the end of `interactions.css`) is fixed bottom-right under «Вгору»; it shows after one screen and hides while the contact form is on screen. Also fixed: the round «Вгору» button (`components/ToTop.tsx`, styles «To top» in `interactions.css`): bottom-right, white glass with a deep-lime ring over light sections and dark glass with a lime ring over dark ones (it checks the background under itself), the ring fills with the scroll progress and glows at the end, lime on hover (the arrow stays still); shows after one screen of scrolling.
- Scrolling: `components/SmoothScroll.tsx` eases a real mouse wheel (not trackpads/touch, not inside popups/menus, not with reduced motion) and leaves the wheel alone near «Етапи», so that block still rests the page. The page scrollbar is thin, dark on sand, deep lime on hover (end of `interactions.css`).
- Hero: everything is centred. «Не просто підрядник»: edge to edge, small BornUp logo in the top right corner, direction chips as two lines moving in opposite directions (`.about__lines`; each is rendered twice for a seamless loop).
- FAQ: heading centred (40px), then the questions; no «Не знайшли відповідь?» plate on phones. Footer link lists sit side by side; everything in the footer is centred (no dots before links).

## Next steps

Fill the legal details in `lib/legal.ts` and the [__] gaps in `/oferta`, real social links, final FAQ copy, set `NEXT_PUBLIC_SITE_URL` once the domain is bought.
- Hero picture: a still picture (`public/img/cluster-*.avif|webp`); `components/HeroRing.tsx` adds only light in WebGL: a spark circles the ring without a break; while it is behind the cubes the star flares, and it comes out from behind the green cube (never out of the star). The client did not want the cubes themselves to move.
- Button arrows: the dot turns on hover (CSS); `components/ArrowFlow.tsx` then runs a gradient over the round plate (`.dot-flow`), not over the arrow, while the mouse stays on the button.
- Speed: fonts are variable files in `public/fonts` (`app/fonts.css`, preloaded in `RootShell`); decorative pictures are the small `-s.webp` copies with `loading="lazy"`; browsers cache `public/img` and `public/cases` for a month, so give a changed picture a new name.
- Whole-page alignment rules are at the end of `app/responsive.css`: «Кейси» comes out from under «Послуги» at every width; at 1200–1280 the form stays beside the text; plates use `overflow: clip` so focusing an empty field does not scroll their content.

- Inner padding: «Наші послуги» bottom and «Етапи» top/bottom equal the side padding (end of `responsive.css`).
- Founder chips: 13px with 30px icons (3 rows on desktop); on hover the icon circle fills lime.
- Phones (30 Dec 2026): founder heading and text centred above the photo, stats in one row of three; services without the tag lines and without «Не знайшли свою задачу?», all cards as tall as the tallest (`SvcFit.tsx` grows the picture panel); reviews are a swipe slider of all cards (no auto-scroll).
- Cases on hover (desktop, real cases only: fashion-app, coresync): `components/CaseLive.tsx` — plays like a demo video with no cursor: the screen zooms in towards a button, the button is pressed (lime tap flash), the next screenshot of the case slides in, in a loop; leaving brings the cover back. Click points per frame in `FRAMES`. Styles «Case cover on hover» at the end of `interactions.css`.
