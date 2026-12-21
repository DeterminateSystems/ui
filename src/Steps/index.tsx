import * as stylex from "@stylexjs/stylex";
import { Children, isValidElement, type FC, type ReactNode } from "react";

import Prose from "../Prose";
import Stack from "../Stack";
import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  prose,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  root: {
    marginBlockStart: { default: prose.flow, ":first-child": 0 },
    marginInlineStart: `calc(${sizes.stepBadge} / 2)`,
    paddingInlineStart: space.lg,
    borderInlineStartWidth: 1,
    borderInlineStartStyle: "solid",
    borderInlineStartColor: colors.border,
  },
  intro: {
    marginBlockEnd: prose.step,
  },
  step: {
    position: "relative",
    marginBlockStart: { default: prose.step, ":first-child": 0 },
  },
  marker: {
    position: "absolute",
    insetBlockStart: 0,
    insetInlineStart: `calc(-1 * ${space.lg} - 0.5px)`,
    display: "flex",
    alignItems: "center",
    height: "1lh",
    lineHeight: lineHeights.tight,
    transform: "translateX(-50%)",
  },
  number: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: sizes.stepBadge,
    height: sizes.stepBadge,
    borderRadius: radii.full,
    backgroundColor: colors.muted,
    color: colors.mutedForeground,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
  },
});

const markers = stylex.create({
  h2: { fontSize: prose.h2 },
  h3: { fontSize: prose.h3 },
});

type Level = keyof typeof markers;

const levelOf = (node: ReactNode): Level | null => {
  if (!isValidElement(node)) {
    return null;
  }
  if (node.type === "h2" || node.type === Prose.H2) {
    return "h2";
  }
  if (node.type === "h3" || node.type === Prose.H3) {
    return "h3";
  }
  return null;
};

export interface StepsProps {
  /** `Prose`'s content: each `h3`, or each `h2` when the steps are the page, starts a step. */
  children?: ReactNode;
}

/** A procedure's numbered steps down a rule. In MDX, add it to `components`. */
const Steps: FC<StepsProps> = ({ children }) => {
  const nodes = Children.toArray(children);
  const first = nodes.findIndex((node) => levelOf(node) !== null);
  const level = first === -1 ? null : levelOf(nodes[first]);

  const intro = first === -1 ? nodes : nodes.slice(0, first);
  const steps: ReactNode[][] = [];
  for (const node of first === -1 ? [] : nodes.slice(first)) {
    if (levelOf(node) === level) {
      steps.push([node]);
    } else {
      steps.at(-1)?.push(node);
    }
  }

  return (
    <div {...stylex.props(styles.root)}>
      {intro.length > 0 ? (
        <div {...stylex.props(level === null ? null : styles.intro)}>{intro}</div>
      ) : null}
      {level === null ? null : (
        <Stack as="ol" gap="none">
          {steps.map((step, index) => (
            <li key={index} {...stylex.props(styles.step)}>
              {step}
              <span aria-hidden="true" {...stylex.props(styles.marker, markers[level])}>
                <span {...stylex.props(styles.number)}>{index + 1}</span>
              </span>
            </li>
          ))}
        </Stack>
      )}
    </div>
  );
};

export default Steps;
