"use client";

import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import * as stylex from "@stylexjs/stylex";
import {
  Children,
  createContext,
  useContext,
  type FC,
  type HTMLAttributes,
  type ImgHTMLAttributes,
  type ReactElement,
} from "react";
import { HiUser } from "react-icons/hi2";

import type { Breakpoint, Responsive } from "../theme/layout";
import { colors, fontWeights, mediaSteps, sizes, space } from "../theme/tokens.stylex";

const styles = stylex.create({
  root: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    overflow: "hidden",
    verticalAlign: "middle",
    containerType: "inline-size",
    userSelect: "none",
    color: colors.link,
    backgroundColor: `color-mix(in srgb, ${colors.link} 12%, ${colors.background})`,
    // A hairline over the picture, so a white one still has an edge.
    "::after": {
      content: '""',
      position: "absolute",
      inset: 0,
      borderRadius: "inherit",
      borderWidth: 1,
      borderStyle: "solid",
      borderColor: colors.border,
      pointerEvents: "none",
    },
  },
  circle: {
    borderRadius: "50%",
  },
  // Relative, so the corners keep their look at every size.
  square: {
    borderRadius: "22%",
  },
  sized: (base: string, sm: string, md: string, lg: string, xl: string) => ({
    width: {
      default: base,
      [mediaSteps.sm]: sm,
      [mediaSteps.md]: md,
      [mediaSteps.lg]: lg,
      [mediaSteps.xl]: xl,
    },
    height: {
      default: base,
      [mediaSteps.sm]: sm,
      [mediaSteps.md]: md,
      [mediaSteps.lg]: lg,
      [mediaSteps.xl]: xl,
    },
  }),
  // In something unsized, like a button's icon, an icon's size.
  fill: {
    width: "100%",
    height: "100%",
    minWidth: "1em",
    minHeight: "1em",
  },
  // Over the fallback, and unseen until it loads. Not `display: none`, which a lazy picture would
  // never load from.
  image: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    // Behind a transparent picture, a gray and not the initials' blue.
    backgroundColor: colors.muted,
    opacity: {
      default: 1,
      ":is([data-loading], [data-error])": 0,
    },
  },
  fallback: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
  },
  // Sized to the avatar, whatever its size.
  initials: {
    fontSize: "40cqi",
    fontWeight: fontWeights.semibold,
    lineHeight: 1,
    letterSpacing: "0.02em",
  },
  // Too small for two letters to read: one.
  second: {
    display: {
      default: "inline",
      "@container (width < 1.75rem)": "none",
    },
  },
  icon: {
    width: "60%",
    height: "60%",
  },

  // Each overlaps the one before, ringed in the page's color.
  group: {
    display: "inline-flex",
    alignItems: "center",
  },
  stacked: {
    outlineWidth: 2,
    outlineStyle: "solid",
    outlineColor: colors.background,
    marginInlineStart: {
      default: space["-xs"],
      ":first-child": 0,
    },
  },
  more: {
    color: colors.mutedForeground,
    backgroundColor: colors.muted,
  },
  moreText: {
    fontSize: "34cqi",
    fontWeight: fontWeights.medium,
    lineHeight: 1,
    fontVariantNumeric: "tabular-nums",
  },
});

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

const tokens: Record<AvatarSize, string> = {
  xs: sizes.avatarXs,
  sm: sizes.avatarSm,
  md: sizes.avatarMd,
  lg: sizes.avatarLg,
  xl: sizes.avatarXl,
  "2xl": sizes.avatar2xl,
};

const BREAKPOINTS: readonly Breakpoint[] = ["sm", "md", "lg", "xl"];

/** Each breakpoint's size, carried up from the last one set. */
function sizesAt(size: Responsive<AvatarSize>): [string, string, string, string, string] {
  if (typeof size === "string") {
    return [tokens[size], tokens[size], tokens[size], tokens[size], tokens[size]];
  }
  let current = size.base;
  const [sm, md, lg, xl] = BREAKPOINTS.map((breakpoint) => {
    current = size[breakpoint] ?? current;
    return tokens[current];
  });
  return [tokens[size.base], sm, md, lg, xl];
}

function sizing(size: Responsive<AvatarSize> | "fill") {
  return size === "fill" ? styles.fill : styles.sized(...sizesAt(size));
}

/** Up to two letters: the first of each of the first two words. */
export function initialsOf(name: string): string {
  return name
    .split(/[\s._-]+/u)
    .filter((word) => word.length > 0)
    .slice(0, 2)
    .map((word) => Array.from(word)[0])
    .join("")
    .toUpperCase();
}

interface GroupState {
  size?: Responsive<AvatarSize> | "fill";
  shape?: "circle" | "square";
  stacked: boolean;
}

const GroupContext = createContext<GroupState>({ stacked: false });

export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, "className" | "style"> {
  /** The picture's address. Without one, or while it loads or if it fails, the initials show. */
  src?: string | null;
  /** Whose it is: its initials stand in for the picture. Without it, a person's outline does. */
  name?: string;
  /**
   * What a screen reader hears. Leave it out beside the name in text, where
   * the avatar is decoration and would only repeat it.
   */
  alt?: string;
  /**
   * `xs`, beside a line of text, through `sm`, `md` (the default), `lg`,
   * `xl` and `2xl`, for a profile. Or one from each breakpoint up, as
   * `{ base: "sm", md: "lg" }`, or `fill`, the size of what it's in.
   */
  size?: Responsive<AvatarSize> | "fill";
  /** `circle` (the default), for a person, or `square`, for an organization or a project. */
  shape?: "circle" | "square";
  /** The picture's other sources, for screens of other densities. */
  srcSet?: string;
  /** `lazy`, for a long list, to load only what scrolls into view. */
  loading?: ImgHTMLAttributes<HTMLImageElement>["loading"];
  referrerPolicy?: ImgHTMLAttributes<HTMLImageElement>["referrerPolicy"];
  crossOrigin?: ImgHTMLAttributes<HTMLImageElement>["crossOrigin"];
}

/** A person's or an organization's picture, or their initials when there's none. */
const Avatar = ({
  src,
  name,
  alt,
  size,
  shape,
  srcSet,
  loading,
  referrerPolicy,
  crossOrigin,
  ...rest
}: AvatarProps): ReactElement => {
  const group = useContext(GroupContext);
  const initials = name === undefined ? "" : initialsOf(name);
  const labelled = alt !== undefined && alt !== "";
  const hasImage = src !== undefined && src !== null && src !== "";

  return (
    <BaseAvatar.Root
      {...(labelled ? { role: "img", "aria-label": alt } : { "aria-hidden": true })}
      {...rest}
      {...stylex.props(
        styles.root,
        styles[shape ?? group.shape ?? "circle"],
        sizing(size ?? group.size ?? "md"),
        group.stacked && styles.stacked,
      )}
    >
      {hasImage ? (
        // Without `keepMounted`, Base UI fetches it ahead of time, however `loading` is set.
        <BaseAvatar.Image
          keepMounted
          src={src}
          srcSet={srcSet}
          alt=""
          loading={loading}
          referrerPolicy={referrerPolicy}
          crossOrigin={crossOrigin}
          {...stylex.props(styles.image)}
        />
      ) : null}
      {/* With a picture, a moment's wait, so one that loads quickly doesn't flash the initials first. */}
      <BaseAvatar.Fallback delay={hasImage ? 600 : undefined} {...stylex.props(styles.fallback)}>
        {initials === "" ? (
          <HiUser {...stylex.props(styles.icon)} />
        ) : (
          <span {...stylex.props(styles.initials)}>
            {Array.from(initials)[0]}
            <span {...stylex.props(styles.second)}>{Array.from(initials).slice(1).join("")}</span>
          </span>
        )}
      </BaseAvatar.Fallback>
    </BaseAvatar.Root>
  );
};

export interface AvatarGroupProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "className" | "style"
> {
  /** Every avatar's size, unless one sets its own. */
  size?: Responsive<AvatarSize> | "fill";
  /** Every avatar's shape, unless one sets its own. */
  shape?: "circle" | "square";
  /** Show this many, and a count of the rest. */
  max?: number;
}

/** Avatars in a row, each overlapping the one before: a post's authors, a team. */
const Group: FC<AvatarGroupProps> = ({ size, shape, max, children, ...rest }) => {
  const all = Children.toArray(children);
  const shown = max === undefined ? all : all.slice(0, max);
  const hidden = all.length - shown.length;

  return (
    <GroupContext.Provider value={{ size, shape, stacked: true }}>
      <div role="group" {...rest} {...stylex.props(styles.group)}>
        {shown}
        {hidden > 0 ? (
          <span
            role="img"
            aria-label={`${hidden} more`}
            {...stylex.props(
              styles.root,
              styles[shape ?? "circle"],
              sizing(size ?? "md"),
              styles.stacked,
              styles.more,
            )}
          >
            <span aria-hidden="true" {...stylex.props(styles.moreText)}>
              +{hidden}
            </span>
          </span>
        ) : null}
      </div>
    </GroupContext.Provider>
  );
};

Avatar.Group = Group;

export default Avatar;
