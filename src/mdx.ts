/*
  Code fences in Markdown and MDX, as `CodeBlock`s. This remark plugin
  reads each fence's settings, which MDX otherwise drops, onto its
  `<code>`; `MdxCodeBlock`, as MDX's `pre`, renders them:

    ```nix title="flake.nix" {2,5-7} showLineNumbers collapse={9-20} download

  On its own entry, free of React, for a site's MDX config to import.
*/

interface Node {
  type: string;
  lang?: string | null;
  meta?: string | null;
  data?: { hProperties?: Record<string, unknown> };
  children?: Node[];
}

/** A fence's settings, from its meta string, as `<code>`'s data attributes. */
export function parseMeta(meta: string): Record<string, string> {
  const props: Record<string, string> = {};
  const attribute = /(\w+)=(?:"([^"]*)"|'([^']*)'|\{([^}]*)\})/g;
  for (const [, key, double, single, braces] of meta.matchAll(attribute)) {
    if (key === "copy" && braces?.trim() === "false") {
      props.dataCopy = "false";
      continue;
    }
    if (key === "collapse" && braces !== undefined) {
      const lines = ranges(braces);
      if (lines.length) {
        props.dataCollapse = lines.join(",");
      }
      continue;
    }
    const value = double ?? single;
    if (value === undefined) {
      continue;
    }
    if (key === "title" || key === "filename") {
      props.dataTitle = value;
    } else if (key === "label") {
      props.dataLabel = value;
    } else if (key === "download") {
      props.dataDownload = value;
    } else if (key === "frame" && (value === "terminal" || value === "editor")) {
      props.dataFrame = value;
    }
  }
  // Settings with values, like `collapse={8-80}`, out of the way first.
  const rest = meta.replace(attribute, "");
  const lines = [...rest.matchAll(/\{([^}]*)\}/g)].flatMap(([, list]) => ranges(list));
  if (lines.length) {
    props.dataHighlightLines = lines.join(",");
  }
  if (/(^|\s)showLineNumbers(\s|$)/.test(rest)) {
    props.dataShowLineNumbers = "";
  }
  if (/(^|\s)download(\s|$)/.test(rest)) {
    props.dataDownload = "";
  }
  return props;
}

/** `"2, 5-7"`'s lines and ranges, `["2", "5-7"]`: nothing that isn't one. */
function ranges(list: string): string[] {
  return list
    .split(",")
    .map((range) => range.replace(/\s/g, ""))
    .filter((range) => /^\d+(-\d+)?$/.test(range));
}

function walk(node: Node): void {
  if (node.type === "code" && node.meta) {
    node.data ??= {};
    node.data.hProperties = {
      ...node.data.hProperties,
      ...parseMeta(node.meta),
    };
  }
  node.children?.forEach(walk);
}

/** The remark plugin: each code fence's settings, kept for `MdxCodeBlock`. */
export default function remarkCodeBlocks(): typeof walk {
  return walk;
}

export { remarkCodeBlocks };
