"use client";

import * as stylex from "@stylexjs/stylex";
import { useEffect, useState, type FC, type ReactNode } from "react";

import Stack from "../Stack";
import { focusRing, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  radii,
  scale,
  sizes,
  space,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  heading: {
    display: "flex",
    alignItems: "center",
    gap: `calc(${scale.unit} * 1.5)`,
    margin: 0,
    marginBlockEnd: space.md,
    fontSize: fontSizes.xs,
    lineHeight: "1rem",
    fontWeight: fontWeights.semibold,
    color: colors.faintForeground,
  },
  icon: {
    flexShrink: 0,
    width: sizes.iconXs,
    height: sizes.iconXs,
  },
  link: {
    position: "relative",
    display: "block",
    paddingBlock: `calc(${scale.unit} * 0.5)`,
    fontSize: fontSizes.sm,
    lineHeight: "1.25rem",
    textDecoration: "none",
    color: {
      default: colors.softForeground,
      ":hover": colors.foreground,
    },
  },
  sub: {
    paddingInlineStart: space.sm,
    color: {
      default: colors.faintForeground,
      ":hover": colors.foreground,
    },
  },
  // The heading being read: bolder, without reflowing.
  current: {
    color: colors.foreground,
    WebkitTextStroke: "0.03em currentColor",
  },
  // And, under a section, marked beside it.
  currentSub: {
    "::before": {
      content: '""',
      position: "absolute",
      insetBlock: space.xxs,
      insetInlineStart: 0,
      width: 2,
      borderRadius: radii.full,
      backgroundColor: colors.mark,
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
      <p {...stylex.props(styles.heading)}>
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          {...stylex.props(styles.icon)}
        >
          <g
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <path d="M6 4h7M6 8h7M6 12h7" />
          </g>
          <g fill="currentColor">
            <circle cx="2.75" cy="4" r="1" />
            <circle cx="2.75" cy="8" r="1" />
            <circle cx="2.75" cy="12" r="1" />
          </g>
        </svg>
        {label}
      </p>
      <Stack as="ul" gap="xxs">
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
                heading.id === current && heading.level === 3
                  ? styles.currentSub
                  : null,
              )}
            >
              {heading.title}
            </a>
          </li>
        ))}
      </Stack>
    </nav>
  );
};

export default OnThisPage;
