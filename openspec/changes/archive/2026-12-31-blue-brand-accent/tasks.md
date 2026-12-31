# Tasks

## 1. Baseline

- [x] 1.1 Create a branch from an up-to-date `main` and run `npm ci`. Verify `npm run check` and `npm run build` both exit 0 before any edit.
- [x] 1.2 Capture the current home page at 1440px and 390px in light and dark mode. Verify four reference screenshots exist outside the repository.

## 2. Colour tokens

- [x] 2.1 In `src/app/globals.css`, set the five brand and accent tokens for light mode, and `--accent` and `--accent-hover` for dark mode and `.band-dark`, to the values in design Decision 1. Leave the print block unchanged. Verify in the browser that the "View work" button and the GRC tab dot both compute to `rgb(0, 115, 230)`.
- [x] 2.2 Update the naming caveats in `globals.css` and the design system section of `README.md` to describe a blue accent, and note that `--brand` follows the GRC colour. Verify the only remaining "orange" in either file is `--color-pillar-orange`.
- [x] 2.3 Calculate the contrast of each token against every background, band and surface token in its mode. Verify `--accent` and `--accent-hover` reach 4.5:1, white on both solid fills reaches 4.5:1, and `--brand` reaches 3:1.

## 3. Hardcoded colours

- [x] 3.1 In `src/components/sections/hero-background.tsx`, replace the orange constant and `isOrange` as described in design Decision 2. Verify the glow, beams and pulses are blue at 1440px and 390px, and that the still frame is blue under reduced motion.
- [x] 3.2 Compare the hero with the screenshots from 1.2 and adjust opacity only within the limits in design Decision 2. Verify the headline and body text remain clearly readable over the backdrop.
- [x] 3.3 In `src/components/sections/work-grid.tsx`, change the fourth `PROJECT_EDGES` entry to `border-t-pillar-blue`. Verify the "Security Audit and Compliance" card has a blue top edge and the Offensive Security tab is still orange.
- [x] 3.4 In `src/components/og-card.tsx`, apply the two blues from design Decision 4. Verify the home page and one case-study preview image both render with a blue bar and role line.

## 4. Icons

- [x] 4.1 Change the fill in `src/app/icon.svg` to `#0073e6`. Verify it renders as a white K on blue.
- [x] 4.2 Regenerate `src/app/apple-icon.png` and `src/app/favicon.ico` from the SVG as described in design Decision 5. Verify the PNG is 180×180, the ICO holds three sizes including 16 and 32, both show the blue tile, and no script is left in the repository.

## 5. Integration checks

- [x] 5.1 Search `src` for `fa582d`, `d13f12`, `c2380f`, `ff6b42`, `9f2d0b`, `b83409`, `ff8f70` and `250 88 45`. Verify the only match is `--color-pillar-orange`.
- [x] 5.2 Run `npm run check` and `npm run build`. Verify both exit 0.
- [x] 5.3 In the production build, view the home page, one case study, `/resume` and the 404 page at 1440px and 390px in light and dark mode. Verify there is no orange outside the Offensive Security tab, keyboard focus is visible on links, tabs and form fields, and there are no console errors.
- [x] 5.4 Emulate print on `/resume` from light and dark mode. Verify links and labels are near-black on white.

## Workflow follow-up

- After deployment, check the tab icon and a shared link preview on the live site. Cached copies may take time to update.
- Before archiving `new-awesome-ui-ux`, review its `visual-design-system` delta, which still requires a cyan, violet and magenta gradient.
- Archive this change after it is merged and checked on the live site.
