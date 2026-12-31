import * as stylex from "@stylexjs/stylex";
import type { FC, ReactNode } from "react";
import type { IconType } from "react-icons";

import Card from "../Card";
import Group from "../Group";
import { colors, fontSizes, fontWeights, sizes } from "../theme/tokens.stylex";
import type { BrandTone } from "../theme/tones";

const styles = stylex.create({
  kind: { fontSize: fontSizes.sm, fontWeight: fontWeights.medium },
  icon: { flexShrink: 0, width: sizes.iconSm, height: sizes.iconSm },
  detail: { fontSize: fontSizes.sm, color: colors.mutedForeground },
});

const tones = stylex.create({
  red: { color: colors.red },
  yellow: { color: colors.yellow },
  orange: { color: colors.orange },
  magenta: { color: colors.magenta },
  violet: { color: colors.violet },
  skyBlue: { color: colors.skyBlue },
  oceanBlue: { color: colors.oceanBlue },
});

export interface ResourceCardProps {
  /** Where it leads. The whole card is the link, named by its title. */
  href: string;
  /** It's on another site, so it opens in a new tab. */
  external?: boolean;
  title: ReactNode;
  /** The title's element: `h3` by default. */
  as?: "h2" | "h3" | "h4";
  /** Cut off after three lines. */
  description?: ReactNode;
  /** What it is, such as "Webinar", where a row has more than one kind. */
  kind?: ReactNode;
  /** Beside `kind`. */
  icon?: IconType;
  /** The color of `kind`. Defaults to `violet`. */
  tone?: BrandTone;
  /** Who it's by: a name, or an avatar and a name. */
  author?: ReactNode;
  /** When it's from: a `<time>`. */
  date?: ReactNode;
}

/** A link to something to read or watch: a webinar, a post, a guide. */
const ResourceCard: FC<ResourceCardProps> = ({
  href,
  external,
  title,
  as,
  description,
  kind,
  icon: Icon,
  tone = "violet",
  author,
  date,
}) => (
  <Card href={href} external={external}>
    {kind || external ? (
      <Card.Corners
        start={
          kind ? (
            <div {...stylex.props(styles.kind, tones[tone])}>
              <Group gap="xs" wrap={false}>
                {Icon ? <Icon aria-hidden="true" {...stylex.props(styles.icon)} /> : null}
                {kind}
              </Group>
            </div>
          ) : null
        }
      />
    ) : null}
    <Card.Header>
      <Card.Title as={as}>{title}</Card.Title>
      {description ? <Card.Description lines={3}>{description}</Card.Description> : null}
    </Card.Header>
    {author || date ? (
      <Card.Footer justify="between">
        {author ? <span {...stylex.props(styles.detail)}>{author}</span> : null}
        {date ? <span {...stylex.props(styles.detail)}>{date}</span> : null}
      </Card.Footer>
    ) : null}
  </Card>
);

export default ResourceCard;
