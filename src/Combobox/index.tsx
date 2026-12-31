"use client";

import { Autocomplete } from "@base-ui/react/autocomplete";
import * as stylex from "@stylexjs/stylex";
import {
  createContext,
  type Dispatch,
  type FC,
  type ReactNode,
  type RefObject,
  type SetStateAction,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { IconType } from "react-icons";
import { HiMagnifyingGlass, HiXMark } from "react-icons/hi2";

import Button from "../Button";
import Kbd from "../Kbd";
import { Anchor } from "../Link";
import { gaps } from "../theme/layout";
import { a11y, control, focusRing, surface, transition } from "../theme/styles";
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
    backgroundColor: colors.background,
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

  list: {
    isolation: "isolate",
    overflowY: "auto",
    overscrollBehavior: "contain",
    padding: space.xs,
    scrollPaddingBlock: space.xs,
    ":empty": {
      display: "none",
    },
  },
  listHidden: {
    display: "none",
  },
  listInline: {
    maxHeight: "min(60vh, 28rem)",
  },
  positioner: {
    zIndex: layers.popover,
    outlineStyle: "none",
  },
  // A card's frame, on the page's background as a modal is.
  popup: {
    boxSizing: "border-box",
    width: "var(--anchor-width)",
    maxHeight: "min(var(--available-height), 24rem)",
    overflowY: "auto",
    backgroundColor: colors.background,
    outlineStyle: "none",
  },
  group: {
    ":not(:first-child)": {
      marginBlockStart: space.xs,
    },
  },
  groupHeading: {
    position: "sticky",
    insetBlockStart: space["-xs"],
    zIndex: layers.sticky,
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
      ":is([data-highlighted])": colors.accent,
    },
    color: colors.mutedForeground,
    fontSize: fontSizes.sm,
    textDecoration: "none",
    cursor: "pointer",
    outlineStyle: "none",
    userSelect: "none",
  },
  // Small and quiet, beside a group's label.
  groupAction: {
    paddingBlock: space.xxs,
    paddingInline: space.xs,
    borderRadius: radii.sm,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.medium,
    color: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
    },
    backgroundColor: {
      default: "transparent",
      ":hover": colors.accent,
    },
    cursor: "pointer",
  },
  // A suggestion that can be taken away: its button sits over the row's end.
  removable: {
    position: "relative",
  },
  itemRemovable: {
    paddingInlineEnd: space["2xl"],
  },
  remove: {
    position: "absolute",
    insetBlockStart: "50%",
    insetInlineEnd: space.xxs,
    transform: "translateY(-50%)",
    opacity: {
      default: 0,
      ":focus-within": 1,
      [stylex.when.ancestor(":hover")]: 1,
      [stylex.when.siblingBefore(":is([data-highlighted])")]: 1,
      "@media (pointer: coarse)": 1,
    },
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
  // A phone has no Escape key to show.
  closeHint: {
    display: { default: "none", [media.sm]: "inline-flex" },
  },
});

interface ComboboxContextValue {
  query: string;
  inline: boolean;
  filtered: boolean;
  field: RefObject<HTMLDivElement | null>;
  list: RefObject<HTMLDivElement | null>;
  /** The item the input points to was taken away. */
  gone: boolean;
  /** The highlighted item's value. */
  highlighted: RefObject<string | undefined>;
  /** What takes each removable item away, by its value. */
  removers: RefObject<Map<string, () => void>>;
  /** Drops the highlight of an item just taken away, keeping focus in the input. */
  rehighlight: () => void;
}

const ComboboxContext = createContext<ComboboxContextValue>({
  query: "",
  inline: false,
  filtered: false,
  field: { current: null },
  list: { current: null },
  gone: false,
  highlighted: { current: undefined },
  removers: { current: new Map() },
  rehighlight: () => {},
});

/** Keeps the list's count of the items in it. */
const CountContext = createContext<Dispatch<SetStateAction<number | undefined>>>(() => {});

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
  const list = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  const highlighted = useRef<string | undefined>(undefined);
  const removers = useRef(new Map<string, () => void>());
  // Base UI keeps the highlight of an item that's gone. The input stops pointing
  // to it at once; leaving the input and coming back then clears it.
  const rehighlight = () => {
    highlighted.current = undefined;
    setGone(true);
    requestAnimationFrame(() => {
      const input = field.current?.querySelector("input");
      if (input && document.activeElement === input) {
        input.blur();
        input.focus();
      }
      requestAnimationFrame(() => {
        setGone(!list.current?.querySelector("[data-highlighted]"));
      });
    });
  };
  const inline = useContext(ComboboxDialogContext) !== null || inlineProp === true;

  return (
    <ComboboxContext.Provider
      value={{
        query,
        inline,
        filtered: items !== undefined,
        field,
        list,
        gone,
        highlighted,
        removers,
        rehighlight,
      }}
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
        onItemHighlighted={(item) => {
          highlighted.current = item;
          if (item !== undefined) {
            setGone(false);
          }
        }}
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
  const { query, inline, field, gone, highlighted, removers, rehighlight } =
    useContext(ComboboxContext);

  return (
    <div
      ref={field}
      {...stylex.props(styles.field, gaps.sm, inline ? styles.fieldInline : styles.fieldBox)}
    >
      <HiMagnifyingGlass aria-hidden="true" {...stylex.props(styles.searchIcon)} />
      <Autocomplete.Input
        aria-label={label}
        placeholder={placeholder}
        autoCorrect="off"
        spellCheck={false}
        onKeyDown={(event) => {
          if (event.key !== "Delete" && !(event.shiftKey && event.key === "Backspace")) {
            return;
          }
          // In the middle of the query, Delete is for its text.
          const { selectionStart, value: text } = event.currentTarget;
          if (event.key === "Delete" && selectionStart !== text.length) {
            return;
          }
          const value = highlighted.current;
          const remove = value === undefined ? undefined : removers.current.get(value);
          if (remove) {
            event.preventDefault();
            remove();
            rehighlight();
          }
        }}
        {...(gone ? { "aria-activedescendant": undefined } : null)}
        {...stylex.props(styles.input, inline ? styles.inputLarge : null)}
      />
      {query === "" ? null : (
        <Autocomplete.Clear
          render={({ children: _children, ...props }) => (
            <Button {...props} variant="ghost" size="sm" icon={<HiXMark />} aria-label="Clear" />
          )}
        />
      )}
      {closeHint ? (
        <span {...stylex.props(styles.closeHint)}>
          <Kbd name="escape" />
        </span>
      ) : null}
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
  const { query, inline, filtered, field, list } = useContext(ComboboxContext);
  // Each item counts itself; unknown until the first render is up.
  const [count, setCount] = useState<number>();
  useLayoutEffect(() => setCount((current) => current ?? 0), []);
  // With `items`, Base UI's own `Empty` says so instead.
  const nothing = !filtered && empty !== undefined && status === undefined && count === 0;
  let announcement: ReactNode = status;
  if (nothing) {
    announcement = empty;
  } else if (status === undefined && query.trim() !== "" && count !== undefined) {
    if (count > 0) {
      announcement = count === 1 ? "1 result" : `${count} results`;
    } else if (empty === undefined) {
      announcement = "No results";
    }
  }
  const content = (
    <CountContext.Provider value={setCount}>
      <Autocomplete.Status
        {...stylex.props(status || nothing ? styles.message : a11y.visuallyHidden)}
      >
        {announcement}
      </Autocomplete.Status>
      {status ? null : (
        <>
          {filtered && empty !== undefined ? (
            <Autocomplete.Empty>
              <p {...stylex.props(styles.message)}>{empty}</p>
            </Autocomplete.Empty>
          ) : null}
          <Autocomplete.List
            ref={list}
            {...stylex.props(
              styles.list,
              inline ? styles.listInline : null,
              nothing ? styles.listHidden : null,
            )}
          >
            {children}
          </Autocomplete.List>
        </>
      )}
    </CountContext.Provider>
  );

  if (inline) {
    return content;
  }

  return (
    <Autocomplete.Portal>
      <Autocomplete.Positioner anchor={field} sideOffset={4} {...stylex.props(styles.positioner)}>
        <Autocomplete.Popup {...stylex.props(surface.card, styles.popup)}>
          {content}
        </Autocomplete.Popup>
      </Autocomplete.Positioner>
    </Autocomplete.Portal>
  );
};

export interface ComboboxGroupProps {
  label: string;
  /** Opposite the label: a `Combobox.GroupAction` that clears the group, say. */
  action?: ReactNode;
  children: ReactNode;
}

/** Suggestions under a label that stays in view as they scroll. */
const Group: FC<ComboboxGroupProps> = ({ label, action, children }) => (
  <Autocomplete.Group {...stylex.props(styles.group)}>
    <div role="none" {...stylex.props(styles.groupHeading)}>
      <Autocomplete.GroupLabel {...stylex.props(styles.groupLabel)}>
        {label}
      </Autocomplete.GroupLabel>
      {action}
    </div>
    {children}
  </Autocomplete.Group>
);

export interface ComboboxGroupActionProps {
  onClick: () => void;
  /** Its accessible name, when the text alone doesn't say what it acts on. */
  label?: string;
  children: ReactNode;
}

/** A button beside a group's label: "Clear", say. */
const GroupAction: FC<ComboboxGroupActionProps> = ({ onClick, label, children }) => {
  const { rehighlight } = useContext(ComboboxContext);

  return (
    <button
      type="button"
      aria-label={label}
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => {
        onClick();
        rehighlight();
      }}
      {...stylex.props(control.reset, transition.colors, focusRing.offset, styles.groupAction)}
    >
      {children}
    </button>
  );
};

/** The query's words in `text`, each in a `<mark>`. */
const Highlight: FC<{ text: string }> = ({ text }) => {
  const { query } = useContext(ComboboxContext);
  const words = query
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

  if (words.length === 0) {
    return text;
  }

  return text.split(new RegExp(`(${words.join("|")})`, "gi")).map((part, index) =>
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
  /**
   * Takes it out of the list: a recent page, say. An × on the row's hover
   * takes it, and Delete or Shift+Backspace from the keyboard.
   */
  onRemove?: () => void;
  /** The ×'s name and tooltip: "Remove" and the title by default. */
  removeLabel?: string;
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
  onRemove,
  removeLabel,
}) => {
  const dialog = useContext(ComboboxDialogContext);
  const { removers, rehighlight } = useContext(ComboboxContext);
  const setCount = useContext(CountContext);
  const key = value ?? title;

  useLayoutEffect(() => {
    setCount((count) => (count ?? 0) + 1);
    return () => setCount((count) => (count ?? 1) - 1);
  }, [setCount]);

  useEffect(() => {
    if (!onRemove) {
      return;
    }
    const map = removers.current;
    map.set(key, onRemove);
    return () => {
      map.delete(key);
    };
  }, [removers, key, onRemove]);

  const item = (
    <Autocomplete.Item
      value={key}
      onClick={() => {
        onSelect?.();
        dialog?.close();
      }}
      render={href === undefined ? undefined : <Anchor href={href} />}
      aria-keyshortcuts={onRemove ? "Delete Shift+Backspace" : undefined}
      {...stylex.props(
        transition.colors,
        styles.item,
        gaps.sm,
        onRemove ? styles.itemRemovable : null,
        // The × shows by whether the row before it is highlighted.
        onRemove ? stylex.defaultMarker() : null,
      )}
    >
      {Icon ? <Icon aria-hidden="true" {...stylex.props(styles.itemIcon)} /> : null}
      <span {...stylex.props(styles.itemText)}>
        <span {...stylex.props(styles.title)}>
          <Highlight text={title} />
        </span>
        {description === undefined ? null : (
          <span {...stylex.props(styles.description)}>{description}</span>
        )}
      </span>
      {meta === undefined ? null : <span {...stylex.props(styles.meta)}>{meta}</span>}
    </Autocomplete.Item>
  );

  if (!onRemove) {
    return item;
  }

  // Out of the tab order, as the row's keyboard shortcut does the same.
  return (
    <div role="none" {...stylex.props(styles.removable, stylex.defaultMarker())}>
      {item}
      <span {...stylex.props(transition.colors, styles.remove)}>
        <Button
          variant="ghost"
          size="sm"
          icon={<HiXMark />}
          aria-label={removeLabel ?? `Remove ${title}`}
          title={removeLabel ?? `Remove ${title}`}
          tabIndex={-1}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => {
            onRemove();
            rehighlight();
          }}
        />
      </span>
    </div>
  );
};

export interface ComboboxFooterProps {
  /** `[keys, what they do]` pairs: `[[<Kbd name="enter" />, "to open"]]`. */
  hints?: readonly (readonly [ReactNode, string])[];
}

const defaultHints = [
  [
    <Kbd.Group key="move">
      <Kbd name="up" />
      <Kbd name="down" />
    </Kbd.Group>,
    "to move",
  ],
  [<Kbd key="open" name="enter" />, "to open"],
] as const;

/** The keys the list answers to, under it. */
const Footer: FC<ComboboxFooterProps> = ({ hints = defaultHints }) => (
  <div aria-hidden="true" {...stylex.props(styles.footer, gaps.md)}>
    {hints.map(([key, what], index) => (
      <span key={index} {...stylex.props(styles.hint, gaps.xs)}>
        {key}
        {what}
      </span>
    ))}
  </div>
);

const Combobox = Object.assign(Root, {
  GroupAction,
  Input,
  List,
  Group,
  Item,
  Footer,
});

export default Combobox;
