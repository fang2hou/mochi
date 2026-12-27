import { relative } from "node:path";
import type { Plugin } from "vite";
import { keyOf } from "./src/define-texts";
import { initOf, isCallOf } from "./source-text";
import { declarationOf, nameOf, nodesOf, parse, type Node } from "./syntax";

const folders = /^(?:demos|scenes|src)\//;

// `demos/button.tsx` has its texts in `button.ts`, `scenes/button.tsx` in `scenes/button.ts`.
export const pageOf = (file: string) =>
  file.replace(/^(?:demos|src)\//, "").replace(/\.tsx?$/, "");

interface Defined {
  readonly key: string;
  readonly given: Node;
}

export const definedTexts = (
  file: string,
  statements: readonly Node[],
): readonly Defined[] =>
  statements.flatMap((statement) => {
    const call = initOf(statement);
    const [given] = nodesOf(call?.["arguments"]);
    if (!isCallOf(call, "defineTexts") || given === undefined) return [];
    const [constant] = nodesOf(declarationOf(statement)["declarations"]);
    return [{ key: keyOf(pageOf(file), nameOf(constant?.["id"])), given }];
  });

export function withTextKeys(file: string, source: string): string {
  let result = source;
  const defined = definedTexts(file, parse(file, source));
  for (const { key, given } of defined.toReversed())
    result = `${result.slice(0, given.end)}, ${JSON.stringify(key)}${result.slice(given.end)}`;
  return result;
}

// Gives every `defineTexts` the key under which a further language has its texts.
export function textKeys(previewFolder: string): Plugin {
  return {
    name: "text-keys",
    enforce: "pre",
    transform(source, id) {
      const file = relative(previewFolder, id);
      return folders.test(file) &&
        /\.tsx?$/.test(file) &&
        source.includes("= defineTexts")
        ? { code: withTextKeys(file, source), map: null }
        : undefined;
    },
  };
}
