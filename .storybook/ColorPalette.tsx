import { useLayoutEffect, useRef, useState } from "react";

import {
  brand,
  colors,
  fonts,
  fontSizes,
  fontWeights,
  radii,
  space,
  syntax,
} from "../src/theme/tokens.stylex";

/*
  Every colour in the theme, for the Colors page (Colors.mdx), the way
  Tailwind's colour page lays out its palette: a row per family, a swatch
  per colour, and under each its name and the value it resolves to. Once
  per scheme, each panel setting its own `color-scheme`, so the page needs
  no toolbar. A colour added to `colors` and not to a row below still
  shows, under "Other".
*/

type Tokens = Record<string, string>;

/** A defineVars or defineConsts object's colours, without StyleX's own keys. */
function entries(tokens: object): [string, string][] {
  return Object.entries(tokens as Tokens).filter(
    ([name, value]) => !name.startsWith("__") && typeof value === "string",
  );
}

function pick(tokens: object, names: string[]): [string, string][] {
  const all = new Map(entries(tokens));
  return names.flatMap((name) => {
    const value = all.get(name);
    return value === undefined ? [] : [[name, value] as [string, string]];
  });
}

const statusTones = ["info", "success", "highlight", "warning", "danger"];

const colorRows: [string, string[]][] = [
  [
    "Surfaces",
    ["background", "card", "muted", "accent", "border", "borderHover"],
  ],
  ["Text", ["foreground", "mutedForeground", "link"]],
  ["Primary", ["primary", "primaryHover", "primaryForeground", "ring"]],
  ["Status", statusTones],
  ["Status, solid", statusTones.map((tone) => `${tone}Solid`)],
  ["Window", ["windowClose", "windowMinimize", "windowZoom"]],
];

const named = new Set(colorRows.flatMap(([, names]) => names));

const rows: [string, [string, string][]][] = [
  ...colorRows.map(
    ([label, names]) =>
      [label, pick(colors, names)] as [string, [string, string][]],
  ),
  ["Other", entries(colors).filter(([name]) => !named.has(name))],
  ["Code", entries(syntax)],
  ["Brand", entries(brand)],
];

/** `rgb(…)`, as the browser resolves a colour, as `#rrggbb`. */
function toHex(rgb: string): string {
  const parts = rgb.match(/[\d.]+/g)?.map(Number);
  if (!rgb.startsWith("rgb") || !parts || parts.length < 3) return rgb;
  const hex = parts
    .slice(0, 3)
    .map((part) => Math.round(part).toString(16).padStart(2, "0"))
    .join("");
  return parts.length > 3 && parts[3] < 1 ? `#${hex} ${parts[3]}` : `#${hex}`;
}

const Swatch = ({ name, value }: { name: string; value: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [resolved, setResolved] = useState("");

  // What the colour comes to here, in this scheme. Every render, as a
  // scheme change re-renders the story without changing the props.
  useLayoutEffect(() => {
    if (ref.current) {
      setResolved(toHex(getComputedStyle(ref.current).backgroundColor));
    }
  });

  return (
    <figure style={{ margin: 0, minWidth: 0 }}>
      <div
        ref={ref}
        style={{
          aspectRatio: "1 / 1",
          backgroundColor: value,
          borderRadius: radii.sm,
          // A hairline inside the edge, so white on white still shows.
          boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${colors.foreground} 10%, transparent)`,
        }}
      />
      <figcaption
        style={{
          marginTop: space.xxs,
          fontSize: fontSizes.xs,
          lineHeight: 1.4,
          overflowWrap: "break-word",
        }}
      >
        <div style={{ fontWeight: fontWeights.medium }}>{name}</div>
        <div style={{ color: colors.mutedForeground, fontFamily: fonts.mono }}>
          {resolved}
        </div>
      </figcaption>
    </figure>
  );
};

// The panel's own colours and spacing, over the Docs page's heading styles.
const heading = {
  margin: 0,
  padding: 0,
  border: 0,
  color: "inherit",
  fontFamily: "inherit",
} as const;

const Rows = () => (
  <div style={{ display: "grid", gap: space.lg }}>
    {rows
      .filter(([, swatches]) => swatches.length > 0)
      .map(([label, swatches]) => (
        <div
          key={label}
          style={{
            display: "grid",
            gridTemplateColumns: "7rem 1fr",
            gap: space.md,
            alignItems: "start",
          }}
        >
          <h3
            style={{
              ...heading,
              paddingTop: space.xs,
              fontSize: fontSizes.sm,
              fontWeight: fontWeights.semibold,
            }}
          >
            {label}
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(7.5rem, 1fr))",
              gap: space.sm,
            }}
          >
            {swatches.map(([name, value]) => (
              <Swatch key={name} name={name} value={value} />
            ))}
          </div>
        </div>
      ))}
  </div>
);

/** The palette in one scheme, on that scheme's page colours. */
const Panel = ({ scheme }: { scheme: "light" | "dark" }) => (
  <section
    aria-label={`${scheme} scheme`}
    style={{
      colorScheme: scheme,
      backgroundColor: colors.background,
      color: colors.foreground,
      fontFamily: fonts.sans,
      padding: space.lg,
      borderRadius: radii.xl,
      border: `1px solid ${colors.border}`,
    }}
  >
    <h2
      style={{
        ...heading,
        marginBottom: space.lg,
        fontSize: fontSizes.lg,
        fontWeight: fontWeights.semibold,
        textTransform: "capitalize",
      }}
    >
      {scheme}
    </h2>
    <Rows />
  </section>
);

/** Every colour, in the light scheme and then the dark. */
const ColorPalette = () => (
  <div style={{ display: "grid", gap: space.xl }}>
    <Panel scheme="light" />
    <Panel scheme="dark" />
  </div>
);

export default ColorPalette;
