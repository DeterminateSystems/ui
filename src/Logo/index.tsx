"use client";

import * as stylex from "@stylexjs/stylex";
import { useId, type FC } from "react";

import { colors, motion, sizes } from "../theme/tokens.stylex";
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
  color: { color: colors.wordmark },
  mono: { color: colors.foreground },
});

const heights = {
  horizontal: stylex.create({
    sm: { height: sizes.logoSm },
    md: { height: sizes.logoMd },
    lg: { height: sizes.logoLg },
  }),
  vertical: stylex.create({
    sm: { height: sizes.logoVerticalSm },
    md: { height: sizes.logoVerticalMd },
    lg: { height: sizes.logoVerticalLg },
  }),
};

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
   * Its height. Horizontal: `sm` 24px, `md` 32px, `lg` 44px. Vertical: `sm`
   * 64px, `md` 96px, `lg` 128px.
   */
  size?: "sm" | "md" | "lg";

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
      {...(label.trim()
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true })}
      {...stylex.props(
        styles.logo,
        heights[layout][size],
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
                  <stop
                    key={offset}
                    offset={offset}
                    stopColor={color}
                    stopOpacity={opacity}
                  />
                ))}
              </linearGradient>
            ))}
          </defs>
          {drawing.color.mark.map(({ points }, index) => (
            <polygon
              key={points}
              points={points}
              fill={`url(#${id}-${index})`}
            />
          ))}
        </>
      )}
    </svg>
  );
};

export default Logo;
