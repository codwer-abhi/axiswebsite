# Project memory

## Product intent & audience

- Multi-page React website (Vite + React), hospitality/hotel themed — inferred from modern hotel lobby photography used for hero and blog visuals.
- Pages: landing (hero, journal preview section), Blog/Journal page, footer; user communicates in Hindi/Hinglish, responses in Hindi.
- Site direction: premium, content-rich marketing site with blog ("Journal") carrying hospitality insights.

## Brand personality & voice

- Premium, lively, "attractive" feel; user values visual richness and animation (animated site, attractive landing page, scroll/cursor effects requested).

## Visual design & UX direction

- Real photography sourced from Pexels (hotel lobby imagery); images must be verified/working URLs.
- Hero uses layered image treatment with overlay; ambient animated background and smooth reveal animations on landing.
- Blog page: featured article, category filters, reading time, responsive article cards; hover effects on cards/images.
- Motion style: subtle ambient background motion + hero reveal; avoid heavy animation.
- Global motion layer (new): scroll progress bar at top, viewport-based scroll-reveal on sections across routes, and desktop-only custom cursor with blue water-glow plus water ripple on click.
- Motion must respect reduced-motion preferences and be disabled on mobile/touch devices (safety + performance rationale).
- Journal link present in both navigation and footer.

## Decisions, constraints & rationale

- Framework: Vite + React; JS with PropTypes (no TypeScript yet).
- New pages get routes plus nav/footer links added in the same change.
- Verification workflow: browser error check → fix → `npm run lint` → production build must both pass before closing a bug fix; lint is blocking.
- Icon imports limited to exports that exist in the installed icon library (e.g., `Instagram` unavailable; `Mail` used); icon library assumed lucide-react (unconfirmed).
- Escape apostrophes in marketing copy (react/no-unescaped-entities).
- Reusable component pattern (~4 shared components) with PropTypes validation.
- Cursor/water effects implemented as a global motion layer so they persist across all routes.

## Open questions & assumptions

- Icon library assumed lucide-react (unconfirmed).
- Exact business details, audience, and brand identity still not fully specified.
- Whether PropTypes should later be replaced with TypeScript types.
- Whether water cursor color (blue) should eventually tie to a defined brand palette once brand colors are specified.