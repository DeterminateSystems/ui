import * as stylex from "@stylexjs/stylex";
import { useEffect, useState, type FC, type ReactElement } from "react";
import satori, { type SatoriOptions } from "satori";

import { radii, sizes } from "../theme/tokens.stylex";

const styles = stylex.create({
  image: {
    display: "block",
    width: sizes.containerMd,
    maxWidth: "100%",
    height: "auto",
    borderRadius: radii.lg,
  },
});

interface SatoriImageProps {
  /** Its accessible name. */
  alt: string;
  width: number;
  height: number;
  fonts: SatoriOptions["fonts"];
  children: ReactElement;
}

/** What satori draws from `children`: the image a site ships, short of rasterizing it. */
export const SatoriImage: FC<SatoriImageProps> = ({ alt, width, height, fonts, children }) => {
  const [src, setSrc] = useState<string>();
  const [failure, setFailure] = useState<unknown>();

  useEffect(() => {
    let current = true;
    satori(children, { width, height, fonts })
      .then((svg) => {
        if (current) {
          setSrc(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`);
        }
      })
      .catch((error: unknown) => {
        if (current) {
          setFailure(error);
        }
      });
    return () => {
      current = false;
    };
  }, [children, width, height, fonts]);

  if (failure !== undefined) {
    throw failure;
  }
  return src ? (
    <img src={src} alt={alt} width={width} height={height} {...stylex.props(styles.image)} />
  ) : null;
};
