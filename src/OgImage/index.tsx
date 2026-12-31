import type { FC } from "react";

import { hexagons } from "../Brandmark/hexagons";
import { horizontal } from "../Logo/drawings";
import { firaCode400, workSans400, workSans700 } from "./fonts";

/** The size a share card is drawn at. */
export const ogImageSize = { width: 1200, height: 630 } as const;

const decode = (base64: string): ArrayBuffer => {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
};

/** The fonts the card is set in, for satori or `next/og`'s `ImageResponse`. */
export const ogImageFonts = [
  {
    name: "Work Sans",
    data: decode(workSans400),
    weight: 400 as const,
    style: "normal" as const,
  },
  {
    name: "Work Sans",
    data: decode(workSans700),
    weight: 700 as const,
    style: "normal" as const,
  },
  {
    name: "Fira Code",
    data: decode(firaCode400),
    weight: 400 as const,
    style: "normal" as const,
  },
];

const color = {
  page: "#0b0b10",
  white: "#ffffff",
};

const background = [
  "radial-gradient(ellipse 744px 391px at 80% 20%, rgba(30, 159, 217, 0.18), rgba(13, 77, 156, 0.05) 50%, transparent)",
  "radial-gradient(ellipse 696px 365px at 92% 96%, rgba(139, 44, 191, 0.21), rgba(205, 30, 139, 0.05) 55%, transparent)",
  "linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px)",
  "linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px)",
].join(", ");

const marks: [points: string, opacity: number][] = [
  [hexagons.orange, 0.03],
  [hexagons.blue, 0.012],
  [hexagons.magenta, 0.02],
];

const titleSize = (title: string): number => {
  if (title.length <= 34) {
    return 64;
  }
  return title.length <= 52 ? 50 : 44;
};

export interface OgImageProps {
  /** Three lines at most. */
  title: string;
  /** Two lines at most. */
  description?: string;
  /** Under the text, where the link goes: the production host. */
  domain?: string;
}

/**
 * A page's share card, 1200 by 630, for satori to draw: inline styles, as
 * there's no stylesheet where it renders.
 */
const OgImage: FC<OgImageProps> = ({ title, description, domain }) => {
  const logo = horizontal.mono;

  return (
    <div
      style={{
        position: "relative",
        boxSizing: "border-box",
        width: ogImageSize.width,
        height: ogImageSize.height,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px 110px",
        backgroundColor: color.page,
        backgroundImage: background,
        backgroundSize: "100% 100%, 100% 100%, 48px 48px, 48px 48px",
        color: color.white,
        fontFamily: "Work Sans",
      }}
    >
      <svg
        viewBox="0 0 5000 4330.17"
        width={520}
        height={450}
        style={{ position: "absolute", top: 70, right: 56 }}
      >
        {marks.map(([points, opacity]) => (
          <polygon key={points} points={points} fill={color.white} fillOpacity={opacity} />
        ))}
      </svg>
      <svg viewBox={logo.viewBox} width={340} height={88}>
        {logo.wordmark.map((d) => (
          <path key={d} d={d} fill={color.white} />
        ))}
        {logo.mark.map(({ points, opacity }) => (
          <polygon key={points} points={points} fill={color.white} fillOpacity={opacity} />
        ))}
      </svg>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div
          style={{
            fontSize: titleSize(title),
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: -1.5,
            // satori clamps only a block.
            display: "block",
            lineClamp: 3,
          }}
        >
          {title}
        </div>
        {description ? (
          <div
            style={{
              fontSize: 30,
              lineHeight: 1.35,
              color: "rgba(255, 255, 255, 0.85)",
              maxWidth: 980,
              display: "block",
              lineClamp: 2,
            }}
          >
            {description}
          </div>
        ) : null}
        {domain ? (
          <div
            style={{
              marginTop: 8,
              fontFamily: "Fira Code",
              fontSize: 20,
              color: "rgba(255, 255, 255, 0.7)",
            }}
          >
            {domain}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default OgImage;
