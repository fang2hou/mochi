import { Glob } from "bun";
import { basename, join } from "node:path";
import {
  type Checked,
  linesFor,
  problemsOf,
  withoutExcused,
} from "../registry/setup/check";
import { blockOf, namesOf, sourceOf } from "../registry/setup/known-names";
import { excusedInParts, isExcused } from "../registry/setup/part-excuses";
import { excusedHere } from "./design-excuses";
import { importsOf } from "./registry-contracts";

// The rules `check` of the setup has for a project, over this repository, where every hint is an error.
const root = join(import.meta.dir, "..");
const texts = new Map<string, string>();
for (const folder of [
  "registry/ui",
  "preview/demos",
  "preview/scenes",
  "preview/src",
])
  for await (const name of new Glob("*.{css,tsx,ts}").scan(join(root, folder)))
    if (!/\.test\.|\.d\.ts$/.test(name))
      texts.set(
        `${folder}/${name}`,
        await Bun.file(join(root, folder, name)).text(),
      );

const sources = [...texts].map(([path, text]) =>
  sourceOf(
    path,
    text,
    path.startsWith("registry/ui/")
      ? basename(path).replace(/\.\w+$/, "")
      : undefined,
  ),
);
const drawnWith = new Map<string, ReadonlySet<string>>();
// A part and the parts it is made of.
function piecesOf(part: string): ReadonlySet<string> {
  const known = drawnWith.get(part);
  if (known !== undefined) return known;
  const pieces = new Set([part]);
  drawnWith.set(part, pieces);
  for (const end of ["tsx", "ts"])
    for (const path of importsOf(texts.get(`registry/ui/${part}.${end}`) ?? ""))
      for (const each of piecesOf(path.replace(/^\.\/|\.css$/g, "")))
        pieces.add(each);
  return pieces;
}
const names = namesOf(sources);
// A scene draws its part as a picture: opened without a portal, and in a size of its own.
const drawsItsPart = ({ path, rule, found }: Checked) => {
  const scene = /^preview\/scenes\/([\w-]+)\./.exec(path)?.[1];
  const home = names.homes.get(blockOf(found.split(" ")[0] ?? ""));
  return (
    rule === "inside" &&
    scene !== undefined &&
    home !== undefined &&
    piecesOf(scene).has(home)
  );
};
const isPart = (specifier: string) => /\/registry\/ui\//.test(specifier);
const problems: readonly Checked[] = withoutExcused(
  problemsOf(sources, names, isPart, [...excusedInParts, ...excusedHere]),
  (path) => texts.get(path) ?? "",
)
  .filter((each) => !drawsItsPart(each))
  .map((each) => ({ ...each, isHint: false }));

const used = problemsOf(sources, names, isPart, []);
const idle = excusedHere.filter(
  (excuse) => !used.some((each) => isExcused(each, [excuse])),
);
for (const line of linesFor(problems)) console.log(line);
for (const { because } of idle)
  console.log(`tooling/design-excuses.ts: nothing needs "${because}" any more`);
process.exit(problems.length + idle.length > 0 ? 1 : 0);
