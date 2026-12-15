import * as stylex from "@stylexjs/stylex";
import type { FC, PropsWithChildren } from "react";
import type { IconType } from "react-icons";
import {
  HiOutlineCheckCircle,
  HiOutlineExclamationTriangle,
  HiOutlineInformationCircle,
} from "react-icons/hi2";

import Group from "../Group";
import {
  colors,
  fontSizes,
  fontWeights,
  lineHeights,
  sizes,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  text: {
    margin: 0,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
    lineHeight: lineHeights.tight,
  },
  icon: {
    flexShrink: 0,
    width: sizes.iconMd,
    height: sizes.iconMd,
  },
});

const tones = stylex.create({
  info: { color: colors.info },
  success: { color: colors.success },
  warning: { color: colors.warning },
  danger: { color: colors.danger },
});

export type AlertTone = keyof typeof tones;

const icons: Record<AlertTone, IconType> = {
  info: HiOutlineInformationCircle,
  success: HiOutlineCheckCircle,
  warning: HiOutlineExclamationTriangle,
  danger: HiOutlineExclamationTriangle,
};

export interface AlertProps {
  /** Defaults to `danger`. */
  tone?: AlertTone;
}

/** A short message in a tone's color, read out as it appears: a form's failure, say. */
const Alert: FC<PropsWithChildren<AlertProps>> = ({
  tone = "danger",
  children,
}) => {
  const Icon = icons[tone];
  const urgent = tone === "danger" || tone === "warning";

  return (
    <Group gap="xs" align="center" wrap={false}>
      <Icon aria-hidden="true" {...stylex.props(styles.icon, tones[tone])} />
      <p
        role={urgent ? "alert" : "status"}
        {...stylex.props(styles.text, tones[tone])}
      >
        {children}
      </p>
    </Group>
  );
};

export default Alert;
