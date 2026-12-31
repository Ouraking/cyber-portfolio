# Proposal

## Why

The owner wants em dashes removed. They appear 30 times across 25 text strings on the site, in page copy, link previews, structured data and the contact email subject. They also appear throughout the README.

## What Changes

- Every em dash that a visitor, search engine, social network or email recipient can see is replaced with a comma, colon, parentheses, a vertical bar or a small rewording.
- Facts, numbers, names and claims stay the same.
- The README is reworded the same way.
- The documented check for unfilled education placeholders is corrected. It currently matches its own explanatory comment, so it never returns nothing as the README says it must.

Code comments keep their em dashes, apart from the three that describe the placeholder format. Nobody using the site sees them. Archived and in-progress OpenSpec documents are not rewritten.

## Capabilities

### New Capabilities

- `site-copy`: punctuation rules for the text the site shows or sends.

### Modified Capabilities

_None. The only main spec is `brand-color`, which does not cover wording._

The unarchived change `sync-profile-content` has a requirement, "Hero positioning unchanged", that says the hero's primary line stays as it was. This change rewords that line to remove its em dash, so that requirement needs updating before `sync-profile-content` is archived.

## Impact

- **Content:** `src/data/` (`building`, `certifications`, `education`, `now`, `projects`) and `src/lib/site.ts`
- **Metadata and structured data:** `src/app/layout.tsx`, `src/app/resume/page.tsx`, `src/app/work/[slug]/page.tsx`, `src/components/og-card.tsx`, `src/lib/jsonld.ts`
- **Components:** `src/components/sections/contact.tsx`, `src/components/sections/credentials.tsx`
- **Docs:** `README.md`
- **Contact email:** the subject line format changes slightly, so any inbox filter that matches the em dash needs updating.
- **Dependencies and APIs:** none
