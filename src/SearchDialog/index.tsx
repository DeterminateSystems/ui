"use client";

import { Dialog } from "@base-ui/react/dialog";
import * as stylex from "@stylexjs/stylex";
import { type FC, type ReactElement, type ReactNode, useEffect, useRef, useState } from "react";

import Button from "../Button";
import { ComboboxDialogContext } from "../Combobox";
import Modal from "../Modal";
import { a11y } from "../theme/styles";
import { space } from "../theme/tokens.stylex";

const styles = stylex.create({
  close: {
    position: "absolute",
    insetBlockStart: space.xxs,
    insetInlineEnd: space.sm,
    clipPath: { default: "inset(50%)", ":focus-within": "none" },
    pointerEvents: { default: "none", ":focus-within": "auto" },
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

/** A site's search: a `Modal` near the top of the screen, with a `Combobox` in it. */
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
  const latest = useRef({ open, setOpen });
  useEffect(() => {
    latest.current = { open, setOpen };
  });

  useEffect(() => {
    if (!shortcut) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      const typing =
        event.target instanceof Element &&
        event.target.closest("input, textarea, select, [contenteditable]") !== null;

      const modified = event.metaKey || event.ctrlKey;
      // With Shift or Alt too, it's the browser's: Ctrl+Shift+K, say.
      if (modified && !event.shiftKey && !event.altKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        // Held down, it opens or closes once.
        if (!event.repeat) {
          latest.current.setOpen(!latest.current.open);
        }
      } else if (event.key === "/" && !modified && !typing && !event.defaultPrevented) {
        event.preventDefault();
        latest.current.setOpen(true);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [shortcut]);

  return (
    <Modal open={open} onOpenChange={setOpen}>
      {trigger ? <Modal.Trigger render={trigger} /> : null}
      <Modal.Content size="lg" placement="top" padding="none" closeButton={false} initialFocus>
        <Dialog.Title {...stylex.props(a11y.visuallyHidden)}>{label}</Dialog.Title>
        <ComboboxDialogContext.Provider value={{ close: () => setOpen(false) }}>
          {children}
        </ComboboxDialogContext.Provider>
        {/* For a screen reader on a touch screen, which has no Escape; it shows when focused. */}
        <div {...stylex.props(styles.close)}>
          <Modal.Close render={<Button size="sm">Close</Button>} />
        </div>
      </Modal.Content>
    </Modal>
  );
};

export default SearchDialog;
