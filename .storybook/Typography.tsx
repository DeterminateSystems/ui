import { type ReactNode, useLayoutEffect, useState } from "react";

import * as stylex from "@stylexjs/stylex";

import Group from "../src/Group";
import Stack from "../src/Stack";
import { Heading, Text } from "../src/stories";
import {
  colors,
  fonts,
  fontSizes,
  fontWeights,
  lineHeights,
  radii,
  space,
} from "../src/theme/tokens.stylex";
import { useToolbarScheme } from "./useToolbarScheme";

/*
  The theme's type, for the Fonts page (Fonts.mdx): the two families, then
  each size, weight and line height, set in itself, with its name and the
  value it comes to. The specimens' styles are the tokens being shown, so
  they're set inline, from the tokens.
*/

const styles = stylex.create({
  name: { flex: "0 0 14rem" },
});

type Tokens = Record<string, string>;

function entries(tokens: object): [string, string][] {
  return Object.entries(tokens as Tokens).filter(
    ([name, value]) => !name.startsWith("__") && typeof value === "string",
  );
}

/** What a `var(--…)` comes to on the page, once it's there. */
function useResolved(value: string): string {
  const [resolved, setResolved] = useState("");
  useLayoutEffect(() => {
    const name = /^var\((--[^),]+)/.exec(value)?.[1];
    setResolved(
      name
        ? getComputedStyle(document.documentElement)
            .getPropertyValue(name)
            .trim()
        : value,
    );
  }, [value]);
  return resolved;
}

const SAMPLE = "Determinate Nix builds the same thing every time";

/** A row: the token's name and value, then the specimen. */
const Row = ({
  name,
  value,
  children,
}: {
  name: string;
  value: string;
  children: ReactNode;
}) => {
  const resolved = useResolved(value);
  return (
    // The name in a column of its own, the specimen in the rest: below
    // the name, once there isn't room for both.
    <Group gap="md" align="start">
      <Stack gap="xxs" xstyle={styles.name}>
        <code style={{ fontFamily: fonts.mono }}>{name}</code>
        <span
          style={{
            fontFamily: fonts.mono,
            fontSize: fontSizes.xs,
            color: colors.mutedForeground,
            overflowWrap: "anywhere",
          }}
        >
          {resolved}
        </span>
      </Stack>
      <div style={{ flex: "1 1 20rem", minWidth: 0 }}>{children}</div>
    </Group>
  );
};

const Section = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <Stack as="section" gap="lg" aria-label={title}>
    <Heading as="h2">{title}</Heading>
    {children}
  </Stack>
);

const Families = () => (
  <Section title="Families">
    {entries(fonts).map(([name, value]) => (
      <Row key={name} name={`fonts.${name}`} value={value}>
        <Stack gap="xs">
          <span style={{ fontFamily: value, fontSize: fontSizes.xxl }}>
            {name === "mono" ? "nix build .#default" : SAMPLE}
          </span>
          <span style={{ fontFamily: value, color: colors.mutedForeground }}>
            ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789
          </span>
        </Stack>
      </Row>
    ))}
    <Text muted>
      Components inherit the page's font, and set <code>fonts.mono</code> only
      for code and code-like text.
    </Text>
  </Section>
);

const Sizes = () => (
  <Section title="Sizes">
    {entries(fontSizes).map(([name, value]) => (
      <Row key={name} name={`fontSizes.${name}`} value={value}>
        <span style={{ fontSize: value, lineHeight: lineHeights.tight }}>
          {SAMPLE}
        </span>
      </Row>
    ))}
  </Section>
);

const Weights = () => (
  <Section title="Weights">
    {entries(fontWeights).map(([name, value]) => (
      <Row key={name} name={`fontWeights.${name}`} value={value}>
        <span style={{ fontWeight: value, fontSize: fontSizes.xl }}>
          {SAMPLE}
        </span>
      </Row>
    ))}
  </Section>
);

const LineHeights = () => (
  <Section title="Line heights">
    {entries(lineHeights).map(([name, value]) => (
      <Row key={name} name={`lineHeights.${name}`} value={value}>
        <p style={{ margin: 0, lineHeight: value, maxWidth: "32rem" }}>
          Nix builds each package in isolation, from its inputs alone, so a
          build on your laptop and one in CI come out the same, byte for byte.
        </p>
      </Row>
    ))}
  </Section>
);

/**
 * Every type token: families, sizes, weights and line heights. On the
 * theme's own page colours, in the toolbar's scheme, so muted text is muted
 * against what it's meant to be on.
 */
const Typography = () => {
  const scheme = useToolbarScheme();

  return (
    <div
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
      <Stack gap="xl">
        <Families />
        <Sizes />
        <Weights />
        <LineHeights />
      </Stack>
    </div>
  );
};

export default Typography;
