"use client";

import { Select as BaseSelect } from "@base-ui/react/select";
import * as stylex from "@stylexjs/stylex";
import { Children, isValidElement, useId, type FC, type ReactElement, type ReactNode } from "react";
import type { IconType } from "react-icons";
import { HiCheck, HiChevronUpDown } from "react-icons/hi2";

import { errorStyle, hasError, helpStyle, labelStyle } from "../LabeledInput";
import { gaps } from "../theme/layout";
import { a11y, control, focusRing, transition } from "../theme/styles";
import {
  colors,
  fontSizes,
  fontWeights,
  layers,
  lineHeights,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  root: {
    display: "flex",
    flexDirection: "column",
  },
  // As wide as what it's in, as a text input is.
  full: {
    width: "100%",
  },
  auto: {
    width: "fit-content",
    maxWidth: "100%",
  },

  trigger: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    boxSizing: "border-box",
    width: "100%",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: {
      default: colors.border,
      ":hover": colors.borderHover,
      ":focus-visible": colors.ring,
    },
    backgroundColor: colors.card,
    color: colors.foreground,
    textAlign: "start",
    cursor: "pointer",
  },
  md: {
    minHeight: sizes.input,
    paddingInlineStart: space.sm,
    paddingInlineEnd: space.xs,
    borderRadius: radii.md,
    // A phone zooms into anything smaller than 16px.
    fontSize: fontSizes.base,
  },
  sm: {
    minHeight: sizes.controlSm,
    paddingInlineStart: space.sm,
    paddingInlineEnd: space.xs,
    borderRadius: radii.sm,
    fontSize: fontSizes.sm,
  },
  invalid: {
    borderColor: {
      default: colors.danger,
      ":hover": colors.danger,
      ":focus-visible": colors.danger,
    },
  },
  disabled: {
    cursor: "not-allowed",
    opacity: 0.6,
  },
  value: {
    display: "flex",
    alignItems: "center",
    minWidth: 0,
  },
  valueText: {
    minWidth: 0,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  placeholder: {
    color: colors.mutedForeground,
  },
  chevron: {
    display: "inline-flex",
    flexShrink: 0,
    color: colors.mutedForeground,
  },
  icon: {
    flexShrink: 0,
    width: sizes.iconSm,
    height: sizes.iconSm,
  },

  positioner: {
    zIndex: layers.popover,
    outlineStyle: "none",
  },
  popup: {
    boxSizing: "border-box",
    minWidth: "var(--anchor-width)",
    maxWidth: "var(--available-width)",
    maxHeight: "var(--available-height)",
    overflowY: "auto",
    padding: space.xxs,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.lg,
    backgroundColor: colors.background,
    color: colors.foreground,
    fontSize: fontSizes.sm,
    outlineStyle: "none",
  },
  item: {
    display: "flex",
    alignItems: "center",
    boxSizing: "border-box",
    minHeight: sizes.controlSm,
    paddingBlock: space.xs,
    paddingInline: space.sm,
    borderWidth: 1,
    borderStyle: "solid",
    borderRadius: radii.md,
    cursor: {
      default: "pointer",
      ":is([data-disabled])": "not-allowed",
    },
    userSelect: "none",
    outlineStyle: "none",
    opacity: {
      default: 1,
      ":is([data-disabled])": 0.5,
    },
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
      ":is([data-highlighted])": colors.muted,
    },
  },
  itemBody: {
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    minWidth: 0,
  },
  description: {
    fontSize: fontSizes.xs,
    lineHeight: lineHeights.normal,
    color: colors.mutedForeground,
  },
  check: {
    display: "inline-flex",
    flexShrink: 0,
    marginInlineStart: "auto",
    color: colors.foreground,
  },
  groupLabel: {
    paddingBlock: space.xs,
    paddingInline: space.sm,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.medium,
    color: colors.mutedForeground,
  },
  separator: {
    height: 1,
    marginBlock: space.xxs,
    marginInline: space["-xxs"],
    borderWidth: 0,
    backgroundColor: colors.border,
  },
});

export interface SelectItemProps {
  value: string;
  /** Before the label, here and in the trigger once chosen. */
  icon?: IconType;
  /** A quieter line under the label, in the list only. */
  description?: ReactNode;
  disabled?: boolean;
  /** The label. */
  children: ReactNode;
}

/** One choice. */
const Item: FC<SelectItemProps> = ({ value, icon: Icon, description, disabled, children }) => (
  <BaseSelect.Item value={value} disabled={disabled} {...stylex.props(gaps.sm, styles.item)}>
    {Icon ? <Icon aria-hidden="true" {...stylex.props(styles.icon)} /> : null}
    <span {...stylex.props(styles.itemBody)}>
      <BaseSelect.ItemText>{children}</BaseSelect.ItemText>
      {description === undefined ? null : (
        <span {...stylex.props(styles.description)}>{description}</span>
      )}
    </span>
    <BaseSelect.ItemIndicator {...stylex.props(styles.check)}>
      <HiCheck aria-hidden="true" {...stylex.props(styles.icon)} />
    </BaseSelect.ItemIndicator>
  </BaseSelect.Item>
);

export interface SelectGroupProps {
  /** A heading over the group. */
  label: ReactNode;
  /** `Select.Item`s. */
  children: ReactNode;
}

/** Choices under a heading. */
const Group: FC<SelectGroupProps> = ({ label, children }) => (
  <BaseSelect.Group>
    <BaseSelect.GroupLabel {...stylex.props(styles.groupLabel)}>{label}</BaseSelect.GroupLabel>
    {children}
  </BaseSelect.Group>
);

/** A rule between choices. */
const Separator: FC = () => <BaseSelect.Separator {...stylex.props(styles.separator)} />;

interface Shown {
  label: ReactNode;
  icon?: IconType;
}

function isItem(node: ReactNode): node is ReactElement<SelectItemProps> {
  return isValidElement(node) && node.type === Item;
}

/** Each item's label and icon, by value, for the trigger to show. */
function itemsOf(children: ReactNode, into = new Map<string, Shown>()): Map<string, Shown> {
  for (const child of Children.toArray(children)) {
    if (isItem(child)) {
      into.set(child.props.value, { label: child.props.children, icon: child.props.icon });
    } else if (isValidElement<{ children?: ReactNode }>(child)) {
      itemsOf(child.props.children, into);
    }
  }
  return into;
}

export interface SelectProps {
  /** Names the field. Shown above it, unless `hideLabel`. */
  label: ReactNode;
  /** Keep the label for screen readers only: beside a heading that says enough, say. */
  hideLabel?: boolean;
  /** Its name in a form's data. */
  name?: string;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  /** Shown until something is chosen. */
  placeholder?: ReactNode;
  /** A line under the field. */
  help?: ReactNode;
  /** Shown in place of `help`, and marks the field invalid. */
  error?: ReactNode;
  /** `md` (the default), as tall as a text input, or `sm`, for a toolbar. */
  size?: "sm" | "md";
  /** `full` (the default), as wide as what it's in, or `auto`, as wide as its choice. */
  width?: "full" | "auto";
  required?: boolean;
  disabled?: boolean;
  /**
   * `Select.Item`s, in `Select.Group`s if they're many, with `Select.Separator`s between. Write the
   * items here, not in a component of your own: the trigger reads its label and icon from them.
   */
  children: ReactNode;
}

/** A choice of one from a list, as a button that opens it. */
const Select = ({
  label,
  hideLabel = false,
  name,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Choose…",
  help,
  error,
  size = "md",
  width = "full",
  required,
  disabled,
  children,
}: SelectProps): ReactElement => {
  const id = useId();
  const labelId = `${id}-label`;
  const textId = `${id}-text`;
  const invalid = hasError(error);
  const text = invalid ? error : help;
  const items = itemsOf(children);

  return (
    <BaseSelect.Root
      name={name}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange ? (next) => onValueChange(next) : undefined}
      required={required}
      disabled={disabled}
    >
      <div {...stylex.props(styles.root, gaps.xs, width === "full" ? styles.full : styles.auto)}>
        <span id={labelId} {...stylex.props(labelStyle, hideLabel && a11y.visuallyHidden)}>
          {label}
        </span>
        {/* Named by id: Select.Label leaves the trigger unnamed in a production build. */}
        <BaseSelect.Trigger
          aria-labelledby={labelId}
          aria-describedby={text === undefined || text === null ? undefined : textId}
          aria-invalid={invalid || undefined}
          {...stylex.props(
            control.reset,
            transition.colors,
            focusRing.offset,
            gaps.xs,
            styles.trigger,
            styles[size],
            invalid && styles.invalid,
            disabled && styles.disabled,
          )}
        >
          <BaseSelect.Value {...stylex.props(gaps.xs, styles.value)}>
            {(chosen: string | null) => {
              const shown = chosen === null ? undefined : items.get(chosen);
              if (shown === undefined) {
                return (
                  <span {...stylex.props(styles.valueText, styles.placeholder)}>{placeholder}</span>
                );
              }
              const Icon = shown.icon;
              return (
                <>
                  {Icon ? <Icon aria-hidden="true" {...stylex.props(styles.icon)} /> : null}
                  <span {...stylex.props(styles.valueText)}>{shown.label}</span>
                </>
              );
            }}
          </BaseSelect.Value>
          <BaseSelect.Icon {...stylex.props(styles.chevron)}>
            <HiChevronUpDown aria-hidden="true" {...stylex.props(styles.icon)} />
          </BaseSelect.Icon>
        </BaseSelect.Trigger>
        {text === undefined || text === null ? null : (
          <p id={textId} {...stylex.props(invalid ? errorStyle : helpStyle)}>
            {text}
          </p>
        )}
      </div>
      <BaseSelect.Portal>
        <BaseSelect.Positioner
          sideOffset={4}
          align="start"
          alignItemWithTrigger={false}
          {...stylex.props(styles.positioner)}
        >
          <BaseSelect.Popup {...stylex.props(styles.popup)}>
            <BaseSelect.List aria-labelledby={labelId}>{children}</BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
};

Select.Item = Item;
Select.Group = Group;
Select.Separator = Separator;

export default Select;
