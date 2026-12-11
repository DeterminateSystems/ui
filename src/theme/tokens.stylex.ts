import * as stylex from "@stylexjs/stylex";

/*
  The design tokens every component styles itself with. Each group is a set
  of CSS variables (`defineVars`), so a theme can replace any of them with
  `stylex.createTheme`; only media queries, which can't be variables, are
  constants.

  Colours that differ between schemes are `light-dark()` pairs. Which half
  applies follows the `color-scheme` of the element it's used on, inherited
  from the nearest ancestor that sets one: the reset sets `light dark` on
  `:root`, so the OS decides, and `ColorProvider` sets `light` or `dark` on
  its root once the reader picks. No component needs a dark-mode rule.

  The values are security.determinate.systems' (`src/styles.css` there), the
  house look we're building toward: shadcn-style semantic roles, Tailwind's
  grays on the light side, the Determinate surface scale on the dark side,
  and brand blue for the one loud control.
*/

/*
  The raw palette. Local, so components reach for the semantic `colors`
  below rather than a hex value.
*/
const palette = {
  white: "#ffffff",
  // Tailwind's grays, for the light scheme.
  gray50: "#f9fafb",
  gray100: "#f3f4f6",
  gray200: "#e5e7eb",
  gray300: "#d1d5db",
  gray600: "#4b5563",
  gray900: "#111827",
  // The Determinate dark surfaces, each a step up from the page.
  darkPage: "#0b0b10",
  darkSurface1: "#13131a",
  darkSurface2: "#1c1c27",
  darkSurface3: "#252532",
  darkBorder: "#2c2c3e",
  darkBorderStrong: "#41415a",
  grayLight: "#b3b3b3",
  // Brand hues moved for code: each stays 4.5:1 or better against the
  // code well (`colors.muted`) in its scheme.
  orangeDark: "#b4530f",
  orangeLight: "#f39a4d",
  magentaLight: "#f06bb8",
  violetLight: "#b57ae0",
  richBlueLight: "#6fa8ee",
} as const;

/**
 * The Determinate brand palette, whole: fixed values, the same in either
 * scheme. Components reach for `colors`' roles first; these are for what
 * the roles don't cover, like an illustration or a status.
 */
export const brand = stylex.defineConsts({
  red: "#ec2c5b",
  yellow: "#faa61a",
  orange: "#ea741f",
  magenta: "#cd1e88",
  violet: "#8b2cbf",
  skyBlue: "#1e9fd9",
  oceanBlue: "#086bb5",
  richBlue: "#0d4d9c",
  darkBlue: "#1f1953",
  light: "#ededef",
  gray: "#545454",
  black: "#231f20",
  veryBlack: "oklch(0.13 0.028 261.692)",
  white: "#ffffff",
});

/** Media queries, as keys for a property's conditions. */
export const media = stylex.defineConsts({
  sm: "@media (min-width: 40rem)",
  reducedMotion: "@media (prefers-reduced-motion: reduce)",
});

export const colors = stylex.defineVars({
  /** The page behind everything. */
  background: `light-dark(${palette.white}, ${palette.darkPage})`,
  /** Body text. */
  foreground: `light-dark(${palette.gray900}, ${palette.white})`,

  /** A card on the page. */
  card: `light-dark(${palette.white}, ${palette.darkSurface1})`,

  /** A well a step below its card, like a code block. */
  muted: `light-dark(${palette.gray50}, ${palette.darkSurface2})`,
  /** Supporting copy, a step back from the body. */
  mutedForeground: `light-dark(${palette.gray600}, ${palette.grayLight})`,

  /** The fill behind a hovered or selected quiet control, like a nav item. */
  accent: `light-dark(${palette.gray100}, ${palette.darkSurface3})`,

  border: `light-dark(${palette.gray200}, ${palette.darkBorder})`,
  /** A border under the pointer, on something you can click: a link card. */
  borderHover: `light-dark(${palette.gray300}, ${palette.darkBorderStrong})`,

  /** The one loud control on a page: a filled button. */
  primary: brand.richBlue,
  primaryHover: brand.oceanBlue,
  primaryForeground: palette.white,

  /** Links in running text. */
  link: `light-dark(${brand.richBlue}, ${brand.skyBlue})`,

  /** The focus outline. */
  ring: brand.oceanBlue,

  /** A terminal window's three controls, as macOS draws them. */
  windowClose: "#ff5f57",
  windowMinimize: "#febc2e",
  windowZoom: "#28c840",
});

/**
 * Code's colours, from the brand palette. `Highlight`'s Shiki theme maps
 * TextMate scopes to these, so code follows the color scheme like
 * everything else.
 */
export const syntax = stylex.defineVars({
  /** Anything without a rule of its own. */
  plain: `light-dark(${palette.gray900}, ${palette.white})`,
  comment: `light-dark(${palette.gray600}, ${palette.grayLight})`,
  /** Keywords, and operators like `|`. */
  keyword: `light-dark(${brand.magenta}, ${palette.magentaLight})`,
  /** Commands, functions, and what's called. */
  function: `light-dark(${brand.oceanBlue}, ${brand.skyBlue})`,
  string: `light-dark(${palette.orangeDark}, ${palette.orangeLight})`,
  /** Numbers, constants, and a command's flags. */
  constant: `light-dark(${brand.violet}, ${palette.violetLight})`,
  /** Variables, attributes and keys. */
  variable: `light-dark(${brand.richBlue}, ${palette.richBlueLight})`,
});

/*
  Fonts are named, not shipped: a page loads Work Sans and Fira Code itself
  (the README has the tags), and the fallbacks stand in until it does.
*/
export const fonts = stylex.defineVars({
  sans: '"Work Sans Variable", "Work Sans", ui-sans-serif, system-ui, sans-serif',
  mono: '"Fira Code Variable", "Fira Code", "Fira Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
});

export const fontSizes = stylex.defineVars({
  xs: "0.75rem",
  sm: "0.875rem",
  base: "1rem",
  lg: "1.125rem",
  xl: "1.25rem",
  /** Code in running text: relative, so it follows the text around it. */
  inlineCode: "0.875em",
});

export const fontWeights = stylex.defineVars({
  medium: "500",
  semibold: "600",
});

export const lineHeights = stylex.defineVars({
  tight: "1.3",
  normal: "1.5",
  relaxed: "1.625",
});

/** A 4px scale. */
export const space = stylex.defineVars({
  xxs: "0.25rem",
  xs: "0.5rem",
  sm: "0.75rem",
  md: "1rem",
  lg: "1.5rem",
  xl: "2rem",
});

/** Fixed dimensions: controls and the icons inside them. */
export const sizes = stylex.defineVars({
  /** A quiet control's height, like a nav item or a tab. */
  control: "2.25rem",
  /** A small control inside something else, like a copy button. */
  controlSm: "2rem",
  /** A terminal window's control dots. */
  dot: "0.625rem",
  iconXs: "0.875rem",
  iconSm: "1rem",
  iconMd: "1.125rem",
  /** An image that stands in for an icon, like the macOS package. */
  iconLg: "1.5rem",
  /**
   * How wide a card grows before it stops: room for the install command on
   * one line, in the mono font at the small size.
   */
  cardMax: "48rem",
});

export const radii = stylex.defineVars({
  /** Small controls: a nav item, a copy button. */
  sm: "0.375rem",
  /** A well inside a card, like a code block. */
  md: "0.75rem",
  /** A card. */
  lg: "1rem",
  /** A pill: the primary button. */
  full: "9999px",
});

export const motion = stylex.defineVars({
  /**
   * The site's hover, at an unhurried pace; nothing, for a reader who has
   * asked for less motion. Every transition takes its time from here.
   */
  duration: {
    default: "300ms",
    "@media (prefers-reduced-motion: reduce)": "0s",
  },
  easing: "cubic-bezier(0.4, 0, 0.2, 1)",
});
