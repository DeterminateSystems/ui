/**
 * The brand's colors, as a control's tone. Rich blue is `primary`'s, and
 * dark blue is all but black on the dark page. Each has a text color in the
 * tokens (`colors.orange`) and a solid one (`colors.orangeSolid`).
 */
export const BRAND_TONES = [
  "red",
  "yellow",
  "orange",
  "magenta",
  "violet",
  "skyBlue",
  "oceanBlue",
] as const;

export type BrandTone = (typeof BRAND_TONES)[number];

/** A bar's: a status, as `Badge`'s, or a brand color. */
export type BarTone =
  | "neutral"
  | "info"
  | "success"
  | "highlight"
  | "warning"
  | "danger"
  | BrandTone;
