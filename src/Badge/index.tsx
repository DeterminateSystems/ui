import * as stylex from "@stylexjs/stylex";
import type { FC, HTMLAttributes, ReactNode } from "react";

import { gaps } from "../theme/layout";
import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";
import type { BrandTone } from "../theme/tones";

/*
  A small label: "New", "Beta", a version. Pills, like the buttons. A tone
  sets the text color, and the fill and border are tints of it
  (`currentColor`), so one color per tone covers both variants and both
  schemes. The fill is translucent, so the surface beneath shows through.
*/
const styles = stylex.create({
  base: {
    display: "inline-flex",
    alignItems: "center",
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: radii.full,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.tight,
    whiteSpace: "nowrap",
    verticalAlign: "middle",
  },

  subtle: {
    borderColor: "transparent",
    backgroundColor: "color-mix(in srgb, currentColor 12%, transparent)",
  },
  outline: {
    borderColor: "color-mix(in srgb, currentColor 35%, transparent)",
  },

  neutral: { color: colors.mutedForeground },
  info: { color: colors.info },
  success: { color: colors.success },
  highlight: { color: colors.highlight },
  warning: { color: colors.warning },
  danger: { color: colors.danger },
  // The brand's colors, each shaded for 4.5:1 on its own tint.
  red: { color: colors.red },
  yellow: { color: colors.yellow },
  orange: { color: colors.orange },
  magenta: { color: colors.magenta },
  violet: { color: colors.violet },
  skyBlue: { color: colors.skyBlue },
  oceanBlue: { color: colors.oceanBlue },

  sm: {
    minHeight: sizes.badgeSm,
    paddingInline: space.xs,
    fontSize: fontSizes.xs,
  },
  md: {
    minHeight: sizes.badge,
    paddingInline: space.sm,
    fontSize: fontSizes.sm,
  },
  // With an icon, the leading padding narrows, so the pair looks centered.
  smIcon: { paddingInlineStart: `calc(${space.xxs} * 1.5)` },
  mdIcon: { paddingInlineStart: space.xs },

  icon: {
    display: "inline-flex",
    flexShrink: 0,
  },
});

type Tone = "neutral" | "info" | "success" | "highlight" | "warning" | "danger" | BrandTone;
type Variant = "subtle" | "outline";
type Size = "sm" | "md";

export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, "className" | "style"> {
  /**
   * What it says about its subject: `neutral` (the default), `info`,
   * `success`, `highlight` for something new, `warning` or `danger`. Or a
   * brand color, to be on brand rather than say a status: `red`,
   * `yellow`, `orange`, `magenta`, `violet`, `skyBlue` or `oceanBlue`.
   */
  tone?: Tone;
  /** `subtle` (the default), a tinted fill, or `outline`, a tinted border. */
  variant?: Variant;
  /** `sm` (the default), for beside text, or `md`, beside a heading. */
  size?: Size;
  /** Before the label: an icon, as decoration. */
  icon?: ReactNode;
  children: ReactNode;
}

/** By size: a little less padding before an icon than before a label. */
const iconPaddings = { sm: styles.smIcon, md: styles.mdIcon } as const;

/** A short label on something: its status, its version, that it's new. */
const Badge: FC<BadgeProps> = ({
  tone = "neutral",
  variant = "subtle",
  size = "sm",
  icon,
  children,
  ...rest
}) => (
  <span
    {...rest}
    {...stylex.props(
      styles.base,
      gaps.xxs,
      styles[variant],
      styles[tone],
      styles[size],
      icon !== undefined && icon !== null && iconPaddings[size],
    )}
  >
    {icon !== undefined && icon !== null ? (
      <span aria-hidden="true" {...stylex.props(styles.icon)}>
        {icon}
      </span>
    ) : null}
    {children}
  </span>
);

export default Badge;
