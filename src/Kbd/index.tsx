import * as stylex from "@stylexjs/stylex";
import { Children, Fragment, type FC, type HTMLAttributes, type ReactNode } from "react";

import { a11y } from "../theme/styles";
import { colors, fontWeights, radii } from "../theme/tokens.stylex";

/*
  Sized in `em`, so a key follows the text it sits in: a sentence, a
  button's label, a page of `Prose`.
*/
const styles = stylex.create({
  key: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: "1.6em",
    paddingBlock: "0.0625em",
    paddingInline: "0.375em",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.sm,
    backgroundColor: colors.muted,
    color: colors.foreground,
    // The page's font, not the browser's monospace for `<kbd>`.
    fontFamily: "inherit",
    fontSize: "0.8125em",
    fontWeight: fontWeights.medium,
    lineHeight: 1.4,
    whiteSpace: "nowrap",
    verticalAlign: "0.0625em",
  },
  group: {
    display: "inline-flex",
    fontFamily: "inherit",
    alignItems: "center",
    gap: "0.25em",
    whiteSpace: "nowrap",
  },
  separator: {
    color: colors.mutedForeground,
    fontSize: "0.8125em",
  },
});

/** Keys drawn as a symbol, with the name screen readers hear. */
const named = {
  command: ["⌘", "Command"],
  shift: ["⇧", "Shift"],
  option: ["⌥", "Option"],
  control: ["⌃", "Control"],
  enter: ["↵", "Enter"],
  tab: ["⇥", "Tab"],
  backspace: ["⌫", "Backspace"],
  escape: ["Esc", "Escape"],
  up: ["↑", "Up arrow"],
  down: ["↓", "Down arrow"],
  left: ["←", "Left arrow"],
  right: ["→", "Right arrow"],
} as const;

export type KbdName = keyof typeof named;

/** A `<kbd>`'s own attributes, such as `id` and `aria-label`. */
type KbdAttributes = Omit<HTMLAttributes<HTMLElement>, "children" | "className" | "style">;

export type KbdProps = KbdAttributes &
  (
    | {
        /** A key drawn as its symbol, such as `command` for ⌘. */
        name: KbdName;
        children?: never;
      }
    | {
        name?: never;
        /** The key's label, such as `K` or `Ctrl`. */
        children: ReactNode;
      }
  );

/** A key on the keyboard. */
const Root: FC<KbdProps> = ({ name, children, ...rest }) => {
  if (name === undefined) {
    return (
      <kbd {...rest} {...stylex.props(styles.key)}>
        {children}
      </kbd>
    );
  }
  const [symbol, label] = named[name];
  return (
    <kbd title={label} {...rest} {...stylex.props(styles.key)}>
      <span aria-hidden="true">{symbol}</span>
      <span {...stylex.props(a11y.visuallyHidden)}>{label}</span>
    </kbd>
  );
};

export interface KbdGroupProps {
  /** Shown between keys, such as `+`. None by default. */
  separator?: ReactNode;
  /** The keys, each a `Kbd`. */
  children: ReactNode;
}

/** Keys pressed together: a `<kbd>` of `<kbd>`s, as HTML has a combination. */
const Group: FC<KbdGroupProps> = ({ separator, children }) => {
  const keys = Children.toArray(children);
  return (
    <kbd {...stylex.props(styles.group)}>
      {keys.map((key, index) => (
        <Fragment key={index}>
          {index > 0 && separator !== undefined ? (
            <span {...stylex.props(styles.separator)}>{separator}</span>
          ) : null}
          {key}
        </Fragment>
      ))}
    </kbd>
  );
};

const Kbd = Object.assign(Root, { Group });

export default Kbd;
