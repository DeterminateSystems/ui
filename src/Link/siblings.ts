// Subdomains of determinate.systems run by third parties: the status page and
// the trust center. Their analytics aren't ours, so links to them get neither
// the referrer nor a `phid`.
const THIRD_PARTY_HOSTS = new Set([
  "status.determinate.systems",
  "trust.determinate.systems",
]);

/** Whether a hostname is one of Determinate Systems' sites. */
export function isSiblingHost(hostname: string): boolean {
  if (THIRD_PARTY_HOSTS.has(hostname)) return false;
  return (
    hostname === "flakehub.com" ||
    hostname === "zero-to-nix.com" ||
    hostname === "determinate.systems" ||
    hostname.endsWith(".determinate.systems")
  );
}

/** The query parameter that carries a visitor's PostHog id to a sibling site. */
export const PHID_PARAM = "phid";

/** A URL with a scheme (`https:`, `mailto:`) or a protocol-relative one. */
export function hasOrigin(href: string): boolean {
  return /^([a-z][a-z\d+.-]*:|\/\/)/i.test(href.trim());
}

/** `rel` for a link that opens a new tab: a sibling site keeps the referrer. */
export function newTabRel(href: string): string {
  if (!hasOrigin(href)) return "noopener";
  try {
    return isSiblingHost(new URL(href, "https://determinate.systems").hostname)
      ? "noopener"
      : "noopener noreferrer";
  } catch {
    return "noopener noreferrer";
  }
}

/**
 * Sets `?phid=` on a link to a sibling site for this navigation only,
 * restoring the link right after so it stays clean. Links to this site, or
 * elsewhere, and visitors without an id are left alone.
 */
export function attachVisitor(link: HTMLAnchorElement, id: string): void {
  if (!id) return;
  try {
    const url = new URL(link.href);
    if (url.hostname === window.location.hostname) return;
    if (!isSiblingHost(url.hostname)) return;
    const original = link.getAttribute("href");
    url.searchParams.set(PHID_PARAM, id);
    link.href = url.toString();
    setTimeout(() => {
      if (original !== null) link.setAttribute("href", original);
    }, 500);
  } catch {
    // A malformed href: the browser handles the click.
  }
}
