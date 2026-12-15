import { useEffect, useState } from "react";
import { GLOBALS_UPDATED, SET_GLOBALS } from "storybook/internal/core-events";
import { addons } from "storybook/preview-api";

import { COLOR_SCHEME_GLOBAL, startingColorScheme } from "./colorScheme";

type Scheme = "light" | "dark";
type GlobalsEvent = { globals?: Record<string, unknown> } | undefined;

function schemeOf(event: GlobalsEvent): Scheme | undefined {
  const value = event?.globals?.[COLOR_SCHEME_GLOBAL];
  return value === "dark" || value === "light" ? value : undefined;
}

/** The toolbar's scheme, for Docs pages, where decorators don't run. */
export function useToolbarScheme(): Scheme {
  const channel = addons.getChannel();
  const [scheme, setScheme] = useState<Scheme>(
    () =>
      schemeOf(channel.last(GLOBALS_UPDATED)?.[0]) ??
      schemeOf(channel.last(SET_GLOBALS)?.[0]) ??
      startingColorScheme(),
  );

  useEffect(() => {
    const update = (event: GlobalsEvent) => {
      const next = schemeOf(event);
      if (next) {
        setScheme(next);
      }
    };
    channel.on(SET_GLOBALS, update);
    channel.on(GLOBALS_UPDATED, update);
    // Catch a change made before we subscribed.
    update(channel.last(GLOBALS_UPDATED)?.[0]);
    return () => {
      channel.off(SET_GLOBALS, update);
      channel.off(GLOBALS_UPDATED, update);
    };
  }, [channel]);

  return scheme;
}
