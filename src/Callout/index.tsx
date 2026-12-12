import * as stylex from "@stylexjs/stylex";
import {
  Children,
  isValidElement,
  type FC,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import type { IconType } from "react-icons";
import {
  HiCheckCircle,
  HiExclamationTriangle,
  HiInformationCircle,
  HiPencilSquare,
  HiSparkles,
  HiXCircle,
} from "react-icons/hi2";

import { a11y } from "../theme/styles";
import {
  colors,
  fontWeights,
  radii,
  sizes,
  space,
} from "../theme/tokens.stylex";

/*
  A note set apart from the text around it: a tip, a warning. In parts:

    <Callout tone="warning">
      <Callout.Title>Back up your store first</Callout.Title>
      <p>Uninstalling removes everything under /nix.</p>
    </Callout>

  The tone sets the colour, as a Badge's does: the icon takes it, and the
  fill and border are tints of it (`currentColor`), so the surface beneath
  shows through. The words stay the page's colour and size, so a callout
  reads as part of the page.
*/
const styles = stylex.create({
  callout: {
    display: "grid",
    gridTemplateColumns: "auto minmax(0, 1fr)",
    columnGap: space.sm,
    paddingBlock: space.sm,
    paddingInline: space.md,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: "color-mix(in srgb, currentColor 30%, transparent)",
    borderRadius: radii.lg,
    backgroundColor: "color-mix(in srgb, currentColor 8%, transparent)",
  },
  // No icon: the content has the width to itself.
  bare: {
    gridTemplateColumns: "minmax(0, 1fr)",
  },

  neutral: { color: colors.mutedForeground },
  info: { color: colors.info },
  success: { color: colors.success },
  highlight: { color: colors.highlight },
  warning: { color: colors.warning },
  danger: { color: colors.danger },

  // One line of text tall, so it sits level with the first line.
  icon: {
    display: "flex",
    alignItems: "center",
    height: "1lh",
  },
  glyph: {
    width: sizes.iconMd,
    height: sizes.iconMd,
  },

  // The page's colour for the words; the tone only frames them.
  content: {
    display: "flex",
    flexDirection: "column",
    gap: space.xs,
    color: colors.foreground,
  },
  title: {
    margin: 0,
    fontWeight: fontWeights.semibold,
  },
});

type Tone = "neutral" | "info" | "success" | "highlight" | "warning" | "danger";

/** Each tone's icon, and what a screen reader calls a callout without a title. */
const tones: Record<Tone, { icon: IconType; name: string }> = {
  neutral: { icon: HiPencilSquare, name: "Note" },
  info: { icon: HiInformationCircle, name: "Info" },
  success: { icon: HiCheckCircle, name: "Tip" },
  highlight: { icon: HiSparkles, name: "Important" },
  warning: { icon: HiExclamationTriangle, name: "Warning" },
  danger: { icon: HiXCircle, name: "Danger" },
};

export interface CalloutProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "className" | "style"
> {
  /**
   * What kind of note it is: `info` (the default), `neutral` for a plain
   * note, `success` for a tip, `highlight` for something important,
   * `warning` or `danger`.
   */
  tone?: Tone;

  /**
   * In place of the tone's own icon, or `false` for none. It's decoration:
   * the title, or the tone's name, says what kind of note it is.
   */
  icon?: IconType | false;

  /**
   * A screen reader hears the tone's name ("Warning") before a callout
   * without a title. Give a `Callout.Title` to say it in words instead.
   */
  children: ReactNode;
}

/** A tip, a warning or an aside, set apart from the text around it. */
const Callout = ({ tone = "info", icon, children, ...rest }: CalloutProps) => {
  const Icon = icon === undefined ? tones[tone].icon : icon;

  return (
    <div
      role="note"
      {...rest}
      {...stylex.props(styles.callout, styles[tone], !Icon && styles.bare)}
    >
      {Icon && (
        <span aria-hidden="true" {...stylex.props(styles.icon)}>
          <Icon {...stylex.props(styles.glyph)} />
        </span>
      )}
      <div {...stylex.props(styles.content)}>
        {!hasTitle(children) && (
          <span {...stylex.props(a11y.visuallyHidden)}>
            {tones[tone].name}:{" "}
          </span>
        )}
        {children}
      </div>
    </div>
  );
};

function hasTitle(children: ReactNode): boolean {
  return Children.toArray(children).some(
    (child) => isValidElement(child) && child.type === Title,
  );
}

export interface CalloutTitleProps extends Omit<
  HTMLAttributes<HTMLParagraphElement>,
  "className" | "style"
> {
  children: ReactNode;
}

/** What the note is about, in a word or a line, first. */
const Title: FC<CalloutTitleProps> = (props) => (
  <p {...props} {...stylex.props(styles.title)} />
);

Callout.Title = Title;

export default Callout;
