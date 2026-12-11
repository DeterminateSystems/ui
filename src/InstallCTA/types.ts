/**
 * The systems the install card has a tab for.
 */
export enum InstallTarget {
  MacOS = "macOS",
  WSL = "Windows Subsystem for Linux (WSL)",
  Linux = "Linux",
  NixOS = "NixOS",
}

/** The command the WSL and Linux tabs give. */
export const INSTALL_COMMAND =
  "curl -fsSL https://install.determinate.systems/nix | sh -s -- install";

/** Where the macOS tab's download points. */
export const MACOS_PACKAGE_URL =
  "https://install.determinate.systems/determinate-pkg/stable/Universal";

/** NixOS already has Nix, so its tab leads to this guide instead. */
export const NIXOS_GUIDE_URL =
  "https://docs.determinate.systems/guides/nixos-installation";

export function parseInstallTarget(
  value: string | null | undefined,
): InstallTarget | undefined {
  return Object.values(InstallTarget).find((target) => target === value);
}

/**
 * Guesses the install target from a browser user agent. NixOS can't be told
 * apart from other Linux, and anything unrecognized gets macOS.
 *
 * @param userAgent The user agent. Defaults to the browser's `navigator.userAgent`.
 */
export function detectInstallTarget(
  userAgent = navigator.userAgent,
): InstallTarget {
  if (userAgent.includes("Windows")) {
    return InstallTarget.WSL;
  }

  // Android's user agent says Linux too, but it has no use for the installer.
  if (userAgent.includes("Linux") && !userAgent.includes("Android")) {
    return InstallTarget.Linux;
  }

  return InstallTarget.MacOS;
}
