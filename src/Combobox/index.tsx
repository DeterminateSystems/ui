"use client";

import { Autocomplete } from "@base-ui/react/autocomplete";
import * as stylex from "@stylexjs/stylex";
import {
  Children,
  createContext,
  type FC,
  type ReactNode,
  type RefObject,
  useContext,
  useRef,
  useState,
} from "react";
import type { IconType } from "react-icons";
import { HiMagnifyingGlass, HiXMark } from "react-icons/hi2";

import Kbd from "../Kbd";
import { gaps } from "../theme/layout";
import { a11y, control, focusRing, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  layers,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  field: {
    display: "flex",
    alignItems: "center",
    color: colors.mutedForeground,
  },
  fieldInline: {
    paddingInline: space.md,
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: colors.border,
  },
  fieldBox: {
    height: sizes.control,
    paddingInline: space.sm,
    boxSizing: "border-box",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: {
      default: colors.border,
      ":focus-within": colors.borderHover,
    },
    borderRadius: radii.lg,
    backgroundColor: colors.control,
  },
  searchIcon: {
    flexShrink: 0,
    width: sizes.iconSm,
    height: sizes.iconSm,
  },
  input: {
    flexGrow: 1,
    minWidth: 0,
    height: sizes.control,
    padding: 0,
    borderWidth: 0,
    outlineStyle: "none",
    backgroundColor: "transparent",
    color: colors.foreground,
    fontSize: fontSizes.sm,
    "::placeholder": {
      color: colors.mutedForeground,
    },
    "::-webkit-search-cancel-button": {
      appearance: "none",
    },
  },
  inputLarge: {
    height: sizes.input,
    fontSize: fontSizes.base,
  },
  clear: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width: sizes.controlSm,
    height: sizes.controlSm,
    borderRadius: radii.md,
    cursor: "pointer",
    color: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
    },
  },
  clearIcon: {
    width: sizes.iconSm,
    height: sizes.iconSm,
  },
  list: {
    overflowY: "auto",
    overscrollBehavior: "contain",
    padding: space.xs,
    scrollPaddingBlock: space.xs,
    ":empty": {
      display: "none",
    },
  },
  listInline: {
    maxHeight: "min(60vh, 28rem)",
  },
  positioner: {
    zIndex: layers.popover,
    outlineStyle: "none",
  },
  popup: {
    boxSizing: "border-box",
    width: "var(--anchor-width)",
    maxHeight: "min(var(--available-height), 24rem)",
    overflowY: "auto",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.xl,
    backgroundColor: colors.background,
    color: colors.foreground,
    outlineStyle: "none",
  },
  group: {
    ":not(:first-child)": {
      marginBlockStart: space.xs,
    },
  },
  groupHeading: {
    position: "sticky",
    insetBlockStart: `calc(-1 * ${space.xs})`,
    zIndex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: sizes.controlSm,
    paddingInline: space.sm,
    backgroundColor: colors.background,
  },
  groupLabel: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.medium,
    color: colors.mutedForeground,
  },
  item: {
    display: "flex",
    alignItems: "center",
    minHeight: sizes.control,
    paddingBlock: space.xs,
    paddingInline: space.sm,
    boxSizing: "border-box",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: {
      default: "transparent",
      ":is([data-highlighted])": colors.border,
    },
    borderRadius: radii.md,
    backgroundColor: {
      default: "transparent",
      ":is([data-highlighted])": colors.muted,
    },
    color: colors.mutedForeground,
    fontSize: fontSizes.sm,
    textDecoration: "none",
    cursor: "pointer",
    outlineStyle: "none",
    userSelect: "none",
  },
  itemIcon: {
    flexShrink: 0,
    width: sizes.iconSm,
    height: sizes.iconSm,
  },
  itemText: {
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    minWidth: 0,
  },
  title: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    color: colors.foreground,
  },
  description: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    fontSize: fontSizes.xs,
  },
  meta: {
    display: "inline-flex",
    alignItems: "center",
    flexShrink: 0,
  },
  match: {
    backgroundColor: "transparent",
    color: "inherit",
    fontWeight: fontWeights.semibold,
  },
  message: {
    margin: 0,
    paddingBlock: space.lg,
    paddingInline: space.md,
    fontSize: fontSizes.sm,
    color: colors.mutedForeground,
    textAlign: "center",
  },
  footer: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    paddingBlock: space.sm,
    paddingInline: space.md,
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.border,
    fontSize: fontSizes.xs,
    color: colors.mutedForeground,
  },
  hint: {
    display: "inline-flex",
    alignItems: "center",
  },
});

interface ComboboxContextValue {
  query: string;
  inline: boolean;
  filtered: boolean;
  field: RefObject<HTMLDivElement | null>;
}

const ComboboxContext = createContext<ComboboxContextValue>({
  query: "",
  inline: false,
  filtered: false,
  field: { current: null },
});

/** For `SearchDialog`: its list shows in place, and a pick closes it. */
export const ComboboxDialogContext = createContext<{
  close: () => void;
} | null>(null);

export interface ComboboxProps {
  /** The query. Pass it with `onValueChange` to control it. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /**
   * What the list holds, to filter as the query changes. Leave it out when
   * the results come from elsewhere, already matched to the query.
   */
  items?: readonly string[];
  /** Opens the popup at first. */
  defaultOpen?: boolean;
  /** The list under the input, in place of a popup: in a dialog, say. */
  inline?: boolean;
  /** `Combobox.Input`, `Combobox.List`, and `Combobox.Footer`. */
  children: ReactNode;
}

/** A search box with suggestions: type, move with the arrows, Enter to go. */
const Root: FC<ComboboxProps> = ({
  value,
  defaultValue = "",
  onValueChange,
  items,
  defaultOpen,
  inline: inlineProp,
  children,
}) => {
  const [own, setOwn] = useState(defaultValue);
  const query = value ?? own;
  const field = useRef<HTMLDivElement>(null);
  const inline =
    useContext(ComboboxDialogContext) !== null || inlineProp === true;

  return (
    <ComboboxContext.Provider
      value={{ query, inline, filtered: items !== undefined, field }}
    >
      <Autocomplete.Root
        value={query}
        onValueChange={(next) => {
          setOwn(next);
          onValueChange?.(next);
        }}
        items={items}
        filter={items ? undefined : null}
        inline={inline}
        open={inline ? true : undefined}
        defaultOpen={defaultOpen}
        autoHighlight
        openOnInputClick={!inline}
      >
        {children}
      </Autocomplete.Root>
    </ComboboxContext.Provider>
  );
};

export interface ComboboxInputProps {
  /** What a screen reader calls it, when no label is beside it. */
  label: string;
  placeholder?: string;
  /** Shows the key that closes the dialog it's in. */
  closeHint?: boolean;
}

/** The search box: an icon, the input, and a button that clears it. */
const Input: FC<ComboboxInputProps> = ({ label, placeholder, closeHint }) => {
  const { query, inline, field } = useContext(ComboboxContext);

  return (
    <div
      ref={field}
      {...stylex.props(
        styles.field,
        gaps.sm,
        inline ? styles.fieldInline : styles.fieldBox,
      )}
    >
      <HiMagnifyingGlass
        aria-hidden="true"
        {...stylex.props(styles.searchIcon)}
      />
      <Autocomplete.Input
        aria-label={label}
        placeholder={placeholder}
        autoCorrect="off"
        spellCheck={false}
        {...stylex.props(styles.input, inline ? styles.inputLarge : null)}
      />
      {query !== "" ? (
        <Autocomplete.Clear
          aria-label="Clear"
          {...stylex.props(
            control.reset,
            transition.colors,
            focusRing.offset,
            styles.clear,
          )}
        >
          <HiXMark aria-hidden="true" {...stylex.props(styles.clearIcon)} />
        </Autocomplete.Clear>
      ) : null}
      {closeHint ? <Kbd>Esc</Kbd> : null}
    </div>
  );
};

export interface ComboboxListProps {
  /**
   * `Combobox.Group`s or `Combobox.Item`s. With the root's `items`, a
   * function from each one that matches to its `Combobox.Item`.
   */
  children: ReactNode | ((item: string) => ReactNode);
  /** Shown when nothing matches. */
  empty?: ReactNode;
  /** Shown in place of the list, and read out: "Searching…". */
  status?: ReactNode;
}

/** The suggestions: under the input in a dialog, or in a popup below it. */
const List: FC<ComboboxListProps> = ({ children, empty, status }) => {
  const { inline, filtered, field } = useContext(ComboboxContext);
  const nothing =
    !filtered &&
    typeof children !== "function" &&
    Children.toArray(children).length === 0;
  const message = <p {...stylex.props(styles.message)}>{empty}</p>;
  const content = (
    <>
      <Autocomplete.Status
        {...stylex.props(status ? styles.message : a11y.visuallyHidden)}
      >
        {status}
      </Autocomplete.Status>
      {status ? null : (
        <>
          {empty === undefined ? null : filtered ? (
            <Autocomplete.Empty>{message}</Autocomplete.Empty>
          ) : nothing ? (
            message
          ) : null}
          <Autocomplete.List
            {...stylex.props(styles.list, inline ? styles.listInline : null)}
          >
            {children}
          </Autocomplete.List>
        </>
      )}
    </>
  );

  if (inline) return content;

  return (
    <Autocomplete.Portal>
      <Autocomplete.Positioner
        anchor={field}
        sideOffset={4}
        {...stylex.props(styles.positioner)}
      >
        <Autocomplete.Popup {...stylex.props(styles.popup)}>
          {content}
        </Autocomplete.Popup>
      </Autocomplete.Positioner>
    </Autocomplete.Portal>
  );
};

export interface ComboboxGroupProps {
  label: string;
  children: ReactNode;
}

/** Suggestions under a label that stays in view as they scroll. */
const Group: FC<ComboboxGroupProps> = ({ label, children }) => (
  <Autocomplete.Group {...stylex.props(styles.group)}>
    <div {...stylex.props(styles.groupHeading)}>
      <Autocomplete.GroupLabel {...stylex.props(styles.groupLabel)}>
        {label}
      </Autocomplete.GroupLabel>
    </div>
    {children}
  </Autocomplete.Group>
);

/** The query's words in `text`, each in a `<mark>`. */
const Highlight: FC<{ text: string }> = ({ text }) => {
  const { query } = useContext(ComboboxContext);
  const words = query
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

  if (words.length === 0) return text;

  return text
    .split(new RegExp(`(${words.join("|")})`, "gi"))
    .map((part, index) =>
      index % 2 === 1 ? (
        <mark key={index} {...stylex.props(styles.match)}>
          {part}
        </mark>
      ) : (
        part
      ),
    );
};

export interface ComboboxItemProps {
  /** Where it goes: a link, so ⌘-click opens it in a new tab. */
  href?: string;
  /** What it does, in place of `href`. */
  onSelect?: () => void;
  /** Its value, for filtering by `items`: the title by default. */
  value?: string;
  title: string;
  /** A line under the title. */
  description?: ReactNode;
  icon?: IconType;
  /** At the end: a badge, say. */
  meta?: ReactNode;
}

/** One suggestion, with the query's words marked in its title. */
const Item: FC<ComboboxItemProps> = ({
  href,
  onSelect,
  value,
  title,
  description,
  icon: Icon,
  meta,
}) => {
  const dialog = useContext(ComboboxDialogContext);

  return (
    <Autocomplete.Item
      value={value ?? title}
      onClick={() => {
        onSelect?.();
        dialog?.close();
      }}
      render={href !== undefined ? <a href={href} /> : undefined}
      {...stylex.props(transition.colors, styles.item, gaps.sm)}
    >
      {Icon ? (
        <Icon aria-hidden="true" {...stylex.props(styles.itemIcon)} />
      ) : null}
      <span {...stylex.props(styles.itemText)}>
        <span {...stylex.props(styles.title)}>
          <Highlight text={title} />
        </span>
        {description !== undefined ? (
          <span {...stylex.props(styles.description)}>{description}</span>
        ) : null}
      </span>
      {meta !== undefined ? (
        <span {...stylex.props(styles.meta)}>{meta}</span>
      ) : null}
    </Autocomplete.Item>
  );
};

export interface ComboboxFooterProps {
  /** `[key, what it does]` pairs: `[["↵", "to open"]]`. */
  hints?: readonly (readonly [ReactNode, string])[];
}

const defaultHints = [
  ["↑ ↓", "to move"],
  ["↵", "to open"],
] as const;

/** The keys the list answers to, under it. */
const Footer: FC<ComboboxFooterProps> = ({ hints = defaultHints }) => (
  <div aria-hidden="true" {...stylex.props(styles.footer, gaps.md)}>
    {hints.map(([key, what], index) => (
      <span key={index} {...stylex.props(styles.hint, gaps.xs)}>
        <Kbd>{key}</Kbd>
        {what}
      </span>
    ))}
  </div>
);

const Combobox = Object.assign(Root, {
  Input,
  List,
  Group,
  Item,
  Footer,
});

export default Combobox;
