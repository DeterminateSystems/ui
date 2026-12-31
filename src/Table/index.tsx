"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import * as stylex from "@stylexjs/stylex";
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type FC,
  type HTMLAttributes,
  type ReactElement,
  type TdHTMLAttributes,
  type ThHTMLAttributes,
} from "react";
import { HiChevronDown, HiChevronUp, HiChevronUpDown } from "react-icons/hi2";

import { gaps } from "../theme/layout";
import { control, focusRing, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  fonts,
  layers,
  lineHeights,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  frame: {
    width: "100%",
    maxWidth: "100%",
    overflowX: "auto",
  },
  outline: {
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.xl,
  },
  maxHeight: (maxHeight: string) => ({
    maxHeight,
    overflowY: "auto",
    // Keeps the header's layer to the table: under the page's own sticky header.
    isolation: "isolate",
  }),

  table: {
    width: "100%",
    borderCollapse: "separate",
    borderSpacing: 0,
    fontSize: fontSizes.sm,
    lineHeight: lineHeights.normal,
    fontVariantNumeric: "tabular-nums",
    color: colors.foreground,
  },

  cell: {
    textAlign: "start",
    verticalAlign: "middle",
    borderWidth: 0,
    borderStyle: "solid",
    borderColor: colors.border,
  },
  head: {
    fontWeight: fontWeights.medium,
    whiteSpace: "nowrap",
    color: colors.mutedForeground,
    borderBlockEndWidth: 1,
  },
  // The section, not its cells, so that rows of headers stay in order.
  sticky: {
    position: "sticky",
    insetBlockStart: 0,
    zIndex: layers.sticky,
  },
  stickyCell: {
    backgroundColor: colors.background,
  },
  body: {
    borderBlockEndWidth: {
      default: 1,
      ":is(tr:last-child > *)": 0,
    },
  },
  foot: {
    fontWeight: fontWeights.medium,
    borderBlockStartWidth: 1,
  },
  rowHeader: {
    fontWeight: fontWeights.medium,
  },

  start: { textAlign: "start" },
  center: { textAlign: "center" },
  end: { textAlign: "end" },
  mono: { fontFamily: fonts.mono },
  muted: { color: colors.mutedForeground },
  nowrap: { whiteSpace: "nowrap" },

  striped: {
    backgroundColor: {
      default: null,
      ":nth-child(even)": colors.muted,
    },
  },
  // Over the stripe, not in place of it.
  hover: {
    backgroundImage: {
      default: null,
      ":hover": `linear-gradient(${colors.accent}, ${colors.accent})`,
    },
  },

  sort: {
    display: "inline-flex",
    alignItems: "center",
    cursor: "pointer",
    borderRadius: radii.xs,
    color: {
      default: "inherit",
      ":hover": colors.foreground,
    },
  },
  sortIcon: {
    flexShrink: 0,
    width: sizes.iconXs,
    height: sizes.iconXs,
  },
  sorted: {
    color: colors.foreground,
  },

  caption: {
    captionSide: "bottom",
    textAlign: "start",
    color: colors.mutedForeground,
  },
  captionRule: {
    borderBlockStartWidth: 1,
    borderBlockStartStyle: "solid",
    borderBlockStartColor: colors.border,
  },

  empty: {
    textAlign: "center",
    color: colors.mutedForeground,
  },
});

const paddings = stylex.create({
  sm: {
    paddingBlock: space.xs,
    paddingInline: space.sm,
  },
  md: {
    paddingBlock: space.sm,
    paddingInline: space.md,
  },
});

// A thin scrollbar whose track starts below the header, where browsers let
// it (Chrome and Safari): the header's padding, a line of its type, its rule.
const scrollbars = stylex.create({
  bar: {
    "::-webkit-scrollbar": {
      width: space.sm,
      height: space.sm,
    },
    "::-webkit-scrollbar-track": {
      backgroundColor: "transparent",
    },
    // Clear of the frame's rounded corner.
    "::-webkit-scrollbar-track:vertical": {
      marginBlockEnd: radii.lg,
    },
    "::-webkit-scrollbar-corner": {
      backgroundColor: "transparent",
    },
    "::-webkit-scrollbar-thumb": {
      backgroundColor: colors.borderHover,
      backgroundClip: "padding-box",
      borderWidth: 3,
      borderStyle: "solid",
      borderColor: "transparent",
      borderRadius: radii.full,
    },
  },
  sm: {
    "::-webkit-scrollbar-track:vertical": {
      marginBlockStart: `calc(${space.xs} * 2 + ${fontSizes.sm} * ${lineHeights.normal} + 1px)`,
    },
  },
  md: {
    "::-webkit-scrollbar-track:vertical": {
      marginBlockStart: `calc(${space.sm} * 2 + ${fontSizes.sm} * ${lineHeights.normal} + 1px)`,
    },
  },
});

const emptyPaddings = stylex.create({
  sm: { paddingBlock: space.lg },
  md: { paddingBlock: space.xl },
});

type Size = "sm" | "md";
type Align = "start" | "center" | "end";
type Section = "head" | "body" | "foot";

interface TableState {
  variant: "outline" | "plain";
  size: Size;
  striped: boolean;
  highlightOnHover: boolean;
  sticky: boolean;
  captionId: string;
  setCaptioned: (captioned: boolean) => void;
}

const TableContext = createContext<TableState>({
  variant: "outline",
  size: "md",
  striped: false,
  highlightOnHover: false,
  sticky: false,
  captionId: "",
  setCaptioned: () => undefined,
});

const SectionContext = createContext<Section>("body");

/** The cell's own attributes, passed through. Not `className` or `style`. */
type PartProps<E extends HTMLElement> = Omit<HTMLAttributes<E>, "className" | "style">;

export interface TableProps extends Omit<HTMLAttributes<HTMLTableElement>, "className" | "style"> {
  /**
   * `outline` (the default), in a bordered, rounded frame, or `plain`, with rules alone: in a card,
   * say.
   */
  variant?: "outline" | "plain";
  /** `md` (the default), or `sm`, for more rows in less room. */
  size?: Size;
  /** Tint every other row. */
  striped?: boolean;
  /** Tint the row under the pointer. */
  highlightOnHover?: boolean;
  /** Scroll within this height, a CSS length, with the header kept in view. */
  maxHeight?: string;
}

/** What names the frame, when it scrolls: the table's own label, or its caption. */
function regionName(
  captionId: string | undefined,
  { "aria-label": label, "aria-labelledby": labelledBy }: HTMLAttributes<HTMLTableElement>,
) {
  const hasLabel = label !== undefined && label.trim() !== "";
  const by = labelledBy ?? (hasLabel ? undefined : captionId);
  return hasLabel || by !== undefined ? { "aria-label": label, "aria-labelledby": by } : null;
}

/**
 * Rows and columns of data. A table wider than its frame scrolls sideways
 * in it rather than widening the page, and the frame takes focus then, to
 * scroll by keyboard.
 */
const Table = ({
  variant = "outline",
  size = "md",
  striped = false,
  highlightOnHover = false,
  maxHeight,
  children,
  ...rest
}: TableProps): ReactElement => {
  const captionId = useId();
  const frame = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);
  const [captioned, setCaptioned] = useState(false);

  useEffect(() => {
    const element = frame.current;
    if (element === null) {
      return;
    }
    const measure = () =>
      setScrolls(
        element.scrollWidth > element.clientWidth || element.scrollHeight > element.clientHeight,
      );
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    if (element.firstElementChild !== null) {
      observer.observe(element.firstElementChild);
    }
    return () => observer.disconnect();
  }, []);

  const name = regionName(captioned ? captionId : undefined, rest);

  return (
    <TableContext.Provider
      value={{
        variant,
        size,
        striped,
        highlightOnHover,
        sticky: maxHeight !== undefined,
        captionId,
        setCaptioned,
      }}
    >
      <div
        ref={frame}
        {...(scrolls && { tabIndex: 0, ...(name !== null && { role: "region", ...name }) })}
        {...stylex.props(
          focusRing.offset,
          styles.frame,
          variant === "outline" && styles.outline,
          maxHeight !== undefined && styles.maxHeight(maxHeight),
          maxHeight !== undefined && scrollbars.bar,
          maxHeight !== undefined && scrollbars[size],
        )}
      >
        <table {...rest} {...stylex.props(styles.table)}>
          {children}
        </table>
      </div>
    </TableContext.Provider>
  );
};

/** The column headers' row, above the body. */
const Header: FC<PartProps<HTMLTableSectionElement>> = (props) => {
  const { sticky } = useContext(TableContext);

  return (
    <SectionContext.Provider value="head">
      <thead {...props} {...stylex.props(sticky && styles.sticky)} />
    </SectionContext.Provider>
  );
};

/** The rows. */
const Body: FC<PartProps<HTMLTableSectionElement>> = (props) => (
  <SectionContext.Provider value="body">
    <tbody {...props} />
  </SectionContext.Provider>
);

/** Rows below the body, ruled off from it: totals, say. */
const Footer: FC<PartProps<HTMLTableSectionElement>> = (props) => (
  <SectionContext.Provider value="foot">
    <tfoot {...props} />
  </SectionContext.Provider>
);

/** A row of cells. In the body, it takes the table's stripes and hover. */
const Row: FC<PartProps<HTMLTableRowElement>> = (props) => {
  const { striped, highlightOnHover } = useContext(TableContext);
  const body = useContext(SectionContext) === "body";

  return (
    <tr
      {...props}
      {...stylex.props(
        body && (striped || highlightOnHover) && transition.colors,
        body && striped && styles.striped,
        body && highlightOnHover && styles.hover,
      )}
    />
  );
};

interface CellLook {
  /** `start` (the default), `center`, or `end`, for numbers. */
  align?: Align;
  /** In the mono face, for code-like text: a name, a version, a hash. */
  mono?: boolean;
  /** In a quieter color, for what's secondary: a date, a summary. */
  muted?: boolean;
  /** Kept to one line. */
  nowrap?: boolean;
}

function useCell({ align = "start", mono = false, muted = false, nowrap = false }: CellLook) {
  const { size, sticky } = useContext(TableContext);
  const section = useContext(SectionContext);

  return [
    styles.cell,
    paddings[size],
    section === "head" && styles.head,
    section === "head" && sticky && styles.stickyCell,
    section === "body" && styles.body,
    section === "foot" && styles.foot,
    styles[align],
    mono && styles.mono,
    muted && styles.muted,
    nowrap && styles.nowrap,
  ];
}

export type TableSort = "ascending" | "descending" | "none";

export interface TableColumnHeaderProps
  extends
    Omit<ThHTMLAttributes<HTMLTableCellElement>, "className" | "style" | "scope" | "align">,
    Omit<CellLook, "mono" | "muted"> {
  /** How the rows are sorted by this column: shown with `onSort`, and told to screen readers. */
  sort?: TableSort;
  /** Makes the header a button that sorts by this column. The rows are the caller's to sort. */
  onSort?: () => void;
}

const sortIcons = {
  ascending: HiChevronUp,
  descending: HiChevronDown,
  none: HiChevronUpDown,
} as const;

/** A column's header, in `Table.Header`. */
const ColumnHeader: FC<TableColumnHeaderProps> = ({
  align,
  nowrap,
  sort = "none",
  onSort,
  children,
  ...rest
}) => {
  const cell = useCell({ align, nowrap });
  const Icon = sortIcons[sort];

  return (
    <th
      scope="col"
      {...(sort !== "none" && { "aria-sort": sort })}
      {...rest}
      {...stylex.props(...cell)}
    >
      {onSort === undefined ? (
        children
      ) : (
        <BaseButton
          type="button"
          aria-label={rest["aria-label"]}
          aria-labelledby={rest["aria-labelledby"]}
          onClick={onSort}
          {...stylex.props(
            control.reset,
            transition.colors,
            focusRing.offset,
            gaps.xxs,
            styles.sort,
            sort !== "none" && styles.sorted,
          )}
        >
          {children}
          <Icon aria-hidden="true" {...stylex.props(styles.sortIcon)} />
        </BaseButton>
      )}
    </th>
  );
};

export interface TableRowHeaderProps
  extends
    Omit<ThHTMLAttributes<HTMLTableCellElement>, "className" | "style" | "scope" | "align">,
    CellLook {}

/** The cell that names its row, first in it: a `<th>` to screen readers, in a heavier weight. */
const RowHeader: FC<TableRowHeaderProps> = ({ align, mono, muted, nowrap, ...rest }) => (
  <th
    scope="row"
    {...rest}
    {...stylex.props(...useCell({ align, mono, muted, nowrap }), styles.rowHeader)}
  />
);

export interface TableCellProps
  extends Omit<TdHTMLAttributes<HTMLTableCellElement>, "className" | "style" | "align">, CellLook {}

/** A cell of data. */
const Cell: FC<TableCellProps> = ({ align, mono, muted, nowrap, ...rest }) => (
  <td {...rest} {...stylex.props(...useCell({ align, mono, muted, nowrap }))} />
);

/** What the table shows, under it, in a quieter color. Screen readers name the table by it. */
const Caption: FC<Omit<PartProps<HTMLTableCaptionElement>, "id">> = (props) => {
  const { variant, size, captionId, setCaptioned } = useContext(TableContext);

  useEffect(() => {
    setCaptioned(true);
    return () => setCaptioned(false);
  }, [setCaptioned]);

  return (
    <caption
      {...props}
      id={captionId}
      {...stylex.props(styles.caption, paddings[size], variant === "outline" && styles.captionRule)}
    />
  );
};

export interface TableEmptyProps extends Omit<PartProps<HTMLTableCellElement>, "colSpan"> {
  /** How many columns the table has, for the message to span. */
  colSpan: number;
}

/** A row in place of the rows, in `Table.Body`, when there are none. */
const Empty: FC<TableEmptyProps> = ({ colSpan, ...rest }) => {
  const { size } = useContext(TableContext);

  return (
    <tr>
      <td
        colSpan={colSpan}
        {...rest}
        {...stylex.props(styles.cell, paddings[size], emptyPaddings[size], styles.empty)}
      />
    </tr>
  );
};

Table.Header = Header;
Table.Body = Body;
Table.Footer = Footer;
Table.Row = Row;
Table.ColumnHeader = ColumnHeader;
Table.RowHeader = RowHeader;
Table.Cell = Cell;
Table.Caption = Caption;
Table.Empty = Empty;

export default Table;
