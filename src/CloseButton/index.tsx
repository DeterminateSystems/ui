import type { ButtonHTMLAttributes, FC } from "react";
import { HiXMark } from "react-icons/hi2";

import Button from "../Button";

export interface CloseButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "className" | "style" | "children"
> {
  /** What it closes, for screen readers: "Dismiss announcement". Defaults to "Close". */
  "aria-label"?: string;
  /** `xs` (the default), its hover hugging the ×, or `sm`, beside larger things. */
  size?: "xs" | "sm";
}

/**
 * An × that closes or dismisses what it's in: a banner, a callout, a dialog.
 * Its other props, and a ref, go to the button, so it can be a Base UI
 * part's `render`, as a dialog's close is.
 */
const CloseButton: FC<CloseButtonProps> = ({
  "aria-label": label = "Close",
  size = "xs",
  ...rest
}) => <Button {...rest} variant="ghost" size={size} icon={<HiXMark />} aria-label={label} />;

export default CloseButton;
