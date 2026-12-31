import * as stylex from "@stylexjs/stylex";
import type { FC, ReactNode } from "react";

import Backdrop from "../Backdrop";
import Card from "../Card";
import { space } from "../theme/tokens.stylex";

const styles = stylex.create({
  // Room for the hexagons, where they're under the copy.
  room: { height: space["3xl"] },
});

export interface CallToActionProps {
  /** `Card`'s parts: a `Card.Header`, and a `Card.Footer` with a `Button`. */
  children: ReactNode;
}

/** The end of a landing page: a line and a button, beside the brandmark's hexagons. */
const CallToAction: FC<CallToActionProps> = ({ children }) => (
  <Card size="lg">
    <Card.Columns widths="narrow-end" divided={false}>
      <Card.Column align="center">{children}</Card.Column>
      <Card.Column backdrop={<Backdrop look="brand" crop="open" />}>
        <div {...stylex.props(styles.room)} />
      </Card.Column>
    </Card.Columns>
  </Card>
);

export default CallToAction;
