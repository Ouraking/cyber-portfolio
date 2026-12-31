# Design

## Context

See [proposal.md](proposal.md) for motivation and [specs/brand-color/spec.md](specs/brand-color/spec.md) for requirements.

Most of the orange comes from five tokens on `:root` in `src/app/globals.css` (`--brand`, `--accent`, `--accent-hover`, `--accent-solid`, `--accent-solid-hover`). `--accent` and `--accent-hover` are redeclared for dark mode and `.band-dark`, and again as near-black for print. Components use the tokens, so most of the site changes without component edits.

Four places cannot read the tokens and hold their own copy of the orange:

| Place | Why it is hardcoded |
|---|---|
| `hero-background.tsx` | A canvas needs literal colour values |
| `og-card.tsx` | The image renderer does not load the site's CSS |
| `icon.svg` | A standalone file |
| `favicon.ico`, `apple-icon.png` | Raster files |

The GRC tab is the third entry in `SKILL_DOMAINS`, so it takes the third colour in `domain-tabs.tsx`: `--color-pillar-blue`, `#0073e6`.

## Goals / Non-Goals

**Goals:**
- Keep one source for the brand blue in CSS, so the brand and the GRC tab cannot drift apart.
- Keep the existing token names and roles.

**Non-Goals:**
- Changing the domain colours, or the order they are assigned in.
- Changing the button focus ring. It is drawn at 50% opacity and is below 3:1 with the current orange as well as the new blue. That is a separate accessibility fix.
- Changing `repo-banner.svg`, which is teal and gold and is not part of the site.

## Decisions

### 1. Point `--brand` at the GRC colour, and give text its own shades

| Token | Light | Dark mode and dark bands | Lowest contrast |
|---|---|---|---|
| `--brand` | `var(--color-pillar-blue)` | same | 4.15 light, 3.26 dark (decoration and large text) |
| `--accent-solid` | `var(--brand)` | same | 4.57 with white text |
| `--accent-solid-hover` | `#005bb8` | same | 6.59 with white text |
| `--accent` | `#005bb8` | `#4da3ff` | 5.98 light, 5.68 dark |
| `--accent-hover` | `#004c99` | `#85c0ff` | 7.65 light, 7.80 dark |

Contrast is the lowest value across every background, band and surface token in that mode.

**Why:** `#0073e6` is 4.57:1 on white but 4.15:1 on `--surface-2` and as low as 3.26:1 on dark surfaces, so it cannot be used for all small text. The orange palette was split the same way for the same reason.

**Alternatives considered:**
- *Use `#0073e6` everywhere.* Exact match, but small links would fail 4.5:1 on tinted and dark surfaces.
- *Repeat the hex in `--brand`.* Works, but the two values could drift. `--color-pillar-blue` is declared in `@theme static`, so it always exists on `:root`.

### 2. Keep a literal colour in the hero canvas

Replace the `ORANGE` constant with `BRAND = "0 115 230"` and rename `isOrange` to `isBrand`. The CSS glow uses `bg-brand/15` and follows the token.

**Why:** reading the token with `getComputedStyle` would add parsing for a value that does not change at runtime. A comment will point to the token.

The blue has roughly two thirds of the orange's luminance, so the beams may look fainter. Start with the current opacities (0.34 for beams, 15% for the glow) and raise them only if the backdrop looks flat next to the current site. Upper limits are 0.5 and 25%, so the backdrop stays behind the text. The side-by-side comparison did look faint, so the final values are 0.5 for beams and 20% for the glow.

### 3. Give the GRC work card the GRC blue

In `work-grid.tsx`, change the fourth entry of `PROJECT_EDGES` from orange to blue. The fourth project is the GRC case study.

**Why:** it is the only remaining orange outside the Offensive Security tab, and it sits on the GRC project. The featured card is also blue, but it fills its own row, so no two blue cards sit side by side on desktop.

**Alternative considered:** map edge colours to project categories. That is cleaner in the long run, but it is a larger change than this request needs.

### 4. Use a readable blue in the social preview

In `og-card.tsx`, use `#0073e6` for the accent bar and `#4da3ff` for the role line. Preview cards are usually shown much smaller than 1200px, where the lighter shade is easier to read.

### 5. Regenerate the raster icons from `icon.svg`

Change the fill in `icon.svg`, then render from it with `sharp`, which is already installed with Next.js. Keep the current formats: `apple-icon.png` at 180×180 with square corners, and `favicon.ico` with three sizes including 16 and 32. `sharp` cannot write ICO files, so the script wraps the PNGs in an ICO container. The script is temporary and is not committed.

## Risks / Trade-offs

- [The brand blue now matches the GRC tab, so GRC could look like the "main" domain] → Accepted, because the match is the request. Each tab still has its own label and position.
- [Links may be harder to notice beside blue category edges] → Links keep their bold weight, arrow icons and hover underline.
- [Cached icons and preview cards may stay orange after release] → Harmless. Refresh the LinkedIn preview with its Post Inspector if needed.
- [Changing the GRC tab colour later would also change the brand] → Intended, and noted in the token comment.

## Migration Plan

Release through the normal pull request and Vercel deployment. To roll back, revert the commit. No data or configuration is involved.
