"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import * as stylex from "@stylexjs/stylex";
import {
  Children,
  isValidElement,
  useState,
  type FC,
  type ReactNode,
} from "react";
import { HiChevronRight } from "react-icons/hi2";

import Button from "../Button";
import { Anchor } from "../Link";
import Stack from "../Stack";
import { control, focusRing, navRow, transition } from "../theme/styles";
import {
  colors,
  fontWeights,
  motion,
  sizes,
  space,
} from "../theme/tokens.stylex";

const styles = stylex.create({
  link: {
    flexGrow: 1,
    minWidth: 0,
    fontWeight: {
      default: "inherit",
      ":is([aria-current=page])": fontWeights.semibold,
    },
  },
  // A section with no page of its own: the whole row opens it.
  toggle: {
    width: "100%",
    justifyContent: "space-between",
    gap: space.xs,
    textAlign: "start",
    cursor: "pointer",
  },
  title: {
    color: colors.foreground,
    fontWeight: fontWeights.medium,
  },
  sectionRow: {
    display: "flex",
    alignItems: "center",
    gap: space.xxs,
  },
  caret: {
    flexShrink: 0,
    width: sizes.iconSm,
    height: sizes.iconSm,
    transitionProperty: "transform",
    transitionDuration: motion.duration,
    transitionTimingFunction: motion.easing,
  },
  caretOpen: {
    transform: "rotate(90deg)",
  },
  // Indented under its title, a rule down its side.
  panel: {
    overflow: "hidden",
    height: "var(--collapsible-panel-height)",
    transitionProperty: "height",
    transitionDuration: motion.duration,
    transitionTimingFunction: motion.easing,
    ":is([data-starting-style], [data-ending-style])": {
      height: 0,
    },
  },
  nested: {
    marginBlockStart: space.xxs,
    marginInlineStart: space.sm,
    paddingInlineStart: space.xs,
    borderInlineStartWidth: 1,
    borderInlineStartStyle: "solid",
    borderInlineStartColor: colors.border,
  },
});

/** Whether `children` hold the current page, however deep. */
function holdsActive(children: ReactNode): boolean {
  return Children.toArray(children).some(
    (child) =>
      isValidElement<{ active?: boolean; children?: ReactNode }>(child) &&
      (child.props.active === true || holdsActive(child.props.children)),
  );
}

export interface SideNavProps {
  /** What it's called to screen readers. Defaults to "Docs". */
  label?: string;
  /** `SideNav.Link`s and `SideNav.Section`s. */
  children: ReactNode;
}

/** A site's pages, in sections that open and close: a docs sidebar. */
const Root: FC<SideNavProps> = ({ label = "Docs", children }) => (
  <nav aria-label={label}>
    <Stack as="ul" gap="xxs">
      {children}
    </Stack>
  </nav>
);

export interface SideNavLinkProps {
  href: string;
  /** The current page. */
  active?: boolean;
  children: ReactNode;
}

/** A page. */
const Link: FC<SideNavLinkProps> = ({ href, active = false, children }) => (
  <li>
    <Anchor
      href={href}
      aria-current={active ? "page" : undefined}
      {...stylex.props(
        transition.colors,
        focusRing.inset,
        navRow.base,
        styles.link,
      )}
    >
      {children}
    </Anchor>
  </li>
);

export interface SideNavSectionProps {
  title: string;
  /** The section's own page. Its title links there, and a caret beside it opens the section. */
  href?: string;
  /** The section's own page is the current one. */
  active?: boolean;
  /** Open at first. By default, a section is open when it holds the current page. */
  defaultOpen?: boolean;
  /** Its pages: `SideNav.Link`s, and `SideNav.Section`s nested in it. */
  children: ReactNode;
}

/** Pages under a title, shown and hidden. */
const Section: FC<SideNavSectionProps> = ({
  title,
  href,
  active = false,
  defaultOpen,
  children,
}) => {
  const [open, setOpen] = useState(
    defaultOpen ?? (active || holdsActive(children)),
  );
  const caret = (
    <HiChevronRight
      aria-hidden="true"
      {...stylex.props(styles.caret, open ? styles.caretOpen : null)}
    />
  );

  return (
    <li>
      <Collapsible.Root open={open} onOpenChange={setOpen}>
        {href !== undefined ? (
          <div {...stylex.props(styles.sectionRow)}>
            <Anchor
              href={href}
              aria-current={active ? "page" : undefined}
              {...stylex.props(
                transition.colors,
                focusRing.inset,
                navRow.base,
                styles.link,
                styles.title,
              )}
            >
              {title}
            </Anchor>
            <Collapsible.Trigger
              render={
                <Button
                  variant="ghost"
                  size="sm"
                  icon={caret}
                  aria-label={`${title} pages`}
                />
              }
            />
          </div>
        ) : (
          <Collapsible.Trigger
            {...stylex.props(
              control.reset,
              transition.colors,
              focusRing.inset,
              navRow.base,
              styles.toggle,
              styles.title,
            )}
          >
            {title}
            {caret}
          </Collapsible.Trigger>
        )}
        <Collapsible.Panel {...stylex.props(styles.panel)}>
          <div {...stylex.props(styles.nested)}>
            <Stack as="ul" gap="xxs">
              {children}
            </Stack>
          </div>
        </Collapsible.Panel>
      </Collapsible.Root>
    </li>
  );
};

const SideNav = Object.assign(Root, { Link, Section });

export default SideNav;
