Baglamukhi-inspired Website — Design System & Coding Agent Instructions
Reference: https://baglamukhihavanpujanalkheda.com/
Live inspection: 31 December 2026 — desktop homepage and priest-profile page.
Target: A premium, responsive, original website for a pandit / havan / puja / anushthan service.
Suggested implementation: Next.js App Router + TypeScript + Tailwind CSS, if compatible with the existing project.
AGENT MANDATE: Use this document as the visual design and implementation specification. Take inspiration from the reference's devotional palette, typography hierarchy and information architecture. Do not copy its written content, photographs, logo, testimonials, pricing, contact information, client identity, source code, decorative artwork or exact screen composition. Preserve the target project's own content, data and functionality. Build a distinct, professional design.

1. Reference audit
What is verified
The live homepage uses a royal maroon header and hero, antique-gold highlights and gradient CTAs, warm ivory/cream content sections, rounded ivory service cards, restrained gold borders, and a dark maroon footer. The hero has a prominent Hindi headline and devotional imagery. Its common conversion pattern is a service discovery action paired with a consultation action. The profile page uses a cream backdrop with a framed portrait, biography, contact actions and a statistics row.

Homepage information architecture observed:
- Global header with a narrow devotional announcement band, identity/logo, navigation, Hindi/English selector and booking action.
- Hero with headline, descriptive copy, primary and secondary calls to action, small service-benefit indicators and photography.
- Havan package comparison cards and short trust indicators.
- Additional ritual / anushthan service tiers.
- Priest introduction, qualifications and consultations.
- Temple/history and service-information sections.
- Testimonials carousel, FAQ accordion, contact-rich footer, floating call and WhatsApp links.
The header exposes Home, Profile, Temple, Gallery, Reviews and Contact routes. The homepage and profile were inspected directly; the other routes are represented below as recommended implementation patterns, not as verified visual audits. Desktop computed styles were sampled; mobile sizing, animation and component specs are design recommendations and must be tested in the target app.
Design direction
Create an atmosphere of sacredness, warmth and credibility without looking like a crowded festival poster. Combine traditional Indian visual cues with clean modern typography, generous spacing, real photography and obvious navigation. The site should serve devotees of all ages, including older mobile users.
2. Color palette and semantic roles
The following HEX values are converted from computed colors observed on the live reference. Use the primary palette consistently. Additional recommended tokens are explicitly marked.
Token	HEX	Role
Maroon 950	#250104	Deepest dark tone / subtle overlay
Maroon 900	#320206	Footer background
Maroon 850	#3B0308	Hero and header base
Maroon 800	#4A080D	Deep headline accent
Maroon 700	#650811	Main headings, brand accent
Red 600	#A5161F	Occasional featured accent
Gold 500	#D9A441	Main gold accent, borders, line icons
Antique gold	#C98F2B	Decorative accents on light surfaces
Soft gold	#F5D98B	Active nav and highlighted dark-surface text
Gold light	#F6D77E	CTA gradient light stop
Gold mid	#E2A93B	CTA gradient middle stop
Gold deep	#C98A22	CTA gradient dark stop
Cream canvas	#FFF9EF	Default page background
Ivory	#FFFAF0	Light content-section background
Pale cream	#FFF6E6	Alternate section tint
Card surface	#FFFDF9	Cards and FAQ surface
Dark-surface text	#FFF8EA	Default text on maroon
White	#FFFFFF	Hero text and clean form surfaces
Body brown	#542E25	Main body text
Secondary brown	#5B3A32	Secondary body text
Muted on dark	#E0C9BB	Supporting text on dark
Green accent	#0E8A5F	Observed functional green; use for success/WhatsApp only
Recommended supporting tokens (not measured from the reference):
- Light border: #EAD8B9.
- Accessible gold-toned text on cream: #79531B (prefer this over light gold for small text).
- Error: #B42318; success: #087443; keyboard focus: #A36A14.
Color distribution
- Approximately 65–75% light cream and ivory; 20–25% maroon; 5–10% gold and supporting accents. These are guidelines for the new design, not measured ratios.
- Reserve dark sections for the hero, selected major CTA panels and footer.
- Use gold mainly for rules, accents, outlines, active states and primary buttons. Avoid gold paragraphs on cream and white text on light-gold buttons.
- WhatsApp green is functional, not an additional site theme. Avoid unrelated bright blues/purples.
Gradients
Observed CTA stops: #F6D77E → #E2A93B → #C98A22. Observed light-section stops: #FFFAF0 → #FFF6E6 → #FFFAF0.

Recommended new hero treatment: radial warm highlight behind the photograph with a dark maroon linear background. Maintain readable text over photography with a dark overlay. Make the gradient secondary to real content.
3. Typography
Verified reference font families
Element	Observed computed font	Approximate desktop style
Hero H1	Mukta	52px / 1.16 / 800
Hero supporting text	Mukta	16px / 1.45 / 500
Hindi service heading H2	Noto Serif Devanagari	37px / 1.20 / 700
Hindi service-card H3	Noto Serif Devanagari	28px / 1.20 / 700
Other section headings	Noto Serif	30–36px / 1.1–1.25 / 700
Hindi service descriptions and buttons	Noto Sans Devanagari	14–16px / 1.45–1.6 / 400–700
Global UI, navigation, controls	Plus Jakarta Sans	12–16px / 1.3–1.5 / 400–700
These are computed CSS family names, not a guarantee that each script is rendered by the first family. Explicitly choose a Devanagari-supporting fallback for Hindi.
Target font usage rules
- Hindi display headings: Mukta 700/800 or Noto Serif Devanagari 700. Use Mukta for the hero and Noto Serif Devanagari for traditional editorial headings.
- Hindi paragraphs and form labels: Noto Sans Devanagari, 400/500/600/700.
- English UI and body: Plus Jakarta Sans, 400/500/600/700.
- English editorial headings: Noto Serif, 700.
- Use at most four font families on a given page where possible. Only load needed weights and subsets; reuse project fonts if already installed.
- In Next.js, prefer next/font/google or self-host approved font files; attach CSS variables in the root layout. Confirm the build environment can obtain fonts; use local font files or sensible fallbacks if not.
- Set proper lang="hi" / lang="en" and language-specific styles. Hindi should have generous line height to prevent matra clipping; do not letter-space Devanagari words.
Target responsive type scale
Element	Mobile (320–767px)	Desktop (1024px+)	Weight
H1	32–38px	48–56px	700–800
H2	26–30px	34–40px	700
H3	21–24px	24–28px	600–700
Body	16px	16–18px	400–500
Small label	12–14px	13–14px	500–600
Button	14–15px	15–16px	600–700
Target line-height: headings 1.20–1.35, body 1.60–1.75. Use clamp() only where it improves wrapping. Never shrink important controls to tiny text to avoid wrapping.
4. Starter CSS design tokens (Tailwind CSS v4 compatible)
Use one source of truth, preferably the current global stylesheet. Adapt paths and font variables to the existing implementation. Do not introduce duplicate Tailwind configuration.
:root {
  --brand-maroon-950: #250104;
  --brand-maroon-900: #320206;
  --brand-maroon-850: #3B0308;
  --brand-maroon-800: #4A080D;
  --brand-maroon-700: #650811;
  --brand-gold: #D9A441;
  --brand-gold-soft: #F5D98B;
  --brand-gold-deep: #C98F2B;
  --gold-ink: #79531B;
  --page: #FFF9EF;
  --section-alt: #FFF6E6;
  --surface: #FFFDF9;
  --ink: #542E25;
  --ink-muted: #5B3A32;
  --ink-inverse: #FFF8EA;
  --stroke: #EAD8B9;
  --success: #087443;
  --error: #B42318;
  --focus: #A36A14;
  --cta-gold: linear-gradient(135deg, #F6D77E, #E2A93B 55%, #C98A22);
  --section-cream: linear-gradient(180deg, #FFFAF0, #FFF6E6 55%, #FFFAF0);
  --hero-bg: radial-gradient(ellipse at 75% 35%, #650811, transparent 57%),
             linear-gradient(115deg, #250104, #3B0308);
  --radius-card: 18px;
  --radius-control: 12px;
  --radius-pill: 9999px;
  --shadow-card: 0 6px 24px rgb(59 3 8 / 0.06);
  --shadow-elevated: 0 12px 36px rgb(59 3 8 / 0.13);
}

@theme inline {
  --color-brand: var(--brand-maroon-700);
  --color-brand-dark: var(--brand-maroon-850);
  --color-gold: var(--brand-gold);
  --color-gold-soft: var(--brand-gold-soft);
  --color-canvas: var(--page);
  --color-cream: var(--section-alt);
  --color-surface: var(--surface);
  --color-ink: var(--ink);
  --color-ink-muted: var(--ink-muted);
  --color-ink-inverse: var(--ink-inverse);
  --color-stroke: var(--stroke);
  --color-success: var(--success);
  --color-error: var(--error);
}

html { scroll-behavior: smooth; }
body {
  background: var(--page);
  color: var(--ink);
  font-family: var(--font-jakarta, "Plus Jakarta Sans"), "Noto Sans Devanagari", sans-serif;
  line-height: 1.65;
}
:lang(hi) {
  font-family: var(--font-noto-sans-hi, "Noto Sans Devanagari"), sans-serif;
}
:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}
Prefer semantic classes such as bg-canvas, text-ink, text-brand, bg-brand-dark, border-stroke, bg-surface. If the project is on Tailwind v3, map the same variables using theme.extend instead. Define separate display classes for each language, applying them after language-body styles.
5. Global spacing, layout and surface rules
Target design specs (recommended, not exact measurements):
- Content max-width: 1200–1280px. Horizontal padding: 16px mobile, 24–32px tablet, 40–64px desktop.
- Use an 8px spacing rhythm with 4px increments for small controls; default card padding 20–28px.
- Major sections: 56–72px vertical on desktop, 36–48px mobile. Between heading and content: 24–32px; paragraph max width 62–70 characters when practical.
- Multi-column sections: 24px desktop gaps, 16px mobile gaps.
- Card radius: 16–20px, inputs 10–12px, buttons can use pill or 12px corners consistently. Thin gold-tinted 1px border; minimal shadows.
- Establish a repeatable heading system: one clear heading and optional descriptive line, not multiple repetitive badges, numbers and decorative titles.
- Use fine lines, original subtle lotus/bell-inspired accents or simple ornamental borders only where meaningful. Avoid constant animated backgrounds and heavy ornamentation.
- Reference hero was relatively compact (~414px at sampled desktop viewport). For the target choose a balanced 480–600px desktop height when assets and copy require it, without a fixed height that clips Hindi.
6. Homepage information architecture
Build the homepage in this recommended, conversion-friendly order. Reorder only when existing app requirements justify it; keep content and section components independent.
6.1 Global navigation
- Optional slim announcement strip for a genuinely useful notice or approved devotional line; no mandatory infinite marquee.
- Maroon sticky header, subtle gold bottom rule, target client's actual logo and concise identity.
- Main links: home, services, about/profile, temple or location (if applicable), gallery, reviews, contact. Match actual target routes.
- Gold booking/consultation button. Active link distinguished with gold text, underline or a small marker.
- Hindi/English switch only if both translations are present; preserve route and state on switch.
- Mobile accessible hamburger/drawer with body scroll lock, Escape close, focus management and usable tap targets.
6.2 Hero — original composition
- Build a distinct split composition with a calm maroon background, meaningful imagery and text in a readable content column.
- Include client-approved headline (H1), concise supporting sentence, main service CTA and a secondary consultation CTA. Optional 2–3 brief factual service benefits.
- Use the target pandit ji's real portrait or approved havan/puja photography; a simple rectangular or rounded arch crop may be used, but create your own silhouette and ornamentation. Do not reuse the reference photograph or its exact scalloped image frame.
- Desktop: approximately 52% text / 48% visual; on mobile stack intentionally with headline, CTA and image visible without excessive scroll. Keep overlay and alt text.
- Primary CTA opens actual service list or booking interaction; secondary CTA navigates to contact/consultation. Avoid fake/empty links.
- Use one h1 only, including on all inner routes. No full-screen splash that delays meaningful content.
6.3 Havan & puja service catalogue
- Cream section, clear H2, concise introduction, responsive card grid (1 mobile, 2 tablet, 3 desktop).
- Each ServiceCard: optional original image or one simple relevant icon, service title, short description, approved duration/what is included, price or consultation label if the client has provided it, and a clear CTA.
- Use a distinct hierarchy from the reference: prefer a small border accent or labeled featured choice; avoid recreating its exact full-width decorative ribbons and card elevation.
- Cards align their bottom CTAs with flex layouts. Keep all information readable; no forced equal-height text clipping.
- Use actual service quantities, variants and categories from target data, not reference package numbers, fees or claims.
6.4 Specialized anushthan / ritual services
- Secondary service grid or comparison layout with clear distinctions between options.
- Display verified inclusions, duration, consultation instructions and actual fee, when approved. For long details, link to an appropriate service detail page.
- A warm alternate background and a maroon callout can distinguish this section from the primary catalogue.
- Do not promise supernatural, medical, legal or financial outcomes; describe devotional practices and services respectfully.
6.5 Trust and booking process
- Explain the actual process in 3–4 easy-to-understand steps: consultation, service selection/confirmation, ritual arrangements, and follow-up if provided.
- Show only substantiated experience, qualifications, certifications, reviews or service metrics. Do not invent stars, badges, lineage, authorizations or success rates.
- Prefer understated icon/text rows over large stacks of decorative boxes.
6.6 Pandit ji introduction
- A two-column warm-cream editorial layout: authentic portrait, name, short biography, verified qualifications and specialties; link to full profile.
- Real photos should not be distorted or replaced by generated portraits. Use a simple gold-tinted border or calm solid backdrop.
- Provide actual contact/consultation action. Render experience numbers only when verified.
6.7 Temple / location and gallery
- Optional temple/location section for the client's actual service location and factual context; split image and readable text, with directions link.
- Gallery preview: 3–6 original/authorized photos, responsive grid, lazy loading, keyboard-accessible optional lightbox, link to full gallery.
- Do not use reference temple photos or text automatically. Avoid claims that the client is an official temple representative unless confirmed.
6.8 Testimonials and FAQs
- Render real, consented testimonials with verified names/attribution where available. No fabricated reviews, ratings or guaranteed outcome stories.
- Desktop 2–3 cards, mobile one card or accessible manual carousel. Pause auto-play or prefer no auto-play. Include previous/next buttons only if usable.
- FAQ accordion: actual questions about booking, consultation, participation, fees, arrangements and practical details. Use button + aria-expanded or semantic details. Maintain keyboard support.
6.9 Final CTA and footer
- Maroon consultation panel with short clear invitation and actual phone/WhatsApp/contact route.
- Dark maroon footer containing target branding, useful navigation, contact details, verified service area/operating hours and any actual social links and policies. Use warm-cream text, gold highlights and thin dividers.
- Separate legal/copyright row. Do not copy source footer content or third-party contact details.
- Mobile floating WhatsApp/phone actions (48–56px targets) or a compact bottom bar; never obscure text, form submission, cookie controls or safe-area insets.
7. Inner pages — consistent, original layouts
Keep the same header, footer, tokens, spacing and button system across routes. These are proposed patterns, adapted to the actual project's routing.
Page	Layout and requirements
About / Pandit profile	Compact cream intro or short maroon banner; portrait + bio, education and experience, expertise, relevant process, real contact CTA. Verified metrics only.
Services catalogue	Clear category navigation, responsive card grid, meaningful empty states, search/filter only when useful.
Service detail	Breadcrumb, H1, photo, concise overview, actual inclusions, practical information, approved price or consultation, FAQ, related services and CTA.
Temple / location	Original verified factual information, authorized photos, visit guidance and directions. Do not publish unconfirmed affiliation.
Gallery	Responsive masonry-like grid or simple image grid with captions only when useful; accessible lightbox and no clutter.
Reviews	Genuine reviews with an honest source; accessible filters/pagination if sufficient data.
Contact	Contact methods, form, verified business details and service area, optional map. Clear validation, loading, success and error states.
Booking	Selected service summary, minimum required contact details, date/preferences if needed and confirmation. Never silently create a payment or imply successful booking when it was only an inquiry.
8. Component and code architecture
Inspect package.json, the current app/router structure, global styles, UI components, data source and available images before writing code. Do not replace existing business logic. Suggested structure for a new App Router project (adapt, do not blindly overwrite):
src/
  app/
    layout.tsx
    globals.css
    page.tsx
    services/
      page.tsx
      [slug]/page.tsx
    about/page.tsx
    temple/page.tsx
    gallery/page.tsx
    reviews/page.tsx
    contact/page.tsx
  components/
    layout/  Header.tsx, MobileNav.tsx, Footer.tsx, ContactActions.tsx
    ui/      Button.tsx, Container.tsx, SectionHeading.tsx, Badge.tsx, Card.tsx
    home/    Hero.tsx, ServiceGrid.tsx, AnushthanSection.tsx, BookingProcess.tsx,
             AboutPreview.tsx, GalleryPreview.tsx, Testimonials.tsx, FAQ.tsx
    services/ ServiceCard.tsx, ServiceDetail.tsx
    booking/ BookingForm.tsx
  lib/       site-config.ts, contact-links.ts
  data/      services.ts, faqs.ts, testimonials.ts (if no existing CMS)
public/
  images/    client-approved assets
- Create typed component props and a single site config for verified brand/contact details.
- Reuse existing CMS and API integrations. If unavailable, create typed placeholders for missing information without presenting invented facts as real.
- Default to Server Components; use Client Components only for interactive elements. Follow the current project conventions and supported dependencies.
- Prefer accessible UI primitives and a consistent icon library (e.g., Lucide if already present), avoiding unnecessary libraries or icon-font duplication.
- Use Next/Image with sizes, correct dimensions and alt text; prioritize the actual hero LCP image and lazy-load below-fold photos. Prefer local WebP/AVIF when suitable.
- Store approved Hindi/English copy separately from visual components if bilingual.
9. Interactions, accessibility and responsive behavior
- Test at 320, 360, 390, 768, 1024 and 1440px widths, including real Hindi long headings. No horizontal overflow.
- Maintain WCAG AA contrast where practical: at least 4.5:1 for normal text, 3:1 for large text and meaningful control boundaries. Verify exact pairings; gold on cream is best for accents, not small text.
- Minimum touch target 44px; clear focus ring; keyboard navigation; semantic landmarks, headings and links.
- Images: no text embedded unless necessary; descriptive alt for important imagery, empty alt for purely decorative images.
- Animate only subtle opacity/transform transitions (150–250ms), honor prefers-reduced-motion, avoid layout shifts.
- Actual WhatsApp actions should use the target project's number with an encoded message and open intentionally. Do not copy reference phone, message or email. Forms should validate both client and server if a server endpoint exists; do not claim success without a successful response.
- Respect safe-area inset on fixed mobile actions and make modal dialogs accessible.
10. SEO, performance and implementation workflow
1. Inspect the existing target application, identify routes and reusable components, and document conflicts with this guide.
2. Create or update semantic design tokens and font configuration first.
3. Implement global shell (header/footer/button styles), then homepage, then the inner pages and real interactions.
4. Preserve metadata and functional routes. Add per-page unique title/description, canonical URLs based on the target domain, valid sitemap/robots settings, meaningful internal links and proper heading hierarchy. Add structured data only for verified entity/services/FAQ facts, not invented aggregate ratings.
5. Optimize image delivery, font weights, bundle size, and reduce expensive animations. Aim for LCP ≤ 2.5s, CLS ≤ 0.1, INP ≤ 200ms under representative conditions; these are targets, not promised scores.
6. Use the package manager already present. Run available lint, TypeScript checks, tests and production build; e.g. npm run lint (if defined), npx tsc --noEmit (where configured), npm run build. Fix errors caused by changes.
7. Review desktop and mobile rendered screenshots; test nav, anchor scroll, booking, contact, FAQ, and every important CTA. Check no reference identities/data remain.
8. Report files changed, implemented pages/components, reusable tokens, test results, any missing assets/approved facts, and known limitations.
Definition of done
- [ ] Visual theme is cohesive: maroon + gold + ivory, with a visibly original execution.
- [ ] Hindi and English typography works without clipped characters.
- [ ] Homepage and inner pages use shared components, not page-specific hardcoded colors.
- [ ] Original target-client content and approved assets only; no copied reference content, photos, logos, prices, claims or contact data.
- [ ] Hero, service list, service details, profile and contact/booking flows are usable and accessible on mobile and desktop.
- [ ] Tested actual links, form behavior, nav, FAQ and responsive layouts.
- [ ] No unrelated code or functional regression; build and available checks pass, or failures are clearly reported.
11. Coding-agent kickoff instruction
Read this file completely before implementation. First analyze the existing codebase, current page structure, existing data, assets and stack. Apply the design system through semantic reusable tokens and components. Build a premium devotional website inspired by the audited color and typography direction, not a direct clone. Keep all existing client-specific content and functionality intact. Implement a modern, distinct responsive layout with working CTAs, accessible controls, improved visual hierarchy, SEO-friendly markup and optimized assets. Never import the reference website's HTML/CSS, copy its content, or substitute its business identity for the target client's. Run relevant checks and provide a concise final implementation report.