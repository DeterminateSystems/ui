/**
 * The brand's colours, as a control's or a badge's tone: on brand, rather
 * than a status. Rich blue isn't one, as it's `primary`'s own; nor is dark
 * blue, all but black on the dark page. Their colours are in the tokens,
 * one for text (`colors.orange`) and one solid (`colors.orangeSolid`).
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
