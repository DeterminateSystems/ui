import { existsSync } from "node:fs";
import path from "node:path";

/*
  Next.js's counterpart to the Vite plugin. Next builds with Turbopack or
  webpack, so this points the library's config import at the site's
  `determinate-ui.config.ts`: through Turbopack's resolve alias, and for
  webpack, which takes `virtual:` for a URL scheme it can't read, by
  rewriting the import before webpack resolves it:

    // next.config.ts
    import { withDeterminateUI } from "@determinate-systems/ui/next";
    export default withDeterminateUI({ ...the site's own config });

  Next's types are its own, and Next isn't a dependency, so the config is
  typed only as far as this reads and writes it.
*/

const MODULE = "virtual:determinate-ui/config";
const PACKAGE = "@determinate-systems/ui";
const EMPTY = `${PACKAGE}/empty-config`;

const CONFIG_FILES = [
  "determinate-ui.config.ts",
  "determinate-ui.config.mts",
  "determinate-ui.config.js",
  "determinate-ui.config.mjs",
];

export interface WithDeterminateUIOptions {
  /** The config file, if not `determinate-ui.config.ts` at the root. */
  configFile?: string;

  /**
   * The site's directory, where `next.config.ts` is. Defaults to the one
   * Next runs in; give `import.meta.dirname` when that's another, as with
   * `next build apps/site`.
   */
  root?: string;
}

type WebpackConfig = { plugins?: unknown[] };

/** The part of the context Next passes its webpack hook that this uses. */
type WebpackContext = {
  webpack: {
    NormalModuleReplacementPlugin: new (
      pattern: RegExp,
      replacement: string,
    ) => unknown;
  };
};

type Webpack = (
  config: WebpackConfig,
  context: WebpackContext,
) => WebpackConfig;

interface NextConfig {
  transpilePackages?: string[];
  turbopack?: { resolveAlias?: Record<string, unknown> };
  webpack?: Webpack | null;
  [key: string]: unknown;
}

/**
 * The site's Next.js config, with the library's config wired in. A config
 * function, as Next takes, becomes one that wires in what it returns.
 */
export function withDeterminateUI<Config extends object>(
  nextConfig: Config = {} as Config,
  options: WithDeterminateUIOptions = {},
): Config {
  if (typeof nextConfig === "function") {
    return ((...args: unknown[]) => {
      const returned: unknown = (nextConfig as (...args: unknown[]) => unknown)(
        ...args,
      );
      return returned instanceof Promise
        ? returned.then((config: object) => wire(config, options))
        : wire(returned as object, options);
    }) as Config;
  }
  return wire(nextConfig, options);
}

function wire<Config extends object>(
  nextConfig: Config,
  options: WithDeterminateUIOptions,
): Config {
  // Read as far as this needs; the site's own type passes through.
  const next = nextConfig as NextConfig;
  const root = options.root ? path.resolve(options.root) : process.cwd();
  const file = options.configFile
    ? path.resolve(root, options.configFile)
    : CONFIG_FILES.map((name) => path.join(root, name)).find((candidate) =>
        existsSync(candidate),
      );

  // Turbopack takes a path from the project's root, or a package; webpack
  // an absolute path.
  const relative = file && `./${path.relative(root, file)}`;
  const { webpack } = next;

  return {
    ...nextConfig,

    // Next compiles the library, rather than leaving it to Node on the
    // server, where its config import would go unresolved.
    transpilePackages: [...(next.transpilePackages ?? []), PACKAGE],

    turbopack: {
      ...next.turbopack,
      resolveAlias: {
        ...next.turbopack?.resolveAlias,
        [MODULE]: relative ?? EMPTY,
      },
    },

    webpack: (config: WebpackConfig, context: WebpackContext) => {
      const resolved = webpack ? webpack(config, context) : config;
      resolved.plugins = [
        ...(resolved.plugins ?? []),
        new context.webpack.NormalModuleReplacementPlugin(
          /^virtual:determinate-ui\/config$/,
          file ?? EMPTY,
        ),
      ];
      return resolved;
    },
  } as Config;
}

export default withDeterminateUI;
