# Project memory

## Product intent & audience

- ANNACHIES — single-page restaurant website (not a marketing landing page) for a South Indian restaurant in Karunya Nagar, Boluvampatti, Tamil Nadu.
- Sections (in order): hero (video background) → dish/food feature → Menu → About → Visit; smooth-scroll nav between them.
- Visitors need quick access to menu highlights, contact, and directions; mobile users are a first-class audience.
- No booking/reservation form exists; user requests mentioning booking widgets/CTAs map to the hero CTA and section-link buttons.

## Brand personality & voice

- Premium, cinematic, warm and understated; editorial rather than salesy.
- Tagline: "Good food. Good moments. Together." Tamil name: அண்ணாச்சீஸ் உணவகம்.
- Strict accuracy rule: never invent dishes, prices, history, awards, reviews, or opening hours. Content limited to user-verified facts.

## Visual design & UX direction

- Dark theme: deep green-black backgrounds, warm cream text, restrained amber and terracotta accents. Light theme: warm ivory background. All colors flow through shared CSS/theme variables so both themes switch together smoothly. Toggle persists visitor choice and respects device preference.
- Typography: elegant serif headings, clean readable body, dedicated Tamil font for the Tamil name.
- Hero: full-viewport `object-fit: cover` video — `/hero-video.mp4`, autoplay, muted, looping, `playsInline`, no controls — theme-aware dark gradient overlay, restaurant photo poster fallback. Title/copy lower-left; "ENTER ANNACHIES" CTA scrolls to next section. Frosted-glass location badge on hero ("Karunya Nagar").
- Glassmorphism pattern (user-requested): floating navbar, mobile dropdown, and overlay badges get backdrop-blur with subtle 1px borders and faint inner highlight, in both themes.
- Glow CTA pattern (user-requested): primary CTAs ("ENTER ANNACHIES" + three section-link buttons on the food image) carry a soft amber outer glow, brighter on hover, plus a shine sweep; glow tone adapts per theme. Reuse the same glow class for any future Reserve button.
- Micro-interaction utilities (user-requested, added as reusable classes, no section rewrites):
  - `.spotlight` — cursor-tracking radial glow on 1px borders, theme-aware; applied to menu dish cards (closest analogue to amenity/booking cards). Wrapper + global single cursor tracker from app root.
  - `.bento` (upward hover lift with soft shadow) and `.bento-img` (subtle image zoom) — ready for any photo card.
  - `.btn-magnetic` — CTAs pull subtly toward cursor with spring press on click, layered on existing glow; applied to hero CTA and section-link buttons.
  - All effects respect `prefers-reduced-motion`.
- Spacious, image-led layout; no horizontal scrolling or overlapping text on mobile/desktop. Smooth scrolling respects `prefers-reduced-motion`.
- Minimal footer with ANNACHIES + phone/directions links; clean header nav (Menu, About, Visit) with working mobile menu; sun/moon toggle beside links on desktop and beside hamburger on mobile.

## Decisions, constraints & rationale

- User requires minimal, surgical edits — CSS/Tailwind variable-driven changes and reusable utility classes preferred over rewriting files; existing layout, text, photos, links, and both themes must stay 100% intact. Micro-interactions were added as classes for this reason.
- Walkthrough video at `/hero-video.mp4` in `public`, wired into hero; poster fallback retained for load time.
- Menu shows exactly nine listed dishes (Chicken Biriyani, American Chop Suey, Tandoori Chicken, Chicken Noodles, Chicken Fried Rice, Egg Parotta, Parotta & Pepper Chicken, Chicken Chilli Parotta, Empty Biriyani) with no prices or descriptions.
- Verified Visit details: WPQW+QPM, Karunya Nagar, Boluvampatti, Madawarayapuram, Tamil Nadu 641114, India; phone as tap-to-call link; ₹200–₹400 per person; Dine-in, Takeaway, Delivery; "Get directions" links to Google Maps with this address.
- Stack follows global instructions in `.bolt/prompt` (Vite React, Tailwind, lucide-react, `@/` alias). Typecheck and build pass after theme and micro-interaction work.

## Open questions & assumptions

- Dish/restaurant photos: using sourced restaurant imagery; verify they match the real venue.
- No verified About content beyond the original prompt — kept concise; await additional verified details.
- No opening hours available; omitted deliberately.
- Light-mode palette (warm ivory) was inferred; confirm user is happy with the specific light tones.
- Spotlight/magnetic classes are mapped to menu cards and existing CTAs since no booking/amenity cards exist; confirm placement matches user intent, and reuse classes on any future booking widgets.