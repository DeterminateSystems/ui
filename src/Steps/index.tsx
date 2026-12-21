"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import * as stylex from "@stylexjs/stylex";
import {
  Children,
  createContext,
  isValidElement,
  useContext,
  type FC,
  type ReactNode,
} from "react";
import { HiChevronDown, HiXMark } from "react-icons/hi2";

import Button from "../Button";
import Group from "../Group";
import useDismissed from "../hooks/useDismissed";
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
} from "../theme/tokens.stylex";

const styles = stylex.create({
  root: {
    marginBlockStart: { default: prose.flow, ":first-child": 0 },
  },
  intro: {
    marginBlockEnd: prose.step,
  },
  rule: {
    counterReset: "step",
    marginInlineStart: `calc(${sizes.stepBadge} / 2)`,
    paddingInlineStart: sizes.stepsGutter,
    borderInlineStartWidth: 1,
    borderInlineStartStyle: "solid",
    borderInlineStartColor: colors.border,
  },
  step: {
    position: "relative",
    counterIncrement: "step",
    marginBlockStart: { default: prose.step, ":first-child": 0 },
  },
  title: {
    flexGrow: 1,
    minWidth: 0,
  },
  panel: {
    marginBlockStart: prose.flow,
  },
  line: {
    display: "flex",
    flexShrink: 0,
    alignItems: "center",
    height: "1lh",
    lineHeight: lineHeights.tight,
  },
  marker: {
    position: "absolute",
    insetBlockStart: 0,
    insetInlineStart: `calc(-1 * ${sizes.stepsGutter} - 0.5px)`,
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
    "::before": { content: "counter(step)" },
  },
});

const markers = stylex.create({
  h2: { fontSize: prose.h2 },
  h3: { fontSize: prose.h3 },
});

export type StepsLevel = keyof typeof markers;

const LevelContext = createContext<StepsLevel>("h3");

/** Hides a dismissed step's content as the page is parsed, before React reads localStorage. */
const cloakScript = `(function () {
  var panel = document.currentScript.previousElementSibling;
  try {
    if (localStorage.getItem("dismissed:" + panel.dataset.dismissId) !== null) panel.hidden = true;
  } catch (e) {}
})();`;

export interface StepProps {
  /** What the step does: "Install Determinate". */
  title: ReactNode;
  /** The title's `id`, to link to it. */
  id?: string;
  /**
   * Lets a reader hide the step's content but not its title, kept hidden in localStorage by this
   * ID.
   */
  dismissId?: string;
  children?: ReactNode;
}

/** One step: its numbered title, then what to do. */
const Step: FC<StepProps> = ({ title, id, dismissId, children }) => {
  const level = useContext(LevelContext);
  const [dismissed, dismiss, restore] = useDismissed(dismissId);
  const Heading = level === "h2" ? Prose.H2 : Prose.H3;
  const heading = <Heading id={id}>{title}</Heading>;

  return (
    <li {...stylex.props(styles.step)}>
      {dismissId === undefined ? (
        <>
          {heading}
          <div {...stylex.props(styles.panel)}>{children}</div>
        </>
      ) : (
        <Collapsible.Root open={!dismissed} onOpenChange={(open) => (open ? restore() : dismiss())}>
          <Group gap="sm" align="start" wrap={false}>
            <div {...stylex.props(styles.title)}>{heading}</div>
            <span {...stylex.props(styles.line, markers[level])}>
              <Collapsible.Trigger
                render={
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={dismissed ? <HiChevronDown /> : <HiXMark />}
                    aria-label={dismissed ? "Show step" : "Dismiss step"}
                  />
                }
              />
            </span>
          </Group>
          <Collapsible.Panel
            hiddenUntilFound
            data-dismiss-id={dismissId}
            suppressHydrationWarning
            {...stylex.props(dismissed ? null : styles.panel)}
          >
            {children}
          </Collapsible.Panel>
          <script dangerouslySetInnerHTML={{ __html: cloakScript }} />
        </Collapsible.Root>
      )}
      <span aria-hidden="true" {...stylex.props(styles.line, styles.marker, markers[level])}>
        <span {...stylex.props(styles.number)} />
      </span>
    </li>
  );
};

const isStep = (node: ReactNode): boolean => isValidElement(node) && node.type === Step;

export interface StepsProps {
  /** Each step's title as an `h3` (the default), or an `h2` when the steps are the page. */
  level?: StepsLevel;
  /** `Steps.Step`s, after anything that leads into them, which sits above the rule. */
  children?: ReactNode;
}

/** A procedure's numbered steps, down a rule. */
const Root: FC<StepsProps> = ({ level = "h3", children }) => {
  const nodes = Children.toArray(children);
  const first = nodes.findIndex(isStep);
  const intro = first === -1 ? nodes : nodes.slice(0, first);
  const steps = first === -1 ? [] : nodes.slice(first);

  return (
    <LevelContext.Provider value={level}>
      <div {...stylex.props(styles.root)}>
        {intro.length > 0 ? (
          <div {...stylex.props(steps.length > 0 ? styles.intro : null)}>{intro}</div>
        ) : null}
        {steps.length > 0 ? (
          <div {...stylex.props(styles.rule)}>
            <Stack as="ol" gap="none">
              {steps}
            </Stack>
          </div>
        ) : null}
      </div>
    </LevelContext.Provider>
  );
};

const Steps = Object.assign(Root, { Step });

export default Steps;
