"use client";

import * as stylex from "@stylexjs/stylex";
import { useId, type FC } from "react";

import { colors, motion, sizes } from "../theme/tokens.stylex";

const styles = stylex.create({
  mark: { flexShrink: 0, width: "auto" },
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
  mono: { color: colors.foreground },
  sm: { height: sizes.brandmarkSm },
  md: { height: sizes.brandmarkMd },
  lg: { height: sizes.brandmarkLg },
  xl: { height: sizes.brandmarkXl },
});

const hexagons = {
  orange:
    "5000,2165.11 5000,721.7 3749.97,0 2499.94,721.7 2499.94,2165.11 3749.97,2886.82",
  blue: "2500.06,3608.47 2500.06,2165.06 1250.03,1443.36 0,2165.06 0,3608.47 1250.03,4330.17",
  magenta:
    "3750.08,2886.75 3750.08,1443.34 2500.05,721.64 1250.02,1443.34 1250.02,2886.75 2500.05,3608.45",
};

export interface BrandmarkProps {
  /**
   * Its accessible name, such as "Determinate Systems", where it stands alone.
   * Leave it out, or blank, beside the name or inside a named link: then it's
   * decoration.
   */
  label?: string;

  /** Its height: `sm` 20px, `md` 24px, `lg` 32px, `xl` 48px. */
  size?: "sm" | "md" | "lg" | "xl";

  /**
   * In one color, for where the gradients would be one color too many: the
   * page's text color, not the color around it, so a link that recolors its
   * text on hover leaves the mark be.
   */
  mono?: boolean;

  /**
   * Brightens when it, or an ancestor with `stylex.defaultMarker()`, is
   * hovered: for a mark in a link.
   */
  hover?: boolean;
}

/** Determinate's brandmark: three overlapping hexagons. */
const Brandmark: FC<BrandmarkProps> = ({
  label,
  size = "md",
  mono = false,
  hover = false,
}) => {
  // Ids of its own, so a hidden copy elsewhere on the page can't blank it.
  const id = `brandmark-${useId().replace(/[^\w-]/g, "")}`;

  return (
    <svg
      viewBox="0 0 5000 4330.17"
      {...(label?.trim()
        ? { role: "img", "aria-label": label }
        : { "aria-hidden": true })}
      {...stylex.props(
        styles.mark,
        styles[size],
        mono ? styles.mono : null,
        hover ? styles.hover : null,
      )}
    >
      {mono ? (
        <g fill="currentColor">
          <polygon points={hexagons.orange} />
          <polygon points={hexagons.blue} opacity={0.45} />
          <polygon points={hexagons.magenta} opacity={0.7} />
        </g>
      ) : (
        <>
          <defs>
            <linearGradient
              id={`${id}-orange`}
              x1="4735.838"
              y1="457.542"
              x2="2764.106"
              y2="2429.274"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset=".1143" stopColor="#F8A51C" />
              <stop offset=".2067" stopColor="#F68E28" />
              <stop offset=".3968" stopColor="#F2643E" />
              <stop offset=".5687" stopColor="#EF454E" />
              <stop offset=".7149" stopColor="#ED3358" />
              <stop offset=".818" stopColor="#EC2C5B" />
            </linearGradient>
            <linearGradient
              id={`${id}-blue`}
              x1="2338.944"
              y1="1973.054"
              x2="161.112"
              y2="3800.472"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset=".0778" stopColor="#0D4D9C" />
              <stop offset=".2579" stopColor="#1162AC" stopOpacity=".7735" />
              <stop offset=".628" stopColor="#1C98D4" stopOpacity=".3078" />
              <stop offset=".6754" stopColor="#1E9FD9" stopOpacity=".2483" />
              <stop offset=".903" stopColor="#28AAE1" stopOpacity=".1" />
            </linearGradient>
            <linearGradient
              id={`${id}-magenta`}
              x1="3485.914"
              y1="1179.179"
              x2="1514.182"
              y2="3150.91"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset=".1187" stopColor="#CD1E8B" stopOpacity=".9" />
              <stop offset=".2234" stopColor="#B52790" stopOpacity=".8852" />
              <stop offset=".4445" stopColor="#783E9C" stopOpacity=".8539" />
              <stop offset=".7616" stopColor="#1762AF" stopOpacity=".8091" />
              <stop offset=".8257" stopColor="#036AB3" stopOpacity=".8" />
            </linearGradient>
          </defs>
          <polygon points={hexagons.orange} fill={`url(#${id}-orange)`} />
          <polygon points={hexagons.blue} fill={`url(#${id}-blue)`} />
          <polygon points={hexagons.magenta} fill={`url(#${id}-magenta)`} />
        </>
      )}
    </svg>
  );
};

export default Brandmark;
