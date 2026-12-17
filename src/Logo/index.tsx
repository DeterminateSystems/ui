"use client";

import * as stylex from "@stylexjs/stylex";
import { useId, type FC } from "react";

import type { Breakpoint, Responsive } from "../theme/layout";
import { colors, mediaSteps, motion, sizes } from "../theme/tokens.stylex";
import { horizontal, vertical } from "./drawings";

const styles = stylex.create({
  logo: { flexShrink: 0, width: "auto" },
  hover: {
    filter: {
      default: null,
      ":hover": "brightness(1.15)",
      [stylex.when.ancestor(":hover")]: "brightness(1.15)",
    },
    transitionProperty: "filter",
    transitionTimingFunction: motion.easing,
    transitionDuration: motion.duration,
  },
  sized: (base: string, sm: string, md: string, lg: string, xl: string) => ({
    height: {
      default: base,
      [mediaSteps.sm]: sm,
      [mediaSteps.md]: md,
      [mediaSteps.lg]: lg,
      [mediaSteps.xl]: xl,
    },
  }),
  color: { color: colors.wordmark },
  mono: { color: colors.foreground },
});

type Size = "sm" | "md" | "lg" | "xl";

const heights: Record<"horizontal" | "vertical", Record<Size, string>> = {
  horizontal: { sm: sizes.logoSm, md: sizes.logoMd, lg: sizes.logoLg, xl: sizes.logoXl },
  vertical: {
    sm: sizes.logoVerticalSm,
    md: sizes.logoVerticalMd,
    lg: sizes.logoVerticalLg,
    xl: sizes.logoVerticalXl,
  },
};

const BREAKPOINTS: readonly Breakpoint[] = ["sm", "md", "lg", "xl"];

/** Each breakpoint's height, carried up from the last one set. */
function heightsAt(
  layout: "horizontal" | "vertical",
  size: Responsive<Size>,
): [string, string, string, string, string] {
  const of = heights[layout];
  if (typeof size === "string") {
    return [of[size], of[size], of[size], of[size], of[size]];
  }
  let current = size.base;
  const [sm, md, lg, xl] = BREAKPOINTS.map((breakpoint) => {
    current = size[breakpoint] ?? current;
    return of[current];
  });
  return [of[size.base], sm, md, lg, xl];
}

const drawings = { horizontal, vertical };

export interface LogoProps {
  /** `horizontal` (the default), the name beside the mark; or `vertical`, under it. */
  layout?: "horizontal" | "vertical";

  /**
   * In one color, the page's text color, as the brand's black and white
   * logos: for where the gradients would be one color too many.
   */
  mono?: boolean;

  /**
   * Its height. Horizontal: `sm` 24px, `md` 32px, `lg` 44px, `xl` 56px.
   * Vertical: `sm` 64px, `md` 96px, `lg` 128px, `xl` 160px. Or one from each breakpoint up, as
   * `{ base: "lg", lg: "md" }`.
   */
  size?: Responsive<Size>;

  /**
   * Its accessible name: "Determinate Systems" by default. Blank inside a
   * link that names it, where it's decoration.
   */
  label?: string;

  /**
   * Brightens when it, or an ancestor with `stylex.defaultMarker()`, is
   * hovered: for a logo in a link.
   */
  hover?: boolean;
}

/** Determinate Systems' logo: the mark and the name. */
const Logo: FC<LogoProps> = ({
  layout = "horizontal",
  mono = false,
  size = "md",
  label = "Determinate Systems",
  hover = false,
}) => {
  // Ids of its own, so a hidden copy elsewhere on the page can't blank it.
  const id = `logo-${useId().replace(/[^\w-]/g, "")}`;
  const drawing = drawings[layout];
  const { viewBox, wordmark } = mono ? drawing.mono : drawing.color;

  return (
    <svg
      viewBox={viewBox}
      {...(label.trim() ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
      {...stylex.props(
        styles.logo,
        styles.sized(...heightsAt(layout, size)),
        mono ? styles.mono : styles.color,
        hover ? styles.hover : null,
      )}
    >
      <g fill="currentColor">
        {wordmark.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      {mono ? (
        <g fill="currentColor">
          {drawing.mono.mark.map(({ points, opacity }) => (
            <polygon key={points} points={points} opacity={opacity} />
          ))}
        </g>
      ) : (
        <>
          <defs>
            {drawing.color.mark.map(({ gradient }, index) => (
              <linearGradient
                key={index}
                id={`${id}-${index}`}
                x1={gradient.x1}
                y1={gradient.y1}
                x2={gradient.x2}
                y2={gradient.y2}
                gradientUnits="userSpaceOnUse"
              >
                {gradient.stops.map(({ offset, color, opacity }) => (
                  <stop key={offset} offset={offset} stopColor={color} stopOpacity={opacity} />
                ))}
              </linearGradient>
            ))}
          </defs>
          {drawing.color.mark.map(({ points }, index) => (
            <polygon key={points} points={points} fill={`url(#${id}-${index})`} />
          ))}
        </>
      )}
    </svg>
  );
};

export default Logo;
