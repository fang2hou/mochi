import { readdir } from "node:fs/promises";
import { basename, join } from "node:path";
import { furtherFolders, textsFolder } from "../preview/example-code";
import { keyOf } from "../preview/src/define-texts";
import { propNotesIn } from "../preview/prop-notes";
import { completeLanguages, furtherWritten } from "../preview/src/languages";
import { nameOf, nodeOf, nodesOf, parse, type Node } from "../preview/syntax";
import { definedTexts } from "../preview/text-keys";
import { exportedTexts, missingTexts } from "./missing-texts";
import { propNoteProblems } from "./prop-notes";
import { demoMetaOf } from "./registry-items";

// Names the texts a further language lacks, and fails for one that stands in the menu.
const preview = join(import.meta.dir, "../preview");
const isSource = (file: string) => /(?<!\.test)\.tsx?$/.test(file);

const english = new Map<string, Node>();
const parts: string[] = [];
const problems: string[] = [];
for (const folder of ["src", "demos", "scenes"])
  for (const name of (await readdir(join(preview, folder))).filter(isSource)) {
    const file = `${folder}/${name}`;
    const source = await Bun.file(join(preview, file)).text();
    if (folder === "demos" && demoMetaOf(source) !== undefined)
      parts.push(basename(name, ".tsx"));
    if (!source.includes("= defineTexts")) continue;
    for (const { key, given } of definedTexts(file, parse(file, source))) {
      if (english.has(key)) problems.push(`${file}: ${key} is there twice`);
      const own = nodesOf(given["properties"]).find(
        (each) => nameOf(each["key"]) === "en",
      );
      english.set(key, nodeOf(own?.["value"])!);
    }
  }

for (const language of new Set([...furtherWritten, ...furtherFolders()])) {
  const folder = join(textsFolder, language);
  const further = new Map<string, Node>();
  for (const name of await readdir(folder, { recursive: true })) {
    if (!name.endsWith(".ts")) continue;
    const source = await Bun.file(join(folder, name)).text();
    for (const [text, value] of exportedTexts(name, source))
      further.set(keyOf(name.replace(/\.ts$/, ""), text), value);
  }
  const titles = new Set(
    nodesOf(further.get("titles")?.["properties"]).map((each) =>
      nameOf(each["key"]),
    ),
  );
  const missing = [
    ...[...english].flatMap(([key, text]) =>
      missingTexts(key, text, further.get(key)),
    ),
    ...parts
      .filter((part) => !titles.has(part))
      .map((part) => `titles.${part}`),
  ];
  for (const title of titles)
    if (!parts.includes(title))
      problems.push(`${language}: titles.${title} belongs to no component`);
  const isWritten = furtherWritten.some((each) => each === language);
  for (const text of missing) {
    if (isWritten) problems.push(`${language}: ${text} is missing`);
    else console.log(`${language}: ${text} is not written yet`);
  }
  console.log(`${language}: ${missing.length} texts missing`);
}

const ui = join(import.meta.dir, "../registry/ui");
const files = new Map(
  await Promise.all(
    (await readdir(ui))
      .filter((name) => /\.tsx?$/.test(name))
      .map(
        async (name) => [name, await Bun.file(join(ui, name)).text()] as const,
      ),
  ),
);
for (const language of completeLanguages.filter((each) => each !== "en"))
  problems.push(
    ...propNoteProblems(files, propNotesIn(language)).map(
      (problem) => `preview/prop-notes/${language}.json: ${problem}`,
    ),
  );

for (const problem of problems) console.error(problem);
process.exit(problems.length === 0 ? 0 : 1);
