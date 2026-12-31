import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";

import { colors, radii } from "../theme/tokens.stylex";

const styles = stylex.create({
  frame: {
    display: "block",
    boxSizing: "border-box",
    width: "100%",
    aspectRatio: "16 / 9",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.border,
    borderRadius: radii.xl,
    backgroundColor: colors.muted,
  },
});

export interface YouTubeEmbedProps {
  /** The video's ID: what follows `v=` in its address. */
  id: string;
  /** The video's title, for a screen reader. */
  title: string;
}

/** A YouTube video, from YouTube's no-cookie domain, as wide as what it's in. */
const YouTubeEmbed: FC<YouTubeEmbedProps> = ({ id, title }) => (
  <iframe
    src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`}
    title={title}
    loading="lazy"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    referrerPolicy="strict-origin-when-cross-origin"
    allowFullScreen
    {...stylex.props(styles.frame)}
  />
);

export default YouTubeEmbed;
