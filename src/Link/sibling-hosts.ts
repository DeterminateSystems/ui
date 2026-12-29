/**
 * Determinate Systems' sites: the one list to edit. A host covers its subdomains, and a `!` leaves
 * one out.
 */
export const SIBLING_HOSTS: readonly string[] = [
  "determinate.systems",
  "flakehub.com",
  "zero-to-nix.com",
  "!status.determinate.systems",
  "!trust.determinate.systems",
];
