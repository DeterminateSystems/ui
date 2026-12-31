"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { Select } from "@base-ui/react/select";
import * as stylex from "@stylexjs/stylex";
import {
  createContext,
  useContext,
  useId,
  type FC,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import {
  HiCheck,
  HiChevronLeft,
  HiChevronRight,
  HiChevronUpDown,
  HiEllipsisHorizontal,
} from "react-icons/hi2";

import Button from "../Button";
import Group from "../Group";
import { Anchor } from "../Link";
import { gaps } from "../theme/layout";
import { a11y, control, focusRing, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  layers,
  media,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  nav: {
    fontSize: fontSizes.sm,
    fontVariantNumeric: "tabular-nums",
  },
  muted: {
    color: colors.mutedForeground,
  },
  text: {
    margin: 0,
    color: colors.mutedForeground,
  },

  pages: {
    display: {
      default: "none",
      [media.sm]: "flex",
    },
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  status: {
    display: {
      default: "inline",
      [media.sm]: "none",
    },
    color: colors.mutedForeground,
  },
  page: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    boxSizing: "border-box",
    minWidth: sizes.controlSm,
    height: sizes.controlSm,
    paddingInline: space.xs,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "transparent",
    borderRadius: radii.full,
    textDecoration: "none",
    cursor: "pointer",
    color: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
    },
    backgroundColor: {
      default: "transparent",
      ":hover": colors.accent,
    },
  },
  current: {
    fontWeight: fontWeights.medium,
    borderColor: colors.border,
    color: colors.foreground,
    backgroundColor: {
      default: colors.control,
      ":hover": colors.control,
    },
  },
  gap: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: sizes.controlSm,
    height: sizes.controlSm,
    color: colors.mutedForeground,
  },
  icon: {
    flexShrink: 0,
    width: sizes.iconSm,
    height: sizes.iconSm,
  },

  trigger: {
    display: "inline-flex",
    alignItems: "center",
    boxSizing: "border-box",
    height: sizes.controlSm,
    paddingInlineStart: space.sm,
    paddingInlineEnd: space.xs,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.full,
    cursor: "pointer",
    fontWeight: fontWeights.medium,
    color: colors.foreground,
    backgroundColor: {
      default: colors.control,
      ":hover": colors.accent,
    },
  },
  triggerIcon: {
    display: "inline-flex",
    color: colors.mutedForeground,
  },
  positioner: {
    zIndex: layers.popover,
  },
  popup: {
    boxSizing: "border-box",
    minWidth: "var(--anchor-width)",
    padding: space.xxs,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.lg,
    maxHeight: "var(--available-height)",
    overflowY: "auto",
    backgroundColor: colors.background,
    color: colors.foreground,
    fontSize: fontSizes.sm,
    fontVariantNumeric: "tabular-nums",
    outlineStyle: "none",
  },
  item: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    boxSizing: "border-box",
    minHeight: sizes.controlSm,
    paddingInline: space.sm,
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: radii.md,
    cursor: "pointer",
    userSelect: "none",
    outlineStyle: "none",
    color: {
      default: colors.mutedForeground,
      ":is([data-highlighted], [data-selected])": colors.foreground,
    },
    borderColor: {
      default: "transparent",
      ":is([data-highlighted])": colors.border,
    },
    backgroundColor: {
      default: "transparent",
      ":is([data-highlighted])": colors.accent,
    },
  },
  check: {
    display: "inline-flex",
    width: sizes.iconSm,
    height: sizes.iconSm,
    color: colors.foreground,
  },
});

const range = (from: number, to: number) =>
  Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i);

const number = (n: number) => n.toLocaleString("en-US");

/** The pages to show, with `null` for a run left out. */
export function pageItems(
  page: number,
  pages: number,
  siblings = 1,
  boundaries = 1,
): (number | null)[] {
  const slots = siblings * 2 + boundaries * 2 + 3;
  if (pages <= slots) {
    return range(1, pages);
  }
  const start = Math.max(page - siblings, boundaries + 1);
  const end = Math.min(page + siblings, pages - boundaries);
  const run = siblings * 2 + boundaries + 2;
  if (start <= boundaries + 2) {
    return [...range(1, run), null, ...range(pages - boundaries + 1, pages)];
  }
  if (end >= pages - boundaries - 1) {
    return [...range(1, boundaries), null, ...range(pages - run + 1, pages)];
  }
  return [
    ...range(1, boundaries),
    null,
    ...range(start, end),
    null,
    ...range(pages - boundaries + 1, pages),
  ];
}

interface PaginationState {
  page: number;
  pages: number;
  total?: number;
  perPage?: number;
  href?: (page: number) => string;
  onPageChange?: (page: number, event: MouseEvent) => void;
}

const PaginationContext = createContext<PaginationState>({ page: 1, pages: 1 });

/** A page's link or button: a link with `href`, a button without. Past either end, neither. */
function useGo(target: number) {
  const { pages, href, onPageChange } = useContext(PaginationContext);
  if (target < 1 || target > pages) {
    return { onClick: undefined };
  }
  const onClick = onPageChange ? (event: MouseEvent) => onPageChange(target, event) : undefined;
  return href ? { href: href(target), onClick } : { onClick };
}

interface CommonProps {
  /** The page shown, from 1. */
  page: number;
  /**
   * Each page's address. With it, every page is a link, so a page can be
   * shared, opened in a new tab, and rendered on the server.
   */
  href?: (page: number) => string;
  /** Called with the page clicked. Without `href`, the pages are buttons. */
  onPageChange?: (page: number, event: MouseEvent) => void;
  /** Names the navigation for screen readers. Defaults to "Pagination". */
  "aria-label"?: string;
  /**
   * The parts, laid out in a row that wraps. Leave it out for the range,
   * then previous, the pages, and next.
   */
  children?: ReactNode;
}

export type PaginationProps = CommonProps &
  (
    | {
        /** How many rows there are in all. */
        total: number;
        /** How many rows to a page. */
        perPage: number;
        pages?: undefined;
      }
    | {
        /** How many pages there are, when the rows aren't counted. */
        pages: number;
        total?: undefined;
        perPage?: undefined;
      }
  );

/** Moves through rows of data a page at a time. */
const Pagination = ({
  page,
  href,
  onPageChange,
  "aria-label": label = "Pagination",
  children,
  ...count
}: PaginationProps): ReactElement => {
  const pages = Math.max(1, count.pages ?? Math.ceil(count.total / Math.max(1, count.perPage)));

  return (
    <PaginationContext.Provider
      value={{
        page: Math.min(Math.max(1, page), pages),
        pages,
        total: count.total,
        perPage: count.perPage,
        href,
        onPageChange,
      }}
    >
      <nav aria-label={label} {...stylex.props(styles.nav)}>
        <Group gap="md" justify="between">
          {children ?? (
            <>
              {count.total === undefined ? null : <Range />}
              <Group gap="xs" wrap={false}>
                <Previous />
                <Pages />
                <Next />
              </Group>
            </>
          )}
        </Group>
      </nav>
    </PaginationContext.Provider>
  );
};

export interface PaginationRangeProps {
  /** What the rows are, after the count: "issues". */
  children?: ReactNode;
}

/** Which rows are shown, of how many: "51–100 of 430 issues". */
const Range: FC<PaginationRangeProps> = ({ children }) => {
  const { page, total, perPage } = useContext(PaginationContext);
  if (total === undefined || perPage === undefined) {
    return null;
  }
  const first = total === 0 ? 0 : (page - 1) * perPage + 1;
  const last = Math.min(total, page * perPage);
  const noun = children === undefined ? null : <> {children}</>;

  return (
    <p {...stylex.props(styles.text)}>
      {total === 0 ? (
        <>0 of 0{noun}</>
      ) : (
        <>
          {number(first)}–{number(last)} of {number(total)}
          {noun}
        </>
      )}
    </p>
  );
};

/** To the page before, or nothing to press on the first page. */
const Previous: FC = () => {
  const { page } = useContext(PaginationContext);
  const go = useGo(page - 1);

  return page <= 1 ? (
    <Button size="sm" icon={<HiChevronLeft />} disabled>
      Previous<span {...stylex.props(a11y.visuallyHidden)}> page</span>
    </Button>
  ) : (
    <Button size="sm" icon={<HiChevronLeft />} rel="prev" {...go}>
      Previous<span {...stylex.props(a11y.visuallyHidden)}> page</span>
    </Button>
  );
};

/** To the page after, or nothing to press on the last page. */
const Next: FC = () => {
  const { page, pages } = useContext(PaginationContext);
  const go = useGo(page + 1);

  return page >= pages ? (
    <Button size="sm" endIcon={<HiChevronRight />} disabled>
      Next<span {...stylex.props(a11y.visuallyHidden)}> page</span>
    </Button>
  ) : (
    <Button size="sm" endIcon={<HiChevronRight />} rel="next" {...go}>
      Next<span {...stylex.props(a11y.visuallyHidden)}> page</span>
    </Button>
  );
};

const PageItem: FC<{ target: number }> = ({ target }) => {
  const { page } = useContext(PaginationContext);
  const go = useGo(target);
  const current = target === page;
  const look = stylex.props(
    control.reset,
    transition.colors,
    focusRing.offset,
    styles.page,
    current && styles.current,
  );
  const label = (
    <>
      <span {...stylex.props(a11y.visuallyHidden)}>Page </span>
      {target}
    </>
  );

  return go.href === undefined ? (
    <BaseButton
      type="button"
      {...go}
      {...(current && { "aria-current": "page" as const })}
      {...look}
    >
      {label}
    </BaseButton>
  ) : (
    <Anchor {...go} {...(current && { "aria-current": "page" as const })} {...look}>
      {label}
    </Anchor>
  );
};

export interface PaginationPagesProps {
  /** Pages shown on each side of the current one. Defaults to 1. */
  siblings?: number;
  /** Pages shown at each end. Defaults to 1. */
  boundaries?: number;
}

/**
 * The pages by number, with a run left out as "…". On a phone, where
 * they'd crowd, "3 / 9" instead.
 */
const Pages: FC<PaginationPagesProps> = ({ siblings = 1, boundaries = 1 }) => {
  const { page, pages } = useContext(PaginationContext);

  return (
    <>
      <ol role="list" {...stylex.props(styles.pages, gaps.xxs)}>
        {pageItems(page, pages, siblings, boundaries).map((item, i) => (
          <li key={item ?? `gap-${i}`}>
            {item === null ? (
              <span aria-hidden="true" {...stylex.props(styles.gap)}>
                <HiEllipsisHorizontal {...stylex.props(styles.icon)} />
              </span>
            ) : (
              <PageItem target={item} />
            )}
          </li>
        ))}
      </ol>
      <Status />
    </>
  );
};

/** Where you are, in words: "3 / 9", read as "Page 3 of 9". Only on a phone. */
const Status: FC = () => {
  const { page, pages } = useContext(PaginationContext);

  return (
    <span {...stylex.props(styles.status)}>
      <span {...stylex.props(a11y.visuallyHidden)}>
        Page {page} of {pages}
      </span>
      <span aria-hidden="true">
        {page} / {pages}
      </span>
    </span>
  );
};

export interface PaginationPerPageProps {
  /** The counts to choose from. */
  options: readonly number[];
  /** Called with the count chosen. */
  onChange: (perPage: number) => void;
  /** Beside the choice. Defaults to "Per page". */
  label?: string;
}

/** A choice of how many rows to a page. */
const PerPage: FC<PaginationPerPageProps> = ({ options, onChange, label = "Per page" }) => {
  const { perPage } = useContext(PaginationContext);
  // Named by its label by id: Select.Label doesn't link the trigger in a
  // production build.
  const labelId = useId();

  return (
    <Select.Root
      value={perPage ?? null}
      onValueChange={(value) => {
        if (value !== null) {
          onChange(value);
        }
      }}
      items={options.map((n) => ({ value: n, label: String(n) }))}
    >
      <Group gap="xs" wrap={false}>
        <span id={labelId} {...stylex.props(styles.muted)}>
          {label}
        </span>
        <Select.Trigger
          aria-labelledby={labelId}
          {...stylex.props(
            control.reset,
            transition.colors,
            focusRing.offset,
            gaps.xxs,
            styles.trigger,
          )}
        >
          <Select.Value />
          <Select.Icon {...stylex.props(styles.triggerIcon)}>
            <HiChevronUpDown {...stylex.props(styles.icon)} />
          </Select.Icon>
        </Select.Trigger>
      </Group>
      <Select.Portal>
        <Select.Positioner
          sideOffset={4}
          alignItemWithTrigger={false}
          {...stylex.props(styles.positioner)}
        >
          <Select.Popup {...stylex.props(styles.popup)}>
            <Select.List aria-labelledby={labelId}>
              {options.map((n) => (
                <Select.Item key={n} value={n} {...stylex.props(gaps.sm, styles.item)}>
                  <Select.ItemText>{n}</Select.ItemText>
                  <Select.ItemIndicator {...stylex.props(styles.check)}>
                    <HiCheck {...stylex.props(styles.icon)} />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
};

Pagination.Range = Range;
Pagination.Previous = Previous;
Pagination.Next = Next;
Pagination.Pages = Pages;
Pagination.PerPage = PerPage;

export default Pagination;
