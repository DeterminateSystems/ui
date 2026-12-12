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
  // The initials stand in for the picture, so they're drawn as one: from an
  // attribute, not text in the page, which would be read or counted as the
  // label of a control around them. `alt` names them, as it does the photo.
  initials: {
    "::before": {
      content: "attr(data-initials)",
    },
  },
});

export interface AvatarProps {
  /** The picture's address. Until it loads, or if it doesn't, the initials show. */
  src?: string;
  /** Whose it is: where the initials come from, and what it's called. */
  name: string;
  /**
   * What a screen reader hears, as an `<img>`'s `alt` is: `name` by
   * default. Pass `""` when the avatar is decoration, because the name is
   * beside it, or because it's inside a control that names itself, like a
   * menu button labelled "Account".
   */
  alt?: string;
  /** `sm` or `md` (the default), a control's height, to sit in a bar. */
  size?: "sm" | "md";
}

/** The first letters of a name's first two words: "Ada Lovelace", AL. */
function initials(name: string): string {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      // The first whole character, not code unit, so an emoji or a rare CJK
      // character isn't cut in half.
      .map((word) => Array.from(word)[0]?.toUpperCase())
      .join("")
  );
}

/** A person's picture, or their initials, in a circle. */
const Avatar: FC<AvatarProps> = ({ src, name, alt = name, size = "md" }) => {
  // Decoration: hidden whole, so a control around it is named by its own
  // label alone.
  const decorative = alt === "";

  return (
    <BaseAvatar.Root
      aria-hidden={decorative || undefined}
      {...stylex.props(styles.avatar, styles[size])}
    >
      {src !== undefined && (
        <BaseAvatar.Image src={src} alt={alt} {...stylex.props(styles.image)} />
      )}
      <BaseAvatar.Fallback
        data-initials={initials(name)}
        role={decorative ? undefined : "img"}
        aria-label={decorative ? undefined : alt}
        {...stylex.props(styles.initials)}
      />
    </BaseAvatar.Root>
  );
};

export default Avatar;
