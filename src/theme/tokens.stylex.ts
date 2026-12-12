import * as stylex from "@stylexjs/stylex";

/*
  The design tokens every component styles itself with. Each group is a set
  of CSS variables (`defineVars`), so a theme can replace any of them with
  `stylex.createTheme`; only media queries, which can't be variables, are
  constants.

  Colors that differ between schemes are `light-dark()` pairs. Which half
  applies follows the `color-scheme` of the element it's used on, inherited
  from the nearest ancestor that sets one: the reset sets `light dark` on
  `:root`, so the OS decides, and the head script and `ColorSchemeToggle`
  set `light` or `dark` on `<html>` (`src/color-scheme.ts`). No component needs a dark-mode rule.

  The values start from security.determinate.systems' (`src/styles.css`
  there), the house look we're building toward: shadcn-style semantic
  roles, the Determinate surface scale on the dark side, grays tinted to
  match it on the light side, and brand blue for the one loud control.
*/

/*
  The raw palette. Local, so components reach for the semantic `colors`
  below rather than a hex value.
*/
const palette = {
  white: "#ffffff",
  // The light scheme's grays, tinted with the same blue-violet as the dark
  // surfaces below, so the two schemes are one family.
  gray50: "#f8f8fa",
  gray100: "#f1f1f4",
  gray200: "#e4e4ea",
  gray300: "#d0d0da",
  gray600: "#55556a",
  gray900: "#13131a",
  // The Determinate dark surfaces, each a step up from the page.
  darkPage: "#0b0b10",
  darkSurface1: "#13131a",
  darkSurface2: "#1c1c27",
  darkSurface3: "#252532",
  darkBorder: "#2c2c3e",
  darkBorderStrong: "#41415a",
  grayLight: "#b5b5c4",
} as const;

/** The status colors' deep shades: text in the light scheme, fills in both. */
const status = {
  info: "#0a5cad",
  success: "#11663f",
  highlight: "#5b45ab",
  warning: "#834d00",
  danger: "#b0242a",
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
  md: "@media (min-width: 48rem)",
  lg: "@media (min-width: 64rem)",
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

  /*
    Status colors, for admonitions, badges and buttons that say something
    about what they're on. Not the brand's hues, on purpose: a warning
    shouldn't look like a logo. Each is a deep shade for the light scheme
    and a pale one for the dark, after Radix's text steps, and stays 4.5:1
    or better on a 12% tint of itself over any surface in its scheme. Tints
    of them (a badge's fill, a callout's) are mixed in place.
  */
  /** Something to know: a note. */
  info: `light-dark(${status.info}, #70b8ff)`,
  /** Something that worked, or a tip: "Stable", "Passed". */
  success: `light-dark(${status.success}, #3dd68c)`,
  /** Something new or important: "New", "Beta". */
  highlight: `light-dark(${status.highlight}, #baa7ff)`,
  /** Something to be careful of: "Deprecated". */
  warning: `light-dark(${status.warning}, #ffca16)`,
  /** Something wrong or destructive: "Removed", "Failed". */
  danger: `light-dark(${status.danger}, #ff9592)`,

  /*
    The same, solid, for a filled control with white text on it: the deep
    shades, in both schemes, each 6.5:1 or better against white.
  */
  infoSolid: status.info,
  successSolid: status.success,
  highlightSolid: status.highlight,
  warningSolid: status.warning,
  dangerSolid: status.danger,

  /*
    The brand's own colors, for a control that's on brand rather than
    saying a status: FlakeHub's orange Sign up, say. As text, each is the
    brand color darkened (light) or lightened (dark) just enough for 4.5:1
    on the surface and on a 12% tint of itself, as the status colors are;
    the mix is noted. Rich blue is `primary`; dark blue is left out, as
    it's all but black on the dark page.
  */
  red: "light-dark(#c9254d, #ee4770)", // 15% black, 13% white
  yellow: `light-dark(#91600f, ${brand.yellow})`, // 42% black
  orange: `light-dark(#a85416, ${brand.orange})`, // 28% black
  magenta: "light-dark(#c31c81, #da56a6)", // 5% black, 25% white
  violet: `light-dark(${brand.violet}, #af6dd3)`, // 31% white
  skyBlue: `light-dark(#16729c, ${brand.skyBlue})`, // 28% black
  oceanBlue: `light-dark(${brand.oceanBlue}, #438fc7)`, // 24% white

  /*
    The same, solid: the brand color itself, in both schemes. Red is 6%
    darker, for white text at 4.5:1. Yellow, orange and sky blue are too
    light for white text (2 to 3:1), so they take `onBright`.
  */
  redSolid: "#de2956",
  yellowSolid: brand.yellow,
  orangeSolid: brand.orange,
  magentaSolid: brand.magenta,
  violetSolid: brand.violet,
  skyBlueSolid: brand.skyBlue,
  oceanBlueSolid: brand.oceanBlue,
  /** Text on a bright fill, dark in either scheme: 6:1 or better on yellow, orange and sky blue. */
  onBright: palette.gray900,

  /** The focus outline. */
  ring: brand.oceanBlue,

  /** A terminal window's three controls, as macOS draws them. */
  windowClose: "#ff5f57",
  windowMinimize: "#febc2e",
  windowZoom: "#28c840",
});

/*
  Code's colors, one set per scheme, from the brand palette. Each stays
  4.5:1 or better against the code well (`colors.muted`) in its scheme.
  Constants, so they're plain hex values at runtime too: the Expressive
  Code themes (`src/expressive-code.ts`) are built from them.
*/
export const codeLight = stylex.defineConsts({
  background: palette.gray50,
  border: palette.gray200,
  plain: palette.gray900,
  comment: palette.gray600,
  argument: "#3d3d50",
  keyword: "#cd1e88", // brand magenta
  function: "#086bb5", // brand ocean blue
  string: "#b4530f", // brand orange, darkened
  constant: "#8b2cbf", // brand violet
  variable: "#0d4d9c", // brand rich blue
  inserted: status.success,
  deleted: status.danger,
});

export const codeDark = stylex.defineConsts({
  background: palette.darkSurface2,
  border: palette.darkBorder,
  plain: palette.white,
  comment: palette.grayLight,
  argument: "#d4d4de",
  keyword: "#f06bb8", // brand magenta, lightened
  function: "#1e9fd9", // brand sky blue
  string: "#f39a4d", // brand orange, lightened
  constant: "#b57ae0", // brand violet, lightened
  variable: "#6fa8ee", // brand rich blue, lightened
  inserted: "#3dd68c", // success, pale
  deleted: "#ff9592", // danger, pale
});

/**
 * Code's colors as variables that follow the color scheme. `Highlight`'s
 * Shiki theme maps TextMate scopes to these.
 */
export const syntax = stylex.defineVars({
  /** Anything without a rule of its own. */
  plain: `light-dark(${codeLight.plain}, ${codeDark.plain})`,
  comment: `light-dark(${codeLight.comment}, ${codeDark.comment})`,
  /** A shell command's bare arguments: a step past comments, toward plain. */
  argument: `light-dark(${codeLight.argument}, ${codeDark.argument})`,
  /** Keywords, and operators like `|`. */
  keyword: `light-dark(${codeLight.keyword}, ${codeDark.keyword})`,
  /** Commands, functions, and what's called. */
  function: `light-dark(${codeLight.function}, ${codeDark.function})`,
  string: `light-dark(${codeLight.string}, ${codeDark.string})`,
  /** Numbers, constants, and a command's flags. */
  constant: `light-dark(${codeLight.constant}, ${codeDark.constant})`,
  /** Variables, attributes and keys. */
  variable: `light-dark(${codeLight.variable}, ${codeDark.variable})`,
  /** A diff's added lines: the success color. */
  inserted: `light-dark(${codeLight.inserted}, ${codeDark.inserted})`,
  /** A diff's removed lines: the danger color. */
  deleted: `light-dark(${codeLight.deleted}, ${codeDark.deleted})`,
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
  xxl: "1.5rem",
  /** A page's pitch, in a line or two. */
  display: "2rem",
  /** Code in running text: relative, so it follows the text around it. */
  inlineCode: "0.875em",
});

export const fontWeights = stylex.defineVars({
  light: "300",
  medium: "500",
  semibold: "600",
});

export const lineHeights = stylex.defineVars({
  tight: "1.3",
  normal: "1.5",
  relaxed: "1.625",
});

/*
  Spacing, sizes and radii are steps of one unit, as Tailwind's are: change
  `unit` (with `stylex.createTheme`) and the whole UI grows or shrinks
  together. Type sizes and content widths are their own.
*/
export const scale = stylex.defineVars({
  unit: "0.25rem",
});

/** `n` units: `step(4)` is 1rem at the default unit. */
const step = (n: number) => `calc(${scale.unit} * ${n})`;

export const space = stylex.defineVars({
  xxs: step(1),
  xs: step(2),
  sm: step(3),
  md: step(4),
  lg: step(6),
  xl: step(8),
});

/** Fixed dimensions: controls and the icons inside them. */
export const sizes = stylex.defineVars({
  /** A quiet control's height, like a nav item or a tab. */
  control: step(9),
  /** A small control inside something else, like a copy button. */
  controlSm: step(8),
  /** A badge's height, beside text, and beside a heading. */
  badgeSm: step(5),
  badge: step(6),
  /** An icon's tile on a card. */
  cardIcon: step(12),
  /** A terminal window's control dots. */
  dot: step(2.5),
  iconXs: step(3.5),
  iconSm: step(4),
  iconMd: step(4.5),
  /** An image that stands in for an icon, like the macOS package. */
  iconLg: step(6),
  /** `BusyIcon`'s sizes: beside text, in a button, and on its own. */
  busySm: step(4),
  busyMd: step(8),
  busyLg: step(12),
  /** A text input's height: a control's, with room for the text. */
  input: step(10),
  /** How narrow a page's side pane may get before it wraps under. */
  paneMin: step(64),
  /** The navbar's height, as security.determinate.systems' is. */
  navbar: step(18),
  /** How narrow a menu may get: wide enough for "Settings", and a badge. */
  menuMin: step(48),
  /** How wide a `Container` grows, for prose up to a full page. */
  containerSm: "40rem",
  containerMd: "48rem",
  containerLg: "64rem",
  containerXl: "80rem",
  /**
   * How wide a card grows before it stops: room for the install command on
   * one line, in the mono font at the small size.
   */
  cardMax: "48rem",
});

export const radii = stylex.defineVars({
  /** A small rounded button. */
  xs: step(1),
  /** Small controls: a nav item, a copy button, a rounded button. */
  sm: step(1.5),
  /** A large rounded button. */
  md: step(2),
  /** A well inside a card, like a code block. */
  lg: step(3),
  /** A card. */
  xl: step(4),
  /** A pill: the default button. */
  full: "9999px",
});

/**
 * What sits over what: a sticky bar over the page, and a menu or a popover
 * over the bar it hangs from.
 */
export const layers = stylex.defineConsts({
  sticky: "40",
  popover: "50",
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
  /**
   * One round of a loop, like `BusyIcon`'s; nothing, for a reader who has
   * asked for less motion, so it stands still.
   */
  loop: {
    default: "0.5s",
    "@media (prefers-reduced-motion: reduce)": "0s",
  },
});
