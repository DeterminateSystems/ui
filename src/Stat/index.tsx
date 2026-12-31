import * as stylex from "@stylexjs/stylex";
import type { FC, HTMLAttributes, ReactElement, ReactNode } from "react";
import { HiArrowTrendingDown, HiArrowTrendingUp, HiArrowUpRight, HiMinus } from "react-icons/hi2";

import Grid from "../Grid";
import { Anchor } from "../Link";
import { gaps } from "../theme/layout";
import { a11y, focusRing, surface, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  media,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
    boxSizing: "border-box",
    height: "100%",
    textDecoration: "none",
  },
  card: {
    padding: {
      default: space.md,
      [media.sm]: space.lg,
    },
  },
  // A link, the whole card: its border firms up and its fill steps down, as
  // a linked card's do, and the arrow in its corner moves.
  link: {
    position: "relative",
    color: "inherit",
    borderColor: {
      default: colors.border,
      ":hover": colors.borderHover,
    },
    backgroundColor: {
      default: "transparent",
      ":hover": colors.accent,
    },
  },
  // A plain one's link: no frame to firm up, so its label does.
  plainLink: {
    color: "inherit",
    borderRadius: radii.md,
  },
  // The arrow beside the label, not at the far end, where it would sit by
  // the next stat's label.
  plainTop: {
    justifyContent: "flex-start",
  },
  plainLabel: {
    color: {
      default: colors.mutedForeground,
      ":is(a:hover *)": colors.foreground,
    },
  },
  top: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  label: {
    margin: 0,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.tight,
    color: colors.mutedForeground,
  },
  tile: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width: sizes.control,
    height: sizes.control,
    borderRadius: radii.lg,
    fontSize: sizes.iconMd,
    backgroundColor: "color-mix(in srgb, currentColor 12%, transparent)",
  },
  arrow: {
    flexShrink: 0,
    width: sizes.iconSm,
    height: sizes.iconSm,
    color: colors.mutedForeground,
    transitionProperty: "transform, color",
    transitionDuration: "150ms",
    transform: {
      default: "none",
      ":is(a:hover *)": "translate(2px, -2px)",
    },
  },
  value: {
    margin: 0,
    marginBlockStart: space.md,
    fontSize: {
      default: fontSizes.xxl,
      [media.sm]: fontSizes.display,
    },
    fontWeight: fontWeights.semibold,
    lineHeight: 1,
    letterSpacing: "-0.02em",
  },
  suffix: {
    marginInlineStart: space.xxs,
    fontSize: fontSizes.base,
    fontWeight: fontWeights.medium,
    letterSpacing: 0,
    color: colors.mutedForeground,
  },
  foot: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    marginBlockStart: space.sm,
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.normal,
    color: colors.mutedForeground,
  },
  delta: {
    display: "inline-flex",
    alignItems: "center",
    paddingInline: space.xs,
    minHeight: sizes.badgeSm,
    borderRadius: radii.full,
    fontWeight: fontWeights.semibold,
    fontVariantNumeric: "tabular-nums",
    backgroundColor: "color-mix(in srgb, currentColor 12%, transparent)",
  },
  deltaIcon: {
    width: sizes.iconXs,
    height: sizes.iconXs,
  },

  neutral: { color: colors.foreground },
  info: { color: colors.info },
  success: { color: colors.success },
  warning: { color: colors.warning },
  danger: { color: colors.danger },
  muted: { color: colors.mutedForeground },
});

export type StatTone = "neutral" | "info" | "success" | "warning" | "danger";

export interface StatDelta {
  /** The change, signed: `12` for up twelve, `-3` for down three. */
  value: number;
  /** After the number: `%`, say. */
  unit?: string;
  /** Against what: "vs last month". */
  label?: ReactNode;
  /** Which way is good news, `up` (the default) or `down`: fewer open issues is good. */
  good?: "up" | "down";
}

export interface StatProps extends Omit<HTMLAttributes<HTMLElement>, "className" | "style"> {
  /** What it counts: "Fixed in the last 30 days". */
  label: ReactNode;
  /** The number, or anything else that's the figure. A number is formatted. */
  value: number | ReactNode;
  /** After the value, smaller: "ms", "days". */
  suffix?: ReactNode;
  /** The value's color: `neutral` (the default), `info`, `success`, `warning` or `danger`. */
  tone?: StatTone;
  /** In the corner, on a tile in the tone's color: `<HiCheckBadge />`. */
  icon?: ReactNode;
  /** A number as "12.4k", rather than "12,400". */
  compact?: boolean;
  /** How it changed, up or down, in green or red by which way is good. */
  delta?: StatDelta;
  /** A line under it, quieter: how it's counted. */
  description?: ReactNode;
  /** Makes the whole card a link to what it counts. */
  href?: string;
  /** `card` (the default), framed, or `plain`, set straight into the page. */
  variant?: "card" | "plain";
}

function format(value: number, compact: boolean): string {
  return new Intl.NumberFormat(
    "en-US",
    compact ? { notation: "compact", maximumFractionDigits: 1 } : {},
  ).format(value);
}

/** Which way it went, its icon, its word for screen readers, and its color. */
function direction(value: number, good: "up" | "down") {
  if (value === 0) {
    return { Icon: HiMinus, word: "Unchanged", tone: styles.muted };
  }
  const up = value > 0;
  const tone = up === (good === "up") ? styles.success : styles.danger;
  return up
    ? { Icon: HiArrowTrendingUp, word: "Up", tone }
    : { Icon: HiArrowTrendingDown, word: "Down", tone };
}

const Delta: FC<StatDelta> = ({ value, unit = "", label, good = "up" }) => {
  const { Icon, word, tone } = direction(value, good);
  const magnitude = `${new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }).format(Math.abs(value))}${unit}`;

  return (
    <>
      <span {...stylex.props(styles.delta, gaps.xxs, tone)}>
        <Icon aria-hidden="true" {...stylex.props(styles.deltaIcon)} />
        <span {...stylex.props(a11y.visuallyHidden)}>{word} </span>
        {value === 0 ? null : magnitude}
      </span>
      {label === undefined ? null : <span>{label}</span>}
    </>
  );
};

/**
 * A number with its name, for a row of them across the top of a dashboard:
 * the figure large in its tone's color, how it changed, and, with `href`, a
 * link to what it counts.
 */
const Stat = ({
  label,
  value,
  suffix,
  tone = "neutral",
  icon,
  compact = false,
  delta,
  description,
  href,
  variant = "card",
  ...rest
}: StatProps): ReactElement => {
  const card = variant === "card";
  const body = (
    <>
      <div {...stylex.props(styles.top, gaps.sm, !card && styles.plainTop)}>
        <p {...stylex.props(styles.label, !card && href !== undefined && styles.plainLabel)}>
          {label}
        </p>
        {icon === undefined ? null : (
          <span
            aria-hidden="true"
            {...stylex.props(styles.tile, styles[tone === "neutral" ? "info" : tone])}
          >
            {icon}
          </span>
        )}
        {href !== undefined && icon === undefined ? (
          <HiArrowUpRight aria-hidden="true" {...stylex.props(styles.arrow)} />
        ) : null}
      </div>
      <p {...stylex.props(styles.value, styles[tone])}>
        {typeof value === "number" ? format(value, compact) : value}
        {suffix === undefined ? null : <span {...stylex.props(styles.suffix)}>{suffix}</span>}
      </p>
      {delta === undefined && description === undefined ? null : (
        <div {...stylex.props(styles.foot, gaps.xs)}>
          {delta === undefined ? null : <Delta {...delta} />}
          {description === undefined ? null : <span>{description}</span>}
        </div>
      )}
    </>
  );

  // The whole card is the link, with a box of its own, so a tool that finds
  // links by their boxes finds it.
  return href === undefined ? (
    <div {...rest} {...stylex.props(card && surface.outline, styles.root, card && styles.card)}>
      {body}
    </div>
  ) : (
    <Anchor
      href={href}
      {...rest}
      {...stylex.props(
        card && surface.outline,
        transition.colors,
        focusRing.offset,
        styles.root,
        card ? [styles.card, styles.link] : styles.plainLink,
      )}
    >
      {body}
    </Anchor>
  );
};

export interface StatGroupProps {
  /** Each card's least width before the row wraps. Defaults to `14rem`. */
  minWidth?: string;
  /** `Stat`s. */
  children: ReactNode;
}

/** A row of `Stat`s, as many to a row as fit, the same height. */
const Group: FC<StatGroupProps> = ({ minWidth = "14rem", children }) => (
  <Grid minChildWidth={minWidth} gap="md">
    {children}
  </Grid>
);

Stat.Group = Group;

export default Stat;
