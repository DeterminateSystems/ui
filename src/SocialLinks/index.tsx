"use client";

import * as stylex from "@stylexjs/stylex";
import {
  Children,
  createContext,
  useContext,
  type FC,
  type HTMLAttributes,
  type ReactElement,
} from "react";
import type { IconType } from "react-icons";

import Button from "../Button";
import { gaps } from "../theme/layout";
import { colors, media, space } from "../theme/tokens.stylex";

const styles = stylex.create({
  // The icons, not their buttons' padding, line up with the text around them.
  row: {
    marginInline: `calc(-1 * ${space.xs})`,
  },
  list: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  spread: {
    justifyContent: "space-between",
  },
  spreadPhone: {
    justifyContent: {
      default: "space-between",
      [media.sm]: "flex-start",
    },
  },
  link: {
    color: {
      default: colors.mutedForeground,
      ":hover": colors.foreground,
    },
  },
});

const SizeContext = createContext<"sm" | "md">("sm");

export interface SocialLinksProps extends Omit<
  HTMLAttributes<HTMLUListElement>,
  "className" | "style"
> {
  /** Names the list for screen readers: "Lorem Ipsum elsewhere", say. */
  "aria-label": string;
  /** `sm` (the default), beside small text, or `md`. */
  size?: "sm" | "md";
  /** Spread across the width: always, or `phone`, only on a phone, below `sm`. */
  spread?: boolean | "phone";
}

/** Links to accounts elsewhere, by their logos, in a row. */
const SocialLinks = ({
  size = "sm",
  spread = false,
  children,
  ...rest
}: SocialLinksProps): ReactElement => (
  <SizeContext.Provider value={size}>
    <div {...stylex.props(styles.row)}>
      <ul
        role="list"
        {...rest}
        {...stylex.props(
          styles.list,
          gaps.xxs,
          spread === true && styles.spread,
          spread === "phone" && styles.spreadPhone,
        )}
      >
        {Children.map(children, (child) => (
          <li>{child}</li>
        ))}
      </ul>
    </div>
  </SizeContext.Provider>
);

export interface SocialLinkProps {
  href: string;
  /** The site's name, which a screen reader hears and a hover shows: "GitHub". */
  label: string;
  /** Its logo, from `react-icons/si` or `fa6`. */
  icon: IconType;
}

/** One account, by its logo. Opens in a new tab. */
const Link: FC<SocialLinkProps> = ({ href, label, icon: Icon }) => {
  const size = useContext(SizeContext);

  return (
    <span {...stylex.props(styles.link)}>
      <Button
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        variant="ghost"
        size={size}
        icon={<Icon />}
        aria-label={`${label} (opens in a new tab)`}
        title={label}
      />
    </span>
  );
};

SocialLinks.Link = Link;

export default SocialLinks;
