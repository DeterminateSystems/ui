import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";

import {
  colors,
  fontSizes,
  fontWeights,
  radii,
  sizes,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  avatar: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    overflow: "hidden",
    borderRadius: radii.full,
    // A thin border, so a light photo doesn't melt into a light page.
    boxSizing: "border-box",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    backgroundColor: colors.muted,
    color: colors.mutedForeground,
    fontWeight: fontWeights.medium,
    userSelect: "none",
  },
  sm: {
    width: sizes.controlSm,
    height: sizes.controlSm,
    fontSize: fontSizes.xs,
  },
  md: {
    width: sizes.control,
    height: sizes.control,
    fontSize: fontSizes.sm,
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
});

export interface AvatarProps {
  /** The picture's address. Until it loads, or if it doesn't, the initials show. */
  src?: string;
  /** Whose it is: the picture's alt text, and the initials' source. */
  name: string;
  /** `sm` or `md` (the default), a control's height, to sit in a bar. */
  size?: "sm" | "md";
}

/** The first letters of a name's first two words: "Ada Lovelace", AL. */
function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");
}

/** A person's picture, or their initials, in a circle. */
const Avatar: FC<AvatarProps> = ({ src, name, size = "md" }) => (
  <BaseAvatar.Root {...stylex.props(styles.avatar, styles[size])}>
    {src !== undefined && (
      <BaseAvatar.Image src={src} alt={name} {...stylex.props(styles.image)} />
    )}
    <BaseAvatar.Fallback>
      <span role="img" aria-label={name}>
        <span aria-hidden="true">{initials(name)}</span>
      </span>
    </BaseAvatar.Fallback>
  </BaseAvatar.Root>
);

export default Avatar;
