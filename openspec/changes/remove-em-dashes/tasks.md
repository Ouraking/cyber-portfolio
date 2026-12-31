# Tasks

## 1. Baseline

- [x] 1.1 Create a branch from an up-to-date `main`. Verify `npm run check` exits 0, and save the visible text, metadata and JSON-LD of the home page, `/resume`, the 404 page and all four case studies outside the repository.

## 2. Page copy

- [x] 2.1 Apply the `src/lib/site.ts` and `src/data/` rows of the table in design Decision 1. Verify each new string matches the table.
- [x] 2.2 Apply the resume list separator and the two placeholder warnings from the same table. Verify by temporarily setting one education field to `[UNIVERSITY NAME: TODO]` that both warnings appear without em dashes and `alumniOf` is omitted, then restore the field.

## 3. Metadata and email

- [x] 3.1 Apply the title, alternative text, description and JSON-LD changes in design Decision 2. Verify the rendered metadata of the home page, `/resume` and one case study matches the table.
- [x] 3.2 Change the contact email subject in `src/components/sections/contact.tsx`. Verify with an intercepted request, without sending a real email, that the subject reads "Portfolio contact (Security role): Ada Lovelace".

## 4. Placeholder check and README

- [x] 4.1 Update the placeholder format and check in the comments of `src/data/education.ts` and `src/lib/jsonld.ts`, and in `README.md`. Verify the documented command returns nothing on the real data and finds a temporary `"[UNIVERSITY NAME: TODO]"` value.
- [x] 4.2 Reword the remaining em dashes in `README.md`. Verify none are left and every command, path and header value is unchanged.

## 5. Integration checks

- [x] 5.1 Parse the string literals, template strings and JSX text in `src`. Verify none contain an em dash, and that no en dash, double hyphen or spaced hyphen was introduced as a substitute.
- [x] 5.2 Run `npm run check` and `npm run build`. Verify both exit 0.
- [x] 5.3 In the production build, compare all seven pages from 1.1 with the saved text. Verify visible text, metadata and JSON-LD contain no em dashes, every wording difference is listed in the design, and all numbers, frameworks and tool names are unchanged.
- [x] 5.4 View the home page, one case study and `/resume` at 1440px and 390px, `/resume` in print, and the social preview image. Verify the reworded text does not overflow or wrap badly.

## Workflow follow-up

- Update "Hero positioning unchanged" in `sync-profile-content` to allow the new primary line before that change is archived.
- Update any inbox filter that matches the old contact email subject.
- Archive this change after it is merged and checked on the live site.
