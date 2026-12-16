"use client";

import * as stylex from "@stylexjs/stylex";
import { useEffect, useState, type FC, type ReactNode } from "react";
import { HiOutlineBars3BottomLeft } from "react-icons/hi2";

import Stack from "../Stack";
import { gaps } from "../theme/layout";
import { focusRing, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  sizes,
  space,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  heading: {
    display: "flex",
    alignItems: "center",
    margin: 0,
    marginBlockEnd: space.sm,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.semibold,
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    color: colors.mutedForeground,
  },
  icon: {
    width: sizes.iconSm,
    height: sizes.iconSm,
  },
  // A rule down the side, which the current heading's mark sits on.
  list: {
    borderInlineStartWidth: 1,
    borderInlineStartStyle: "solid",
    borderInlineStartColor: colors.border,
  },
  link: {
    position: "relative",
    display: "block",
    paddingBlock: space.xxs,
    paddingInlineStart: space.sm,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.normal,
    textDecoration: "none",
    color: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
    },
  },
  sub: {
    paddingInlineStart: space.lg,
  },
  // The heading being read: in the text's color, marked on the rule.
  current: {
    color: colors.foreground,
    fontWeight: fontWeights.medium,
    "::before": {
      content: '""',
      position: "absolute",
      insetBlock: space.xxs,
      insetInlineStart: -1,
      width: 2,
      borderRadius: 1,
      backgroundColor: colors.foreground,
    },
  },
});

export interface OnThisPageHeading {
  /** The heading's `id`, which its link jumps to. */
  id: string;
  title: ReactNode;
  /** `2` for a section, `3` for one under it. */
  level: 2 | 3;
}

export interface OnThisPageProps {
  /** The page's `h2`s and `h3`s, in order. */
  headings: readonly OnThisPageHeading[];
  /** Its heading, and what it's called to screen readers. Defaults to "On this page". */
  label?: string;
}

/** The last heading scrolled up past the page's `scroll-padding-top`, or the last of all at the bottom. */
function useCurrentHeading(ids: readonly string[]): string | undefined {
  const [current, setCurrent] = useState<string>();
  const key = ids.join(" ");

  useEffect(() => {
    const headings = key
      .split(" ")
      .map((id) => document.getElementById(id))
      .filter((heading) => heading !== null);
    if (headings.length === 0) return;

    let scheduled = false;
    const update = () => {
      scheduled = false;
      const root = document.documentElement;
      const top = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const atBottom =
        window.innerHeight + window.scrollY >= root.scrollHeight - 1;
      let found: HTMLElement | undefined;
      if (atBottom) {
        found = headings.at(-1);
      } else {
        for (const heading of headings) {
          if (heading.getBoundingClientRect().top > top + 1) break;
          found = heading;
        }
      }
      setCurrent(found?.id);
    };
    const schedule = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [key]);

  return current;
}

/**
 * A page's table of contents: its sections and the ones under them, the one
 * being read marked as you scroll.
 */
const OnThisPage: FC<OnThisPageProps> = ({
  headings,
  label = "On this page",
}) => {
  const current = useCurrentHeading(headings.map((heading) => heading.id));
  if (headings.length === 0) return null;

  return (
    <nav aria-label={label}>
      <p {...stylex.props(styles.heading, gaps.xs)}>
        <HiOutlineBars3BottomLeft
          aria-hidden="true"
          {...stylex.props(styles.icon)}
        />
        {label}
      </p>
      <div {...stylex.props(styles.list)}>
        <Stack as="ul" gap="none">
          {headings.map((heading) => (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                aria-current={heading.id === current ? "location" : undefined}
                {...stylex.props(
                  transition.colors,
                  focusRing.inset,
                  styles.link,
                  heading.level === 3 ? styles.sub : null,
                  heading.id === current ? styles.current : null,
                )}
              >
                {heading.title}
              </a>
            </li>
          ))}
        </Stack>
      </div>
    </nav>
  );
};

export default OnThisPage;
