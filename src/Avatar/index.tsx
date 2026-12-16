import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";

import { colors, radii, sizes } from "../theme/tokens.stylex";

const styles = stylex.create({
  avatar: {
    display: "block",
    flexShrink: 0,
    width: sizes.controlSm,
    height: sizes.controlSm,
    boxSizing: "border-box",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.full,
    objectFit: "cover",
  },
});

export interface AvatarProps {
  src: string;
  /** `""` inside a control that names itself. */
  alt: string;
}

/** A person's or an organization's picture, in a circle. */
const Avatar: FC<AvatarProps> = ({ src, alt }) => (
  <img src={src} alt={alt} {...stylex.props(styles.avatar)} />
);

export default Avatar;
