import { examplesOf } from "../preview/example-code";
import { partsAlias } from "../registry/setup/screens";
import { importsOf } from "./registry-contracts";
import { packageOf } from "./registry-items";

export interface ScreenSource {
  /** The code of its page in English, as a project takes it. */
  readonly code: string;
  readonly use: string;
  readonly parts: readonly string[];
  readonly packages: readonly string[];
  /** What its page shows besides, such as the screen while it loads. */
  readonly states: readonly string[];
}

const pagePart = "./ui/";
const importsAt = /^(?:import\b[^;]*;\s*)+/;

// Only the way to the parts differs from the code on the page, and the directive a server of components asks for.
const asTaken = (code: string) =>
  `"use client";\n\n${code.replace(importsAt, (imports) => imports.replaceAll(`"${pagePart}`, `"${partsAlias}`))}\n`;

const titlesIn = (demo: string) =>
  [...demo.matchAll(/<Example\b[^>]*?\btitle=\{?"([^"]+)"/g)].map(
    ([, title = ""]) => title,
  );

/** The first example of a demo is the screen itself. */
export async function screenOf(
  file: string,
  source: string,
  about: { readonly use: string; readonly inEnglish: string },
): Promise<ScreenSource> {
  const [screen] = await examplesOf(file, source);
  const code = screen?.code["en"];
  if (code === undefined) throw new Error(`${file}: there is no screen in it`);
  const imports = importsOf(importsAt.exec(code)?.[0] ?? "");
  return {
    code: asTaken(code),
    use: about.use,
    parts: imports
      .filter((each) => each.startsWith(pagePart))
      .map((each) => each.slice(pagePart.length).replace(/\.css$/, "")),
    packages: imports.filter((each) => !each.startsWith(".")).map(packageOf),
    states: titlesIn(about.inEnglish).slice(1),
  };
}
