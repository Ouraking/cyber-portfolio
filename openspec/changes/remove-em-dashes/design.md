# Design

## Context

See [proposal.md](proposal.md) for motivation and [specs/site-copy/spec.md](specs/site-copy/spec.md) for requirements.

Most copy lives in `src/data/` and `src/lib/site.ts`, and one string often feeds several places. `SITE.primaryLine`, for example, appears in the hero, the resume header, the resume description and the social preview image. Editing the source string updates them all.

## Goals / Non-Goals

**Goals:**
- Give the owner the exact new wording to review before it is applied.
- Choose punctuation sentence by sentence, so each one still reads naturally.

**Non-Goals:**
- Any other copy edits, including the RHCSA target date.
- Rewriting em dashes in code comments, except the three that describe the placeholder format.
- Adding an automated rule that blocks em dashes in future edits.

## Decisions

### 1. Exact wording for page copy

Only the changed part of each string is shown.

| Location | Now | New |
|---|---|---|
| `site.ts` primary line | Security engineer — identity, cloud, and vulnerability management | Security engineer for identity, cloud, and vulnerability management |
| `site.ts` about | …vulnerability management — Rapid7 InsightVM and InsightIDR as the enterprise tooling, and a home lab… | …vulnerability management, with Rapid7 InsightVM and InsightIDR as the enterprise tooling and a home lab… |
| `site.ts` about | …the stakes highest — the users are minors… | …the stakes highest: the users are minors… |
| `building.ts` home lab | Self-hosted security architecture lab running Proxmox, pfSense, Wazuh, Docker, and Home Assistant OS — where I test what I design. | Self-hosted security architecture lab where I test what I design, running Proxmox, pfSense, Wazuh, Docker, and Home Assistant OS. |
| `certifications.ts` RHCSA | Linux system administration — users, storage… | Linux system administration: users, storage… |
| `education.ts` B.A. Education | …special-education background — translating… | …special-education background, translating… |
| `now.ts` Focus | …attack paths — Kerberoasting, AS-REP roasting, and Pass-the-Hash — in a self-hosted lab… | …attack paths (Kerberoasting, AS-REP roasting, and Pass-the-Hash) in a self-hosted lab… |
| `now.ts` Research | …conferences — an argument I'm developing that offline-first EdTech design is also… | …conferences. The argument I'm developing is that offline-first EdTech design is also… |
| `projects.ts` Zero Trust, context | …was Zero Trust — never trust, continuously verify — rather than… | …was Zero Trust (never trust, continuously verify) rather than… |
| `projects.ts` Zero Trust, outcome | …the test scenarios — 100% enforcement, zero failures. | …the test scenarios: 100% enforcement, zero failures. |
| `projects.ts` Zero Trust, note | …policy outcomes — no tenant identifiers… | …policy outcomes, with no tenant identifiers… |
| `projects.ts` Network, context | …applied at once — PCI-DSS, HIPAA, and GLBA — and the design… | …applied at once (PCI-DSS, HIPAA, and GLBA), and the design… |
| `projects.ts` Cloud, context | …weaker in transit — the lift-and-shift works… | …weaker in transit: the lift-and-shift works… |
| `projects.ts` Cloud, approach | …stops a deletion — accidental or malicious — from being final. | …stops a deletion, accidental or malicious, from being final. |
| `projects.ts` Audit, summary outcome | …the organization can sequence — control families, owners, and a path… | …the organization can sequence, with control families, owners, and a path… |
| `projects.ts` Audit, context | …would not have been useful — the organization needed… | …would not have been useful, because the organization needed… |
| `projects.ts` Audit, outcome | …remediation roadmap — control families, owners, and an ordered path… | …remediation roadmap, with control families, owners, and an ordered path… |
| Resume, "Also building" list | Home lab — Self-hosted… | Home lab: Self-hosted… |
| Resume placeholder warning | Education still holds placeholders — fill in… | Education still holds placeholders. Fill in… |
| Credentials placeholder warning | Placeholder content — fill in… | Placeholder content. Fill in… |

The home lab description stays one sentence because `sync-profile-content` requires one-sentence descriptions there. The research wording still says the argument is being developed, which the same change requires.

**Alternative considered:** replace every em dash with a comma or hyphen automatically. That is quicker, but it would leave run-on sentences and break the paired ones.

### 2. Titles and metadata use the site's existing separator

Page titles already use a vertical bar, such as "Resume | Koffi Jean-Marie Amedjonekou".

| Location | New |
|---|---|
| `layout.tsx` site name | `${SITE.name} \| Security Portfolio` |
| `work/[slug]/page.tsx` social title | `${project.title} \| ${SITE.name}` |
| `jsonld.ts` profile page name | `${SITE.name} \| ${SITE.role}` |
| `og-card.tsx` image alternative text | `${SITE.name}, ${SITE.role}` |
| `resume/page.tsx` description | `${SITE.name}. ${SITE.primaryLine}.` |
| `contact.tsx` email subject | `Portfolio contact (${track}): ${name}` |

The alternative text uses a comma because screen readers may read a vertical bar aloud.

### 3. Correct the placeholder check

The documented placeholder format becomes `[BRACKETED: TODO]`, and the check becomes:

```bash
grep -n '"\[.*TODO\]"' src/data/education.ts   # must return nothing
```

It matches only quoted values, so it ignores the comment that explains the format. The runtime guard looks for the word "TODO", so it needs no change. The three comments that quote the format, two in `education.ts` and one in `jsonld.ts`, change with it.

### 4. README

Labels followed by an em dash take a colon, and sentences follow the same approach as the page copy. Commands, paths and header values do not change.

## Risks / Trade-offs

- [Rewording changes the meaning of a security claim] → The wording is listed above for review, and numbers, frameworks and tool names are compared before and after.
- [An inbox filter matches the old email subject] → The start, "Portfolio contact (", stays the same. Only filters that include the em dash are affected.
- [Social networks show old preview text] → Harmless. It updates when their caches expire.
- [Em dashes return in later edits] → Accepted. The spec records the rule, and a lint rule can be added later if needed.
