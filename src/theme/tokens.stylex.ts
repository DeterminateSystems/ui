import * as stylex from "@stylexjs/stylex";

/*
  Every token is a CSS variable (`defineVars`), so `stylex.createTheme` can
  override it. Colors are `light-dark()` pairs, switched by the inherited
  `color-scheme` (see `src/color-scheme.ts`). Values follow
  security.determinate.systems.
*/

const palette = {
  white: "#ffffff",
  // Tinted to match the dark surfaces.
  gray50: "#f8f8fa",
  gray100: "#f1f1f4",
  gray200: "#e4e4ea",
  gray300: "#d0d0da",
  gray600: "#55556a",
  gray900: "#13131a",
  darkPage: "#0b0b10",
  darkSurface2: "#1c1c27",
  darkSurface3: "#252532",
  darkBorder: "#2c2c3e",
  darkBorderStrong: "#41415a",
  grayLight: "#b5b5c4",
} as const;

/** The Determinate brand palette, the same in both schemes. */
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

/**
 * Each breakpoint and up. For a value that changes at more than one, use
 * `mediaSteps`: StyleX doesn't keep overlapping queries in order.
 */
export const media = stylex.defineConsts({
  sm: "@media (min-width: 40rem)",
  md: "@media (min-width: 48rem)",
  lg: "@media (min-width: 64rem)",
  xl: "@media (min-width: 80rem)",
});

/** The breakpoints as ranges of the viewport's width, which don't overlap. */
export const mediaSteps = stylex.defineConsts({
  sm: "@media (40rem <= width < 48rem)",
  md: "@media (48rem <= width < 64rem)",
  lg: "@media (64rem <= width < 80rem)",
  xl: "@media (width >= 80rem)",
});

/**
 * The breakpoints as ranges of the nearest container's width. They don't
 * overlap, as StyleX doesn't keep overlapping queries in order.
 */
export const steps = stylex.defineConsts({
  sm: "@container (40rem <= width < 48rem)",
  md: "@container (48rem <= width < 64rem)",
  lg: "@container (64rem <= width < 80rem)",
  xl: "@container (width >= 80rem)",
});

export const colors = stylex.defineVars({
  background: `light-dark(${palette.white}, ${palette.darkPage})`,
  foreground: `light-dark(${palette.gray900}, ${palette.white})`,
  /** A well, like inline code. */
  muted: `light-dark(${palette.gray50}, ${palette.darkSurface2})`,
  mutedForeground: `light-dark(${palette.gray600}, ${palette.grayLight})`,
  /**
   * A hovered quiet control. Translucent, so it shows on whatever is behind
   * the control, a well or a tinted footer as much as the page: about
   * `gray100` on white, and `darkSurface3` on the dark page.
   */
  accent: "light-dark(rgb(19 19 26 / 8%), rgb(255 255 255 / 10%))",
  border: `light-dark(${palette.gray200}, ${palette.darkBorder})`,
  borderHover: `light-dark(${palette.gray300}, ${palette.darkBorderStrong})`,

  // Status text, 4.5:1 or better on its scheme's surfaces.
  info: "light-dark(#0a5cad, #70b8ff)",
  success: "light-dark(#11663f, #3dd68c)",
  highlight: "light-dark(#5b45ab, #baa7ff)",
  warning: "light-dark(#834d00, #ffca16)",
  danger: "light-dark(#b0242a, #ff9592)",

  /** The focus outline. */
  ring: brand.oceanBlue,
});

/** Named, not shipped: the page loads the fonts (see the README). */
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
  display: "2rem",
  /** Relative, to follow the surrounding text. */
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

/** Spacing, sizes, and radii are steps of this unit. */
export const scale = stylex.defineVars({
  unit: "0.25rem",
});

/** `step(4)` is 1rem. */
const step = (n: number) => `calc(${scale.unit} * ${n})`;

export const space = stylex.defineVars({
  xxs: step(1),
  xs: step(2),
  sm: step(3),
  md: step(4),
  lg: step(6),
  xl: step(8),
  "2xl": step(10),
  "3xl": step(12),
  "4xl": step(16),
  "5xl": step(20),
  "6xl": step(24),
});

export const sizes = stylex.defineVars({
  control: step(9),
  controlSm: step(8),
  controlXs: step(6),
  iconXs: step(3.5),
  iconSm: step(4),
  iconMd: step(4.5),
  busySm: step(4),
  busyMd: step(8),
  busyLg: step(12),
  input: step(10),
  containerSm: "40rem",
  containerMd: "48rem",
  containerLg: "64rem",
  containerXl: "80rem",
  container2xl: "90rem",
});

export const radii = stylex.defineVars({
  xs: step(1),
  sm: step(1.5),
  md: step(2),
  lg: step(3),
  xl: step(4),
  full: "9999px",
});

export const motion = stylex.defineVars({
  duration: {
    default: "300ms",
    "@media (prefers-reduced-motion: reduce)": "0s",
  },
  easing: "cubic-bezier(0.4, 0, 0.2, 1)",
  /** One round of a loop, like `BusyIcon`'s. */
  loop: {
    default: "0.5s",
    "@media (prefers-reduced-motion: reduce)": "0s",
  },
  /** A loop's slow fade, when motion is reduced. */
  calm: "2s",
});
