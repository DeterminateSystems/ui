import { type ReactElement, useLayoutEffect, useRef, useState } from "react";

import Grid from "../src/Grid";
import Stack from "../src/Stack";
import {
  brand,
  colors,
  fonts,
  fontSizes,
  fontWeights,
  radii,
  space,
} from "../src/theme/tokens.stylex";

/* The Colors page, once per scheme. Colors in no row show under "Other". */

type Tokens = Record<string, string>;

function entries(tokens: object): [string, string][] {
  return Object.entries(tokens as Tokens).filter(
    ([name, value]) => !name.startsWith("__") && typeof value === "string",
  );
}

function pick(tokens: object, names: string[]): [string, string][] {
  const all = new Map(entries(tokens));
  return names.flatMap((name) => {
    const value = all.get(name);
    if (value === undefined) {
      return [];
    }
    const pair: [string, string] = [name, value];
    return [pair];
  });
}

const colorRows: [string, string[]][] = [
  ["Surfaces", ["background", "muted", "accent", "border", "borderHover", "ring"]],
  ["Text", ["foreground", "mutedForeground"]],
  ["Status", ["info", "success", "highlight", "warning", "danger"]],
];

const named = new Set(colorRows.flatMap(([, names]) => names));

const rows: [string, [string, string][]][] = [
  ...colorRows.map(([label, names]): [string, [string, string][]] => [label, pick(colors, names)]),
  ["Other", entries(colors).filter(([name]) => !named.has(name))],
  ["Brand", entries(brand)],
];

/** `rgb(…)` to `#rrggbb`. */
function toHex(rgb: string): string {
  const parts = rgb.match(/[\d.]+/g)?.map(Number);
  if (!rgb.startsWith("rgb") || !parts || parts.length < 3) {
    return rgb;
  }
  const hex = parts
    .slice(0, 3)
    .map((part) => Math.round(part).toString(16).padStart(2, "0"))
    .join("");
  return parts.length > 3 && parts[3] < 1 ? `#${hex} ${parts[3]}` : `#${hex}`;
}

const Swatch = ({ name, value }: { name: string; value: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [resolved, setResolved] = useState("");

  // Every render: a scheme change doesn't change the props.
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
          // So white on white still shows.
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
        <div style={{ color: colors.mutedForeground, fontFamily: fonts.mono }}>{resolved}</div>
      </figcaption>
    </figure>
  );
};

const heading = {
  margin: 0,
  padding: 0,
  border: 0,
  color: "inherit",
  fontFamily: "inherit",
} as const;

const Rows = () => (
  <Stack gap="lg">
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
          <Grid minChildWidth="7.5rem" gap="sm">
            {swatches.map(([name, value]) => (
              <Swatch key={name} name={name} value={value} />
            ))}
          </Grid>
        </div>
      ))}
  </Stack>
);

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

const ColorPalette = (): ReactElement => (
  <Stack gap="xl">
    <Panel scheme="light" />
    <Panel scheme="dark" />
  </Stack>
);

export default ColorPalette;
