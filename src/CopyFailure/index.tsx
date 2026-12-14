"use client";

import { Popover } from "@base-ui/react/popover";
import * as stylex from "@stylexjs/stylex";
import { useRef, type FC, type PropsWithChildren } from "react";
import { HiOutlineExclamationTriangle } from "react-icons/hi2";

import Group from "../Group";
import {
  colors,
  fontSizes,
  fontWeights,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  anchor: {
    display: "inline-flex",
    maxWidth: "100%",
  },
  positioner: {
    pointerEvents: "none",
  },
  message: {
    display: "flex",
    alignItems: "center",
    minHeight: sizes.controlSm,
    paddingInline: space.xs,
    borderRadius: radii.sm,
    backgroundColor: colors.background,
    color: colors.foreground,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.medium,
  },
  icon: {
    flexShrink: 0,
    width: sizes.iconXs,
    height: sizes.iconXs,
    color: colors.danger,
  },
});

/** What a failed copy shows: a warning, in the button's place. */
const CopyFailureMessage: FC = () => (
  <div {...stylex.props(styles.message)}>
    <Group gap="xs">
      <HiOutlineExclamationTriangle
        aria-hidden="true"
        {...stylex.props(styles.icon)}
      />
      Couldn't copy
    </Group>
  </div>
);

export interface CopyFailureProps {
  open: boolean;

  /** Called when the reader dismisses it, with Escape or a click elsewhere. */
  onClose: () => void;
}

/** Says a copy failed, floating over what it wraps, without moving it or focus. */
const CopyFailure: FC<PropsWithChildren<CopyFailureProps>> = ({
  open,
  onClose,
  children,
}) => {
  const anchor = useRef<HTMLSpanElement>(null);

  return (
    <Popover.Root
      open={open}
      onOpenChange={(next) => (next ? undefined : onClose())}
    >
      <span ref={anchor} {...stylex.props(styles.anchor)}>
        {children}
      </span>
      <Popover.Portal>
        <Popover.Positioner
          anchor={anchor}
          side="bottom"
          {...stylex.props(styles.positioner)}
          sideOffset={({ anchor, positioner }) =>
            -(anchor.height + positioner.height) / 2
          }
        >
          <Popover.Popup
            aria-label="Couldn't copy"
            initialFocus={false}
            finalFocus={false}
          >
            <CopyFailureMessage />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
};

export default CopyFailure;
