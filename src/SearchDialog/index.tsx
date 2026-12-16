"use client";

import { Dialog } from "@base-ui/react/dialog";
import * as stylex from "@stylexjs/stylex";
import {
  type FC,
  type ReactElement,
  type ReactNode,
  useEffect,
  useState,
} from "react";

import { ComboboxDialogContext } from "../Combobox";
import { a11y } from "../theme/styles";
import {
  colors,
  layers,
  media,
  motion,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  backdrop: {
    position: "fixed",
    inset: 0,
    zIndex: layers.modal,
    backgroundColor: colors.overlay,
    opacity: {
      default: 1,
      ":is([data-starting-style],[data-ending-style])": 0,
    },
    transitionProperty: "opacity",
    transitionDuration: motion.duration,
    transitionTimingFunction: motion.easing,
  },
  popup: {
    position: "fixed",
    zIndex: layers.modal,
    insetInline: space.md,
    insetBlockStart: {
      default: space.md,
      [media.sm]: "12vh",
    },
    display: "flex",
    flexDirection: "column",
    maxWidth: sizes.searchDialog,
    maxHeight: `calc(100dvh - 2 * ${space.md})`,
    marginInline: "auto",
    overflow: "hidden",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.xl,
    backgroundColor: colors.background,
    color: colors.foreground,
    outlineStyle: "none",
    opacity: {
      default: 1,
      ":is([data-starting-style],[data-ending-style])": 0,
    },
    transform: {
      default: "none",
      ":is([data-starting-style],[data-ending-style])": "scale(0.98)",
    },
    transitionProperty: "opacity, transform",
    transitionDuration: motion.duration,
    transitionTimingFunction: motion.easing,
  },
});

export interface SearchDialogProps {
  /** What it searches: "Search the docs". Read out as the dialog opens. */
  label: string;
  /** Opens it, as `SearchButton` does. */
  trigger?: ReactElement;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Opens it from anywhere with ⌘ K, Ctrl K, or `/`. On by default. */
  shortcut?: boolean;
  /** A `Combobox`, whose list shows in the dialog. */
  children: ReactNode;
}

/** A site's search, in a dialog near the top of the screen. */
const SearchDialog: FC<SearchDialogProps> = ({
  label,
  trigger,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  shortcut = true,
  children,
}) => {
  const [own, setOwn] = useState(defaultOpen);
  const open = openProp ?? own;
  const setOpen = (next: boolean) => {
    setOwn(next);
    onOpenChange?.(next);
  };

  useEffect(() => {
    if (!shortcut) return;

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.closest("input, textarea, select, [contenteditable]") != null;

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOwn((current) => {
          onOpenChange?.(!current);
          return !current;
        });
      } else if (event.key === "/" && !typing && !event.defaultPrevented) {
        event.preventDefault();
        setOwn(true);
        onOpenChange?.(true);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [shortcut, onOpenChange]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      {trigger ? <Dialog.Trigger render={trigger} /> : null}
      <Dialog.Portal>
        <Dialog.Backdrop {...stylex.props(styles.backdrop)} />
        <Dialog.Popup {...stylex.props(styles.popup)}>
          <Dialog.Title {...stylex.props(a11y.visuallyHidden)}>
            {label}
          </Dialog.Title>
          <ComboboxDialogContext.Provider
            value={{ close: () => setOpen(false) }}
          >
            {children}
          </ComboboxDialogContext.Provider>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default SearchDialog;
