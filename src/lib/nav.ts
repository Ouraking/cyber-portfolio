/**
 * Shared by the navbar and the footer so the two can never drift apart.
 *
 * Hrefs are absolute (`/#work`, not `#work`) so a link clicked from a
 * sub-route such as /work/zero-trust-iam navigates home and then scrolls,
 * rather than looking for an anchor that does not exist on that page.
 *
 * `id` must match the section's DOM id — the navbar's scroll-spy observer
 * looks each one up by it.
 */
export interface NavLink {
  href: string;
  id: string;
  label: string;
}

export const NAV_LINKS: NavLink[] = [
  { href: "/#skills", id: "skills", label: "Domains" },
  { href: "/#work", id: "work", label: "Work" },
  { href: "/#research", id: "research", label: "Research" },
  { href: "/#credentials", id: "credentials", label: "Credentials" },
  { href: "/#contact", id: "contact", label: "Contact" },
];
