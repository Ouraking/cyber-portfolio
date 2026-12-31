# Proposal

## Why

The site's brand colour is orange: the glow behind the hero, buttons, logo tile, links and icons. The owner wants it replaced with the blue already used for the "GRC and Compliance" domain (`#0073e6`), so the site reads as one blue identity.

## What Changes

- The hero backdrop (glow, light beams and pulses) changes from orange to the GRC blue.
- Solid brand fills change to the GRC blue: primary buttons, the logo tile, the ribbon badge, research labels and the skip link.
- Links, eyebrow labels, focus rings, underlines, large metrics and other small accents change to blue. Text uses a darker or lighter shade of the same blue where the exact value would be hard to read.
- The browser tab icon, Apple touch icon and social preview card change to blue.
- The GRC case study card in the work grid changes its top edge from orange to the GRC blue.
- The Offensive Security domain keeps orange as its category colour. The other domain colours do not change.

No layout, copy, routing or motion changes.

## Capabilities

### New Capabilities

- `brand-color`: which colour identifies the brand, where it applies, how readable it must be, and how it relates to the domain category colours.

### Modified Capabilities

_None. `openspec/specs/` holds no main specs yet._

The completed but unarchived change `new-awesome-ui-ux` has a `visual-design-system` delta that requires a cyan, violet and magenta gradient palette. The code no longer has that palette: the later Executive Hub design replaced it with the orange one. This change does not edit that delta, but it should be reviewed before it is archived.

## Impact

- **Code:** `src/app/globals.css`, `src/components/sections/hero-background.tsx`, `src/components/sections/work-grid.tsx`, `src/components/og-card.tsx`
- **Assets:** `src/app/icon.svg`, `src/app/favicon.ico`, `src/app/apple-icon.png`
- **Docs:** the design system section of `README.md`
- **Dependencies and APIs:** none
- **After release:** browsers and social networks cache icons and preview cards, so some visitors may see orange versions for a while.
