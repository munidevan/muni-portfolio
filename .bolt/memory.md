# Project memory

## Product intent & audience

- Single-page personal developer portfolio for **Muni Devan** — Full Stack Developer | AI Developer, Tamil Nadu, India; CSE student.
- Fully redesigned into a premium, futuristic "2026" portfolio; original sections upgraded and new ones added.
- Sections: Hero → About (bento) → Skills → Featured Projects → Experience & Education timeline → Services → Contact, plus Footer and a custom 404 page.
- Audience: prospective clients/employers; anonymous browsing; contact form submissions persist to Supabase (no auth for visitors).
- Owner requires no fake information: no invented stats, no fabricated project URLs; unfinished projects must not be claimed as deployed — GitHub/Live Demo show "coming soon" until real links exist.

## Brand personality & voice

- Honest, professional, growth-oriented; presents student/early-career status truthfully (e.g., availability badge, count-up stats using only real figures like "4+ AI projects built").
- Hero greets with "Muni Devan" and typing effect cycling "Full Stack Developer" / "AI Developer".

## Visual design & UX direction

- Deep black background (#050505) with electric blue and cyan accents; premium glassmorphism cards; gradient lighting glows; subtle floating background particles.
- Typography: Space Grotesk display; monospace/accents retained in spirit — modern hierarchy with generous spacing.
- Hero: gradient headline, typing animation, Explore Projects / Contact Me buttons, social links, pulsing availability badge.
- About: bento-grid layout with story, AI/full-stack/UI-UX interest cards, and animated count-up statistics.
- Skills: ten interactive cards (Python, JavaScript, React, HTML, CSS, FastAPI, SQL, AI/Agentic AI, UI/UX Design, Git/GitHub) with level bars and one-line notes.
- Projects: four real projects (NATIVO, BASHA, ShopBot, AI Resume Analyzer) as premium cards with category badges, tech tags, hover animations.
- Experience & Education: elegant timeline with "Ongoing"/milestone treatment.
- Services: Web Development, AI Integration, UI/UX Design, Application Development.
- Chrome/UX: branded preloader, custom cursor ring (desktop only), sticky transparent navbar with animated section indicators, smooth scrolling, scroll-reveal animations, back-to-top button, keyboard-visible focus rings, accessible contrast.
- Extras: custom 404, full SEO metadata, SVG favicon, optimized images, responsive across mobile/tablet/desktop.
- All personal content centralized in `src/data/content.ts` with an "EDIT HERE" TODO guide; clean reusable components.

## Decisions, constraints & rationale

- Owner-supplied design system explicitly requested: #050505 base, blue/cyan accents, bento grids, particles, custom cursor, preloader — carried over and expanded on prior black-and-blue theme.
- Honest placeholder policy: "coming soon" buttons for missing GitHub/demo links rather than invented URLs; stat figures only where owner provided them.
- Contact form's existing Supabase persistence preserved through redesign.

## Open questions & assumptions

- Open (TODOs in `src/data/content.ts`): real email address; LinkedIn URL; GitHub project links and live demo URLs for all four projects; college name and study period.
- Open: whether owner wants any admin view for contact messages beyond the Supabase dashboard.
- Assumption: Supabase project and contact-messages table remain provisioned and configured as built.