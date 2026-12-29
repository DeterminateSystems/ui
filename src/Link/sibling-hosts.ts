/** Determinate Systems' sites, with their subdomains. */
export const SIBLING_HOSTS: readonly string[] = [
  "determinate.systems",
  "flakehub.com",
  "zero-to-nix.com",
];

/** Subdomains of ours that other companies run, so never siblings. */
export const THIRD_PARTY_HOSTS: readonly string[] = [
  "status.determinate.systems",
  "trust.determinate.systems",
];
