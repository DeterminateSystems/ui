const THIRD_PARTY_HOSTS = new Set(["status.determinate.systems", "trust.determinate.systems"]);

/** Determinate Systems' sites, with their subdomains. */
export const SIBLING_HOSTS = ["determinate.systems", "flakehub.com", "zero-to-nix.com"] as const;

/** Whether a hostname is one of `hosts` or a subdomain of one. */
export function isSiblingHost(hostname: string, hosts: readonly string[] = SIBLING_HOSTS): boolean {
  if (THIRD_PARTY_HOSTS.has(hostname)) {
    return false;
  }
  return hosts.some((host) => hostname === host || hostname.endsWith(`.${host}`));
}

/** The query parameter for a visitor's PostHog id. */
export const PHID_PARAM = "phid";

export function hasOrigin(href: string): boolean {
  return /^([a-z][a-z\d+.-]*:|\/\/)/i.test(href.trim());
}

export function newTabRel(href: string, hosts: readonly string[]): string {
  if (!hasOrigin(href)) {
    return "noopener";
  }
  try {
    return isSiblingHost(new URL(href, "https://determinate.systems").hostname, hosts)
      ? "noopener"
      : "noopener noreferrer";
  } catch {
    return "noopener noreferrer";
  }
}

const pending = new WeakMap<
  HTMLAnchorElement,
  { clean: string; tagged: string; timer: ReturnType<typeof setTimeout> }
>();

export function attachVisitor(link: HTMLAnchorElement, id: string, hosts: readonly string[]): void {
  if (!id) {
    return;
  }
  try {
    const url = new URL(link.href);
    if (url.hostname === window.location.hostname) {
      return;
    }
    if (!isSiblingHost(url.hostname, hosts)) {
      return;
    }
    const previous = pending.get(link);
    // Still the link it tagged, or a new href to keep.
    const clean =
      previous !== undefined && link.href === previous.tagged
        ? previous.clean
        : link.getAttribute("href");
    if (clean === null) {
      return;
    }
    if (previous) {
      clearTimeout(previous.timer);
    }
    url.searchParams.set(PHID_PARAM, id);
    const tagged = url.toString();
    link.href = tagged;
    const timer = setTimeout(() => {
      pending.delete(link);
      if (link.href === tagged) {
        link.setAttribute("href", clean);
      }
    }, 500);
    pending.set(link, { clean, tagged, timer });
  } catch {}
}
