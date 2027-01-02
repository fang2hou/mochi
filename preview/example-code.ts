import { execFile } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { availableParallelism, tmpdir } from "node:os";
import { basename, dirname, join, relative, resolve } from "node:path";
import { promisify } from "node:util";
import type { Plugin } from "vite";
import type { RegistryItem } from "../tooling/registry-items";
import { missingPackages, missingParts } from "./missing-parts";
import { keyOf, laidOver } from "./src/define-texts";
import {
  declared,
  defaultOf,
  dedent,
  edited,
  importLines,
  initOf,
  isCallOf,
  languages,
  lineStartOf,
  names,
  namesIn,
  textEdits,
  textsOf,
  uiFolder,
  type Edit,
} from "./source-text";
import {
  declarationOf,
  nameOf,
  nodeOf,
  nodesOf,
  parse,
  walk,
  type Node,
} from "./syntax";

const variantsInCode = `<div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>`;

export interface ExampleSource {
  // Names the example in the address and the file its code is to be kept in.
  readonly id: string;
  // Right behind the name of the element, where the build adds what it has found out.
  readonly at: number;
  readonly code: Readonly<Record<string, string>>;
}

const kebab = (name: string) =>
  name
    .replace(/(?<=[a-z\d])(?=[A-Z])|(?<=[A-Z])(?=[A-Z][a-z])/g, "-")
    .toLowerCase();

const attributeOf = (opening: Node, name: string) =>
  nodesOf(opening["attributes"]).find((each) => nameOf(each["name"]) === name);

const isTextsHook = (node: Node) =>
  node.type === "VariableDeclaration" && isCallOf(initOf(node), "useTexts");

// The hook for the texts goes, and what sets the variants side by side on the page becomes a plain row.
function frameEdits(root: Node): readonly Edit[] {
  const edits: Edit[] = [];
  walk(root, (node) => {
    if (isTextsHook(node)) {
      edits.push({ start: node.start, end: node.end, text: "" });
      return false;
    }
    if (
      (node.type === "JSXOpeningElement" ||
        node.type === "JSXClosingElement") &&
      nameOf(node["name"]) === "Variants"
    )
      edits.push({
        start: node.start,
        end: node.end,
        text: node.type === "JSXOpeningElement" ? variantsInCode : "</div>",
      });
    return undefined;
  });
  return edits;
}

// What a reader could not have: the classes and helpers of this preview.
function strangers(
  root: Node,
  fromPreview: ReadonlySet<string>,
): readonly string[] {
  const found = new Set<string>();
  walk(root, (node) => {
    if (isTextsHook(node)) return false;
    if (node.type === "Literal" && /(^|\s)pv-/.test(String(node["value"])))
      found.add(String(node["value"]));
    return undefined;
  });
  for (const name of names(root))
    if (fromPreview.has(name) && name !== "useTexts" && name !== "Variants")
      found.add(name);
  return [...found];
}

const sheetOf = (statement: Node) => {
  const from = String(nodeOf(statement["source"])?.["value"]);
  return from.endsWith(".css") ? from : undefined;
};

const classesOfSheet = async (file: string, from: string) =>
  new Set(
    (await readFile(resolve(dirname(file), from), "utf8")).match(
      /(?<=\.)ui-[\w-]+/g,
    ),
  );

function classesIn(root: Node): readonly string[] {
  const found: string[] = [];
  walk(root, (node) => {
    const text =
      node.type === "TemplateElement"
        ? (node["value"] as { readonly raw: string }).raw
        : node.type === "Literal"
          ? String(node["value"])
          : "";
    found.push(...(text.match(/(?<![\w-])ui-[\w-]+/g) ?? []));
  });
  return found;
}

const lineOf = (source: string, at: number) =>
  source.slice(0, at).split("\n").length;

const run = promisify(execFile);

// A build asks for the code of every page at once, and a formatter for each would leave nothing to what runs beside it.
const lanes = Array.from(
  { length: Math.max(2, Math.floor(availableParallelism() / 2)) },
  () => Promise.resolve(),
);
let turns = 0;

function inTurn(task: () => Promise<unknown>): Promise<void> {
  const lane = turns++ % lanes.length;
  const done = (lanes[lane] ?? Promise.resolve()).then(async () => {
    await task();
  });
  lanes[lane] = done.catch(() => undefined);
  return done;
}

async function formatted(
  codes: ReadonlyMap<string, string>,
): Promise<ReadonlyMap<string, string>> {
  const folder = await mkdtemp(join(tmpdir(), "examples-"));
  try {
    await Promise.all(
      [...codes].map(async ([path, code]) => {
        await mkdir(dirname(join(folder, path)), { recursive: true });
        await writeFile(join(folder, path), code);
      }),
    );
    await inTurn(() => run("bun", ["fmt", folder], { cwd: folder }));
    return new Map(
      await Promise.all(
        [...codes.keys()].map(
          async (path) =>
            [
              path,
              (await readFile(join(folder, path), "utf8")).trimEnd(),
            ] as const,
        ),
      ),
    );
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
}

// The component each `<Example of={…}>` shows, with all it needs from its file and the texts written out.
export async function examplesOf(
  file: string,
  source: string,
  further: Readonly<Record<string, unknown>> = {},
): Promise<readonly ExampleSource[]> {
  const statements = parse(file, source);
  const elements: Node[] = [];
  for (const statement of statements)
    walk(statement, (node) => {
      if (
        node.type === "JSXOpeningElement" &&
        nameOf(node["name"]) === "Example"
      )
        elements.push(node);
    });
  if (elements.length === 0) return [];

  const written = await textsOf(file, source, statements);
  const texts: Readonly<Record<string, unknown>> = {
    ...written,
    ...Object.fromEntries(
      Object.entries(further).map(([language, each]) => [
        language,
        laidOver(written["en"], each),
      ]),
    ),
  };
  const languagesOfCode = [...languages, ...Object.keys(further)];
  const imports = statements.filter(
    (each) => each.type === "ImportDeclaration",
  );
  const sheets = new Map<Node, ReadonlySet<string>>();
  for (const statement of imports) {
    const from = sheetOf(statement);
    if (from === undefined) continue;
    if (!from.startsWith(uiFolder))
      throw new Error(
        `${file}:${lineOf(source, statement.start)}: \`${from}\` is a sheet which only this preview has`,
      );
    sheets.set(statement, await classesOfSheet(file, from));
  }
  const fromPreview = new Set(
    imports
      .filter((each) =>
        String(nodeOf(each["source"])?.["value"]).startsWith("../src/"),
      )
      .flatMap((each) => nodesOf(each["specifiers"]))
      .map((each) => nameOf(each["local"])),
  );
  const own = statements.filter(
    (each) =>
      each.type !== "ImportDeclaration" &&
      each.type !== "ExportDefaultDeclaration" &&
      !declared(each).includes("meta") &&
      !isCallOf(initOf(each), "defineTexts"),
  );

  const codes = new Map<string, string>();
  const found = elements.map((element) => {
    const holder = nodeOf(attributeOf(element, "of")?.["value"]);
    const name = nameOf(holder?.["expression"]);
    const fail = (reason: string): never => {
      throw new Error(`${file}: the example ${name || "?"} ${reason}`);
    };
    const component = own.find(
      (each) =>
        declarationOf(each).type === "FunctionDeclaration" &&
        declared(each).includes(name),
    );
    if (component === undefined)
      return fail("has to be a function of this file, given as `of={Name}`");

    const picked = new Set([component]);
    const used = new Set(names(component));
    for (let before = 0; before !== picked.size;) {
      before = picked.size;
      for (const each of own) {
        if (picked.has(each) || !declared(each).some((one) => used.has(one)))
          continue;
        picked.add(each);
        for (const one of names(each)) used.add(one);
      }
    }
    for (const each of picked) {
      const [stranger] = strangers(each, fromPreview);
      if (stranger !== undefined)
        fail(`uses \`${stranger}\`, which only this preview has`);
    }

    const classes = [...picked].flatMap(classesIn);
    const wanted = imports.filter((each) => {
      const sheet = sheets.get(each);
      return sheet === undefined || classes.some((one) => sheet.has(one));
    });
    const id = kebab(name);
    for (const language of languagesOfCode) {
      const parts = own
        .filter((each) => picked.has(each))
        .map((each) => {
          const edits = [
            ...frameEdits(each),
            ...textEdits(each, texts[language], source),
          ];
          const left = namesIn(each).find(
            (one) =>
              nameOf(one) === "t" &&
              !edits.some(
                ({ start, end }) => start <= one.start && one.end <= end,
              ),
          );
          if (left !== undefined)
            fail(
              `uses its texts in line ${lineOf(source, left.start)} in a way that cannot be written out`,
            );
          const text = dedent(
            edited(
              source,
              { start: lineStartOf(source, each.start), end: each.end },
              edits,
            ),
          );
          // What the demo lends to a tool is no more than a helper here.
          const plain = text.replace(/^export (?!default )/, "");
          return each === component ? `export ${plain}` : plain;
        });
      const code = [importLines(wanted, used).join("\n"), ...parts].join(
        "\n\n",
      );
      const path = `${language}/${id}.tsx`;
      if (codes.has(path)) fail("stands on the page twice");
      try {
        parse(path, code);
      } catch (error) {
        fail(
          `in line ${lineOf(source, component.start)} is no code once its texts are written out: ${String(error)}`,
        );
      }
      codes.set(path, code);
    }
    return { id, at: nodeOf(element["name"])!.end };
  });

  const formattedCodes = await formatted(codes);
  return found.map(({ id, at }) => ({
    id,
    at,
    code: Object.fromEntries(
      languagesOfCode.map((language) => [
        language,
        formattedCodes.get(`${language}/${id}.tsx`)!,
      ]),
    ),
  }));
}

export const textsFolder = join(import.meta.dirname, "texts");

// The languages that have a folder of texts, written or on the way.
export const furtherFolders = (): readonly string[] =>
  existsSync(textsFolder)
    ? readdirSync(textsFolder, { withFileTypes: true })
        .filter((each) => each.isDirectory())
        .map(({ name }) => name)
    : [];

// The examples of a page with their code in every language there is a text in.
export async function examplesOfPage(
  file: string,
): Promise<readonly ExampleSource[]> {
  const page = basename(file, ".tsx");
  const further = await Promise.all(
    furtherFolders().map(async (language) => {
      const path = join(textsFolder, language, `${page}.ts`);
      if (!existsSync(path)) return [];
      const { texts } = await defaultOf(path, await readFile(path, "utf8"));
      return [[language, texts] as const];
    }),
  );
  return examplesOf(
    file,
    await readFile(file, "utf8"),
    Object.fromEntries(further.flat()),
  );
}

// Gives every Example its name in the address, its code and the parts and npm packages it needs besides those of the page.
export function withExampleCode(
  file: string,
  source: string,
  examples: readonly ExampleSource[],
  items: readonly RegistryItem[],
): string {
  let result = source;
  const page = basename(file, ".tsx");
  for (const { id, at, code } of examples.toSorted((a, b) => b.at - a.at)) {
    const { en: english = "" } = code;
    const needs = {
      parts: missingParts(english, page, items),
      packages: missingPackages(english, page, items),
    };
    const own = {
      ...Object.fromEntries(languages.map((each) => [each, code[each]])),
      key: `${keyOf(page, "code")}.${id}`,
    };
    result = `${result.slice(0, at)} id="${id}" code={${JSON.stringify(own)}} needs={${JSON.stringify(needs)}}${result.slice(at)}`;
  }
  return result;
}

// The code of the examples in a further language comes with its texts, so nobody loads it in another one.
export const withCodeOfTexts = (
  source: string,
  language: string,
  examples: readonly ExampleSource[],
) =>
  `${source.replace(/^export default /m, "const page = ")}
export default { ...page, code: ${JSON.stringify(
    Object.fromEntries(examples.map(({ id, code }) => [id, code[language]])),
  )} };`;

export function exampleCode(
  demoFolder: string,
  registryItems: () => readonly RegistryItem[],
): Plugin {
  let items: readonly RegistryItem[] | undefined;
  const pages = new Map<string, Promise<readonly ExampleSource[]>>();
  const examplesIn = (file: string) => {
    const known = pages.get(file) ?? examplesOfPage(file);
    pages.set(file, known);
    return known;
  };
  return {
    name: "example-code",
    enforce: "pre",
    watchChange() {
      items = undefined;
      pages.clear();
    },
    async transform(source, id) {
      if (id.startsWith(textsFolder)) {
        const [language = "", name = ""] = relative(textsFolder, id).split("/");
        const demo = join(demoFolder, name.replace(/\.ts$/, ".tsx"));
        if (name === "" || !existsSync(demo)) return undefined;
        this.addWatchFile(demo);
        const code = withCodeOfTexts(source, language, await examplesIn(demo));
        return { code, map: null };
      }
      if (
        !id.startsWith(demoFolder) ||
        !id.endsWith(".tsx") ||
        !source.includes("<Example ")
      )
        return undefined;
      const examples = await examplesIn(id);
      return {
        code: withExampleCode(
          id,
          source,
          examples,
          (items ??= registryItems()),
        ),
        map: null,
      };
    },
  };
}
