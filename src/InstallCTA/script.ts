import { InstallTarget } from "./types";

/** The systems with a panel of their own: what a reader can choose and store. */
export const PANEL_TARGETS = [
  InstallTarget.MacOS,
  InstallTarget.WSL,
  InstallTarget.Linux,
] as const;

/** A short, attribute-friendly word for each target: `data-os="wsl"`. */
export const INSTALL_TARGET_SLUGS = {
  [InstallTarget.MacOS]: "macos",
  [InstallTarget.WSL]: "wsl",
  [InstallTarget.Linux]: "linux",
  [InstallTarget.NixOS]: "nixos",
} as const satisfies Record<InstallTarget, string>;

export type InstallTargetSlug =
  (typeof INSTALL_TARGET_SLUGS)[keyof typeof INSTALL_TARGET_SLUGS];

export interface InstallTargetScriptOptions {
  /**
   * The `localStorage` key `InstallCTA` remembers the reader's choice under:
   * pass the card's `storageKey`. Without one, only the user agent counts.
   */
  storageKey?: string;

  /** The attribute on `<html>` to set. Defaults to `data-install-target`. */
  attribute?: string;
}

/**
 * A script for the page's `<head>` that works out, before first paint, the
 * install target `InstallCTA` will open on once hydrated, and puts its slug
 * on `<html>` for a stylesheet to key off. It decides as the card does: the
 * reader's stored choice, if it's a system with a panel, or else
 * `detectInstallTarget`'s guess from the user agent, which isn't stored.
 *
 * Plain ES5, as it runs before any bundle: the guess repeats
 * `detectInstallTarget`'s rules, so change the two together.
 *
 *   <script dangerouslySetInnerHTML={{ __html: installTargetScript({ storageKey }) }} />
 */
export function installTargetScript({
  storageKey,
  attribute = "data-install-target",
}: InstallTargetScriptOptions = {}): string {
  const stored = Object.fromEntries(
    PANEL_TARGETS.map((target) => [target, INSTALL_TARGET_SLUGS[target]]),
  );
  const slug = (target: InstallTarget) =>
    JSON.stringify(INSTALL_TARGET_SLUGS[target]);

  return `(function(){try{
var s=${JSON.stringify(stored)},k=${JSON.stringify(storageKey ?? null)},t=null;
if(k!==null){try{t=localStorage.getItem(k)}catch(e){}}
var u=navigator.userAgent,v=Object.prototype.hasOwnProperty.call(s,t)?s[t]
:u.indexOf("Windows")>=0?${slug(InstallTarget.WSL)}
:u.indexOf("Linux")>=0&&u.indexOf("Android")<0?${slug(InstallTarget.Linux)}
:${slug(InstallTarget.MacOS)};
document.documentElement.setAttribute(${JSON.stringify(attribute)},v);
}catch(e){}})()`;
}
