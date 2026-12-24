import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";

import { hexagons } from "../Brandmark/hexagons";
import { brand, colors, layers, space } from "../theme/tokens.stylex";

const styles = stylex.create({
  art: {
    position: "absolute",
    inset: 0,
    zIndex: layers.behind,
    width: "100%",
    height: "100%",
  },
  haze: {
    filter: `blur(${space.xl})`,
    opacity: 0.7,
  },
  // On the page's own ground, where the glow shows more.
  hazeOpen: {
    filter: `blur(${space.lg})`,
    opacity: 0.4,
  },
  middle: { fillOpacity: 0.86 },
});

const blue = stylex.create({
  ground: { backgroundColor: brand.richBlue },
  start: { fill: brand.skyBlue },
  middle: { fill: brand.oceanBlue },
  end: { fill: brand.darkBlue },
});

const violet = stylex.create({
  ground: { backgroundColor: `color-mix(in oklab, ${brand.violet}, ${brand.darkBlue} 45%)` },
  start: { fill: `color-mix(in oklab, ${brand.violet}, white 35%)` },
  middle: { fill: brand.violet },
  end: { fill: brand.darkBlue },
});

const orange = stylex.create({
  ground: { backgroundColor: `color-mix(in oklab, ${brand.orange}, ${brand.red} 45%)` },
  start: { fill: brand.yellow },
  middle: { fill: brand.orange },
  end: { fill: brand.red },
});

const mark = stylex.create({
  ground: { backgroundColor: brand.darkBlue },
  start: { fill: brand.skyBlue },
  middle: { fill: brand.magenta },
  end: { fill: brand.orange },
});

const pale = stylex.create({
  blue: {
    backgroundColor: `light-dark(color-mix(in oklab, ${brand.skyBlue} 13%, white), color-mix(in srgb, ${brand.skyBlue} 22%, ${colors.background}))`,
  },
  violet: {
    backgroundColor: `light-dark(color-mix(in oklab, ${brand.violet} 11%, white), color-mix(in srgb, ${brand.violet} 30%, ${colors.background}))`,
  },
  orange: {
    backgroundColor: `light-dark(color-mix(in oklab, ${brand.yellow} 18%, white), color-mix(in srgb, ${brand.orange} 22%, ${colors.background}))`,
  },
});

const bright = stylex.create({
  blue: { fill: brand.skyBlue },
  violet: { fill: brand.violet },
  orange: { fill: brand.orange },
});

const tones = { blue, violet, orange } as const;

export type BackdropTone = keyof typeof tones;

/** Which part of the brandmark's box shows, by the visual's side. */
const crops = {
  all: {
    end: "524 833 3493 2460",
    start: "1285 1026 3493 2460",
    open: "-900 1000 5000 2674",
  },
  one: {
    end: "-6 1254 3493 2460",
    start: "1513 570 3493 2460",
    open: "-900 1000 5000 2674",
  },
} as const;

/** The brandmark's hexagons, for a component to put behind its visual. */
export type BackdropLook =
  | {
      /** `tonal`: the hexagons in shades of one tone. `pale`: one of them, on a tint. */
      backdrop?: "tonal" | "pale";
      /** `blue` (the default), `violet`, or `orange`. */
      tone?: BackdropTone;
    }
  | {
      /** `brand`: the hexagons in the brand's own colors. The loudest: once a page. */
      backdrop?: "brand";
      tone?: never;
    };

export interface BackdropProps {
  look: "tonal" | "brand" | "pale";
  tone?: BackdropTone;
  /** `open` has no ground: the hexagons are on the page's own, clear of the start. */
  crop: "start" | "end" | "open";
}

interface ArtProps extends BackdropProps {
  hazy?: boolean;
}

const Art: FC<ArtProps> = ({ look, tone = "blue", crop, hazy = false }) => {
  const fills = look === "brand" ? mark : tones[tone];
  const one = look === "pale";
  const open = crop === "open";
  const ground = one ? pale[tone] : fills.ground;
  return (
    <svg
      aria-hidden="true"
      viewBox={(one ? crops.one : crops.all)[crop]}
      preserveAspectRatio={open ? "xMinYMid slice" : "xMidYMid slice"}
      {...stylex.props(styles.art, !open && ground, hazy && [styles.haze, open && styles.hazeOpen])}
    >
      {one ? (
        <polygon points={hexagons.magenta} {...stylex.props(bright[tone])} />
      ) : (
        <>
          <polygon points={hexagons.orange} {...stylex.props(fills.end)} />
          <polygon points={hexagons.blue} {...stylex.props(fills.start)} />
          <polygon points={hexagons.magenta} {...stylex.props(fills.middle, styles.middle)} />
        </>
      )}
    </svg>
  );
};

/** The brandmark's hexagons, up close and hazy, to fill what it's in. Decoration. */
const Backdrop: FC<BackdropProps> = (props) => (
  <>
    <Art {...props} />
    <Art {...props} hazy />
  </>
);

export default Backdrop;
