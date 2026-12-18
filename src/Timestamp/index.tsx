"use client";

import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import * as stylex from "@stylexjs/stylex";
import { useState, useSyncExternalStore, type FC, type ReactNode } from "react";

import { gaps } from "../theme/layout";
import { control, focusRing, transition } from "../theme/styles";
import { colors, fontSizes, fontWeights, radii, sizes, space } from "../theme/tokens.stylex";

const styles = stylex.create({
  root: {
    display: "inline-flex",
    alignItems: "center",
    flexWrap: "wrap",
    columnGap: space.sm,
    rowGap: space.xxs,
    fontSize: fontSizes.sm,
    color: colors.mutedForeground,
  },
  // A badge of how fresh the page is: framed, small.
  pill: {
    paddingBlock: space.xxs,
    paddingInlineStart: space.sm,
    paddingInlineEnd: space.xxs,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    // Half its height on one line, so it's a pill; wrapped, a rounded box.
    borderRadius: radii.xl,
    fontSize: fontSizes.xs,
  },
  text: {
    display: "inline-flex",
    alignItems: "center",
  },
  dot: {
    flexShrink: 0,
    width: "0.375rem",
    height: "0.375rem",
    borderRadius: radii.full,
    backgroundColor: colors.success,
  },
  time: {
    fontWeight: fontWeights.medium,
    color: colors.foreground,
    fontVariantNumeric: "tabular-nums",
  },

  // Local or UTC: two small choices, the chosen one filled.
  zones: {
    display: "inline-flex",
    padding: 2,
    borderRadius: radii.full,
    backgroundColor: colors.accent,
  },
  zone: {
    display: "inline-flex",
    alignItems: "center",
    height: `calc(${sizes.badgeSm} - 4px)`,
    paddingInline: space.xs,
    borderRadius: radii.full,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.medium,
    cursor: "pointer",
    color: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
      ":is([data-pressed])": colors.foreground,
    },
    backgroundColor: {
      default: "transparent",
      ":is([data-pressed])": colors.background,
    },
    boxShadow: {
      default: "none",
      ":is([data-pressed])": `inset 0 0 0 1px ${colors.border}`,
    },
  },
});

export type TimestampZone = "local" | "utc";

/** The calendar day of `date` in `timeZone`, as YYYY-MM-DD, for comparing days. */
function dayOf(date: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/** Days from `then` to `now`, by the calendar in `timeZone`. */
function daysBetween(then: Date, now: Date, timeZone: string): number {
  const a = Date.parse(`${dayOf(then, timeZone)}T00:00:00Z`);
  const b = Date.parse(`${dayOf(now, timeZone)}T00:00:00Z`);
  return Math.round((b - a) / 86_400_000);
}

/**
 * When, as a person would say it: "today at 9:01 PM", "yesterday at 9:01
 * PM", "on Monday at 9:01 PM", "on Dec 3 at 9:01 PM", or with the year once
 * it's another year's. In UTC, on a 24-hour clock, with "UTC" after it.
 */
export function describeTime(
  date: Date,
  now: Date,
  zone: TimestampZone,
  localZone: string,
): string {
  const timeZone = zone === "utc" ? "UTC" : localZone;
  const time =
    zone === "utc"
      ? `${new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(date)} UTC`
      : new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit" }).format(
          date,
        );
  const days = daysBetween(date, now, timeZone);
  if (days === 0) {
    return `today at ${time}`;
  }
  if (days === 1) {
    return `yesterday at ${time}`;
  }
  if (days > 1 && days < 7) {
    return `on ${new Intl.DateTimeFormat("en-US", { timeZone, weekday: "long" }).format(date)} at ${time}`;
  }
  const sameYear = dayOf(date, timeZone).slice(0, 4) === dayOf(now, timeZone).slice(0, 4);
  const day = new Intl.DateTimeFormat("en-US", {
    timeZone,
    month: "short",
    day: "numeric",
    ...(!sameYear && { year: "numeric" }),
  }).format(date);
  return `on ${day} at ${time}`;
}

const noChange = () => () => {};
const browserZone = () => new Intl.DateTimeFormat().resolvedOptions().timeZone;

export interface TimestampProps {
  /** When: a `Date`, or an ISO timestamp. */
  date: Date | string;
  /** Before the time: "Updated". */
  label?: ReactNode;
  /** The zone shown, for a controlled timestamp, with `onZoneChange`. */
  zone?: TimestampZone;
  /** The zone shown at first, when it's left to the timestamp. Defaults to `local`. */
  defaultZone?: TimestampZone;
  /** Called with the zone chosen: save it, in a cookie, say, for the next page. */
  onZoneChange?: (zone: TimestampZone) => void;
  /**
   * The reader's zone, as an IANA name, when the server knows it: from a
   * cookie, say. Rendered on the server without it, local time waits for
   * the browser, and shows UTC until then.
   */
  timeZone?: string;
  /** Offer the choice of local time or UTC. Defaults to `true`. */
  switchable?: boolean;
  /**
   * `plain` (the default), inline with the text around it, or `pill`, framed, with a dot: how fresh
   * a page is.
   */
  variant?: "plain" | "pill";
  /** What "today" is measured from. Defaults to now. */
  now?: Date;
}

/**
 * A time, said the way a person would: "Updated today at 9:01 PM". The
 * reader can switch it between their own time and UTC.
 */
const Timestamp: FC<TimestampProps> = ({
  date,
  label,
  zone,
  defaultZone = "local",
  onZoneChange,
  timeZone,
  switchable = true,
  variant = "plain",
  now,
}) => {
  const [own, setOwn] = useState<TimestampZone>(defaultZone);
  const shown = zone ?? own;
  // The browser's zone, unless the server was told it; UTC on the server otherwise.
  const localZone = useSyncExternalStore(
    noChange,
    () => timeZone ?? browserZone(),
    () => timeZone ?? "UTC",
  );
  const when = typeof date === "string" ? new Date(date) : date;
  const text = describeTime(when, now ?? new Date(), shown, localZone);

  return (
    <span {...stylex.props(styles.root, variant === "pill" && styles.pill)}>
      <span {...stylex.props(styles.text, gaps.xs)}>
        {variant === "pill" ? <span aria-hidden="true" {...stylex.props(styles.dot)} /> : null}
        <span>
          {label === undefined ? null : <>{label} </>}
          <time dateTime={when.toISOString()} {...stylex.props(styles.time)}>
            {text}
          </time>
        </span>
      </span>
      {switchable ? (
        <ToggleGroup
          aria-label="Time zone"
          value={[shown]}
          onValueChange={(next) => {
            const chosen = next.find((v): v is TimestampZone => v === "local" || v === "utc");
            if (chosen === undefined || chosen === shown) {
              return;
            }
            setOwn(chosen);
            onZoneChange?.(chosen);
          }}
          {...stylex.props(styles.zones)}
        >
          <Toggle
            value="local"
            {...stylex.props(control.reset, transition.colors, focusRing.offset, styles.zone)}
          >
            Local
          </Toggle>
          <Toggle
            value="utc"
            {...stylex.props(control.reset, transition.colors, focusRing.offset, styles.zone)}
          >
            UTC
          </Toggle>
        </ToggleGroup>
      ) : null}
    </span>
  );
};

export default Timestamp;
