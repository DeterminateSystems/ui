"use client";

import * as stylex from "@stylexjs/stylex";
import type { FC, ReactNode } from "react";
import { HiArrowRight } from "react-icons/hi2";

import CloseButton from "../CloseButton";
import Container, { type ContainerProps } from "../Container";
import useDismissed from "../hooks/useDismissed";
import { Anchor } from "../Link";
import { gaps } from "../theme/layout";
import { a11y, focusRing, transition } from "../theme/styles";
import {
  brand,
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
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.normal,
    color: colors.foreground,
  },
  // Each tone sets the theme's colors for what's inside, so a link, a badge
  // and the dismiss button read on it as they would on the page.
  brand: {
    [colors.foreground]: brand.white,
    [colors.mutedForeground]: "rgb(255 255 255 / 80%)",
    [colors.accent]: "rgb(255 255 255 / 15%)",
    [colors.ring]: brand.white,
    backgroundImage: `linear-gradient(90deg, ${brand.richBlue}, ${brand.oceanBlue})`,
  },
  // Each a gradient of two brand colors, the darker shades where white text
  // needs them: 4.5:1 or better at both ends.
  ocean: {
    [colors.foreground]: brand.white,
    [colors.mutedForeground]: "rgb(255 255 255 / 80%)",
    [colors.accent]: "rgb(255 255 255 / 15%)",
    [colors.ring]: brand.white,
    backgroundImage: `linear-gradient(90deg, ${brand.oceanBlue}, #16729c)`,
  },
  violet: {
    [colors.foreground]: brand.white,
    [colors.mutedForeground]: "rgb(255 255 255 / 80%)",
    [colors.accent]: "rgb(255 255 255 / 15%)",
    [colors.ring]: brand.white,
    backgroundImage: `linear-gradient(90deg, ${brand.darkBlue}, ${brand.violet})`,
  },
  magenta: {
    [colors.foreground]: brand.white,
    [colors.mutedForeground]: "rgb(255 255 255 / 80%)",
    [colors.accent]: "rgb(255 255 255 / 15%)",
    [colors.ring]: brand.white,
    backgroundImage: `linear-gradient(90deg, ${brand.violet}, ${brand.magenta})`,
  },
  sunset: {
    [colors.foreground]: brand.white,
    [colors.mutedForeground]: "rgb(255 255 255 / 80%)",
    [colors.accent]: "rgb(255 255 255 / 15%)",
    [colors.ring]: brand.white,
    backgroundImage: `linear-gradient(90deg, #c9254d, #a85416)`,
  },
  // Too bright for white: dark text.
  amber: {
    [colors.foreground]: colors.onBright,
    [colors.mutedForeground]: "rgb(19 19 26 / 75%)",
    [colors.accent]: "rgb(19 19 26 / 12%)",
    [colors.ring]: brand.darkBlue,
    backgroundImage: `linear-gradient(90deg, ${brand.yellow}, ${brand.orange})`,
  },
  // Grayscale: near-black in either scheme, and slate.
  ink: {
    [colors.foreground]: brand.white,
    [colors.mutedForeground]: "rgb(255 255 255 / 80%)",
    [colors.accent]: "rgb(255 255 255 / 15%)",
    [colors.ring]: brand.white,
    backgroundImage: `linear-gradient(90deg, #13131a, #252532)`,
  },
  gray: {
    [colors.foreground]: brand.white,
    [colors.mutedForeground]: "rgb(255 255 255 / 80%)",
    [colors.accent]: "rgb(255 255 255 / 15%)",
    [colors.ring]: brand.white,
    backgroundImage: `linear-gradient(90deg, #55556a, #3d3d50)`,
  },
  neutral: {
    [colors.foreground]: `light-dark(${brand.white}, ${brand.veryBlack})`,
    [colors.mutedForeground]: "light-dark(rgb(255 255 255 / 75%), rgb(0 0 0 / 65%))",
    [colors.accent]: "light-dark(rgb(255 255 255 / 15%), rgb(0 0 0 / 8%))",
    [colors.ring]: `light-dark(${brand.white}, ${brand.oceanBlue})`,
    backgroundColor: `light-dark(${brand.veryBlack}, ${brand.white})`,
  },
  muted: {
    backgroundColor: colors.muted,
    borderBlockEndWidth: 1,
    borderBlockEndStyle: "solid",
    borderBlockEndColor: colors.border,
  },

  // The message centered, the dismiss button at the end; on a phone, the
  // message starts at the start, beside it.
  row: {
    display: "flex",
    alignItems: "center",
    minHeight: sizes.control,
    paddingBlock: space.xxs,
  },
  // One run of text, so a long message wraps as a sentence, the pill and
  // the arrow in line with it.
  message: {
    margin: 0,
    flexGrow: 1,
    minWidth: 0,
    textAlign: {
      default: "start",
      [media.sm]: "center",
    },
  },
  // Room on the start to match the dismiss button, so the message centers on
  // the page, not on what's left beside the button.
  balance: {
    display: {
      default: "none",
      [media.sm]: "block",
    },
    flexShrink: 0,
    width: sizes.controlXs,
  },
  end: {
    flexShrink: 0,
  },
  // The icon is 1em: this sets its size.
  icon: {
    display: "inline-flex",
    fontSize: sizes.iconSm,
    marginInlineEnd: space.xs,
    verticalAlign: "-0.2em",
  },
  // A pill at the start of the sentence, raised a touch, as `middle` sits it
  // a little below the text it leads.
  label: {
    display: "inline-flex",
    alignItems: "center",
    position: "relative",
    insetBlockStart: "-0.125em",
    marginInlineEnd: space.xs,
    paddingInline: space.xs,
    borderRadius: radii.full,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.semibold,
    lineHeight: lineHeights.tight,
    minHeight: sizes.badgeSm,
    verticalAlign: "middle",
    backgroundColor: colors.accent,
  },
  link: {
    borderRadius: radii.xs,
    fontWeight: fontWeights.medium,
    color: "inherit",
    textDecoration: "none",
  },
  arrow: {
    display: "inline-block",
    width: sizes.iconSm,
    height: sizes.iconSm,
    marginInlineStart: space.xxs,
    verticalAlign: "-0.2em",
    transitionProperty: "transform",
    transitionDuration: "150ms",
    transform: {
      default: "none",
      ":is(a:hover > *)": "translateX(2px)",
    },
  },
});

export type BannerTone =
  | "brand"
  | "ocean"
  | "violet"
  | "magenta"
  | "sunset"
  | "amber"
  | "ink"
  | "gray"
  | "neutral"
  | "muted";

export interface BannerProps {
  /**
   * Makes it dismissible. Dismissing remembers this id in local storage, so
   * the banner stays gone on every page until the id changes: give each
   * announcement its own.
   */
  id?: string;
  /**
   * `brand` (the default), the brand's blues. Or another pair of brand
   * colors: `ocean`, `violet`, `magenta`, `sunset` (red to orange) or
   * `amber` (yellow to orange, with dark text). Or a gray: `ink`, near-black
   * in either scheme; `gray`, slate; `neutral`, the page's text color turned
   * around; or `muted`, a quiet well with a rule under it.
   */
  tone?: BannerTone;
  /** A word before the message, in a pill: "New". */
  label?: ReactNode;
  /** Before the message, as decoration: `<HiSparkles />`. */
  icon?: ReactNode;
  /** Makes the message a link here, with an arrow after it. */
  href?: string;
  /** With `href`, to another site: opens in a new tab, and says so. */
  external?: boolean;
  /** The width of its content, as `Container`'s, to line up with the navbar below. Defaults to `lg`. */
  size?: ContainerProps["size"];
  /**
   * Names the region for screen readers. Defaults to "Announcement"; give each its own if there are
   * several.
   */
  "aria-label"?: string;
  /** The announcement: a sentence. */
  children: ReactNode;
}

/** An announcement along the top of every page, above the navbar. */
const Banner: FC<BannerProps> = ({
  id,
  tone = "brand",
  label,
  icon,
  href,
  external = false,
  size = "lg",
  "aria-label": name = "Announcement",
  children,
}) => {
  const [dismissed, dismiss] = useDismissed(id);
  if (dismissed) {
    return null;
  }

  const message =
    href === undefined ? (
      children
    ) : (
      <Anchor
        href={href}
        target={external ? "_blank" : undefined}
        {...stylex.props(transition.colors, focusRing.offset, styles.link)}
      >
        {children}
        <HiArrowRight aria-hidden="true" {...stylex.props(styles.arrow)} />
        {external ? (
          <span {...stylex.props(a11y.visuallyHidden)}> (opens in a new tab)</span>
        ) : null}
      </Anchor>
    );

  return (
    <div
      role="region"
      aria-label={name}
      data-dismiss-id={id}
      {...stylex.props(styles.root, styles[tone])}
    >
      <Container size={size}>
        <div {...stylex.props(styles.row, gaps.sm)}>
          {id === undefined ? null : <span aria-hidden="true" {...stylex.props(styles.balance)} />}
          <p {...stylex.props(styles.message)}>
            {label === undefined ? null : <span {...stylex.props(styles.label)}>{label}</span>}
            {icon ? (
              <span aria-hidden="true" {...stylex.props(styles.icon)}>
                {icon}
              </span>
            ) : null}
            {message}
          </p>
          {id === undefined ? null : (
            <span {...stylex.props(styles.end)}>
              <CloseButton aria-label="Dismiss announcement" onClick={dismiss} />
            </span>
          )}
        </div>
      </Container>
    </div>
  );
};

export default Banner;
