"use client";

import * as stylex from "@stylexjs/stylex";
import { useEffect, useState, type FC, type ReactNode } from "react";
import { HiListBullet } from "react-icons/hi2";

import Group from "../Group";
import Stack from "../Stack";
import { focusRing, transition } from "../theme/styles";
import { colors, fontSizes, fontWeights, radii, sizes, space } from "../theme/tokens.stylex";

const styles = stylex.create({
  heading: {
    marginBlockEnd: space.md,
    fontSize: fontSizes.xs,
    lineHeight: "1rem",
    fontWeight: fontWeights.semibold,
    color: colors.mutedForeground,
  },
  icon: {
    flexShrink: 0,
    width: sizes.iconXs,
    height: sizes.iconXs,
  },
  link: {
    position: "relative",
    display: "block",
    paddingBlock: sizes.onThisPageLink,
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
      default: colors.mutedForeground,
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

/** The page's `scroll-padding-top` in pixels: a percentage is of the window's height. */
function scrollPadding(root: HTMLElement): number {
  const value = getComputedStyle(root).scrollPaddingTop;
  const amount = parseFloat(value) || 0;
  return value.endsWith("%") ? (amount / 100) * root.clientHeight : amount;
}

/**
 * The last heading scrolled up past the page's `scroll-padding-top`, or the last of all at the
 * bottom.
 */
function useCurrentHeading(ids: readonly string[]): string | undefined {
  const [current, setCurrent] = useState<string>();
  const key = ids.join(" ");

  useEffect(() => {
    const targets = key.split(" ");
    let frame: number | undefined;
    // Looked up each time, so headings that mount or change later count.
    const update = () => {
      frame = undefined;
      const headings = targets
        .map((id) => document.getElementById(id))
        .filter((heading) => heading !== null);
      const root = document.documentElement;
      const top = scrollPadding(root);
      const atBottom =
        window.scrollY > 0 && window.innerHeight + window.scrollY >= root.scrollHeight - 1;
      let found: HTMLElement | undefined;
      if (atBottom) {
        found = headings.at(-1);
      } else {
        for (const heading of headings) {
          if (heading.getBoundingClientRect().top > top + 1) {
            break;
          }
          found = heading;
        }
      }
      setCurrent(found?.id);
    };
    const schedule = () => {
      frame ??= requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      if (frame !== undefined) {
        cancelAnimationFrame(frame);
      }
    };
  }, [key]);

  return current;
}

/**
 * A page's table of contents: its sections and the ones under them, the one
 * being read marked as you scroll.
 */
const OnThisPage: FC<OnThisPageProps> = ({ headings, label = "On this page" }) => {
  const current = useCurrentHeading(headings.map((heading) => heading.id));
  if (headings.length === 0) {
    return null;
  }

  return (
    <nav aria-label={label}>
      <div {...stylex.props(styles.heading)}>
        <Group gap="xs" wrap={false}>
          <HiListBullet aria-hidden="true" {...stylex.props(styles.icon)} />
          {label}
        </Group>
      </div>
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
                heading.id === current && heading.level === 3 ? styles.currentSub : null,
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
