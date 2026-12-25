import type { FC, ReactNode } from "react";

import Backdrop, { type TonalByDefault } from "../Backdrop";
import Card from "../Card";

export type FeatureCardProps = TonalByDefault & {
  /** The visual's side: `end` (the default) or `start`, from `md` up, or `top` at every width. */
  side?: "start" | "end" | "top";
  /** The copy, in `Card`'s parts: a `Card.Header`, and a `Card.Footer` with a `Button` or two. */
  children: ReactNode;
  /** What the copy's about, over the color: a `Card` with `filled`, a `CodeBlock`, or an image. */
  visual: ReactNode;
};

/** A `Card` with one claim, and a look at the thing itself over color, `tonal` by default. */
const FeatureCard: FC<FeatureCardProps> = ({
  backdrop = "tonal",
  tone,
  side = "end",
  visual,
  children,
}) => {
  const top = side === "top";
  const copy = (
    <Card.Column key="copy" align={top ? "start" : "center"}>
      {children}
    </Card.Column>
  );
  const look = (
    <Card.Column
      key="visual"
      align="center"
      backdrop={<Backdrop look={backdrop} tone={tone} crop={side === "start" ? "start" : "end"} />}
    >
      {visual}
    </Card.Column>
  );

  return (
    <Card size={top ? "base" : "lg"}>
      <Card.Columns
        widths={side === "start" ? "narrow-start" : "narrow-end"}
        divided={false}
        reverse={side === "start"}
        stacked={top}
      >
        {top ? [look, copy] : [copy, look]}
      </Card.Columns>
    </Card>
  );
};

export default FeatureCard;
