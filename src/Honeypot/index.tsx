import * as stylex from "@stylexjs/stylex";
import type { FC } from "react";

import { a11y } from "../theme/styles";

export interface HoneypotProps {
  /** Defaults to `website`: a name a bot fills in. */
  name?: string;
}

/** A field no one sees or tabs to, so anything in it came from a bot. Read it from the form's data. */
const Honeypot: FC<HoneypotProps> = ({ name = "website" }) => (
  <div aria-hidden="true" {...stylex.props(a11y.visuallyHidden)}>
    <label>
      Website
      <input name={name} type="text" tabIndex={-1} autoComplete="off" />
    </label>
  </div>
);

export default Honeypot;
