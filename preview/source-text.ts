import { transformWithOxc } from "vite";
import {
  declarationOf,
  nameOf,
  nodeOf,
  nodesOf,
  parse,
  walk,
  type Node,
} from "./syntax";
import type { Language } from "./src/languages";

export { type Language, languages } from "./src/languages";

export const uiFolder = "../../registry/ui/";

export interface Edit {
  readonly start: number;
  readonly end: number;
  readonly text: string;
}

export const lineStartOf = (source: string, at: number) =>
  source.lastIndexOf("\n", at) + 1;

const key = (name: string) =>
  /^[A-Za-z_$][\w$]*$/.test(name) ? name : JSON.stringify(name);

// A function prints its own letters as escapes once it has been compiled.
const written = (made: (...args: never[]) => unknown) =>
  made
    .toString()
    .replace(
      /(?<!\\)((?:\\\\)*)\\u(?:([\da-fA-F]{4})|\{([\da-fA-F]+)\})/g,
      (escape, before: string, four?: string, braced?: string) => {
        const code = Number.parseInt(four ?? braced ?? "", 16);
        return code < 0xa0 ? escape : before + String.fromCodePoint(code);
      },
    );

function literal(value: unknown, indent = ""): string {
  if (typeof value !== "object" || value === null)
    return typeof value === "function"
      ? written(value as (...args: never[]) => unknown)
      : JSON.stringify(value);
  const inner = `${indent}  `;
  const isList = Array.isArray(value);
  const parts = isList
    ? value.map((each) => literal(each, inner))
    : Object.entries(value).map(
        ([name, each]) => `${key(name)}: ${literal(each, inner)}`,
      );
  const [open, close] = isList ? ["[", "]"] : ["{ ", " }"];
  const line = `${open}${parts.join(", ")}${close}`;
  if (line.length + indent.length <= 72 && !line.includes("\n")) return line;
  const [first, last] = isList ? ["[", "]"] : ["{", "}"];
  return `${first}\n${parts.map((part) => `${inner}${part},\n`).join("")}${indent}${last}`;
}

export function dedent(text: string): string {
  const lines = text.replace(/^(?:[ \t]*\n)+|\s+$/g, "").split("\n");
  const depth = Math.min(
    ...lines
      .filter((line) => line.trim() !== "")
      .map((line) => /^ */.exec(line)![0].length),
  );
  return lines
    .map((line) => line.slice(depth))
    .filter(
      (line, index) =>
        line.trim() !== "" || !/^$|[({]$/.test(lines[index - 1]?.trim() ?? ""),
    )
    .join("\n");
}

export function names(node: Node): ReadonlySet<string> {
  const found = new Set<string>();
  for (const each of namesIn(node)) found.add(nameOf(each));
  return found;
}

export function namesIn(node: Node): readonly Node[] {
  const found: Node[] = [];
  walk(node, (each, parent) => {
    if (each.type !== "Identifier" && each.type !== "JSXIdentifier") return;
    const isOnlyAName =
      parent?.type === "JSXAttribute" ||
      (parent?.type === "MemberExpression" &&
        parent["property"] === each &&
        parent["computed"] !== true) ||
      (parent?.type === "Property" &&
        parent["key"] === each &&
        parent["shorthand"] !== true);
    if (!isOnlyAName) found.push(each);
  });
  return found;
}

// The type a constant is given is used by it, not declared.
export function declared(statement: Node): readonly string[] {
  const node = declarationOf(statement);
  if (node.type !== "VariableDeclaration") return [nameOf(node["id"])];
  return nodesOf(node["declarations"]).flatMap((each) => {
    const target = nodeOf(each["id"]);
    return target === undefined
      ? []
      : [...names({ ...target, typeAnnotation: undefined })];
  });
}

export const isCallOf = (node: Node | undefined, name: string) =>
  node?.type === "CallExpression" && nameOf(node["callee"]) === name;

export const initOf = (statement: Node) =>
  nodeOf(nodesOf(declarationOf(statement)["declarations"])[0]?.["init"]);

interface Resolved {
  readonly node: Node;
  readonly value: unknown;
}

// Of a text or a list only what it holds; its methods stay in the code, behind the value written out.
const held = (value: unknown, name: string): unknown =>
  value !== null &&
  value !== undefined &&
  Object.prototype.hasOwnProperty.call(value, name)
    ? (value as Readonly<Record<string, unknown>>)[name]
    : undefined;

// Follows `t.rows[0].title` as far as it is known before the page runs.
function resolve(chain: readonly Node[], texts: unknown): Resolved | undefined {
  let result: Resolved | undefined;
  let value = texts;
  for (const node of chain) {
    if (node.type === "CallExpression") {
      const given = nodesOf(node["arguments"]);
      if (
        typeof value !== "function" ||
        given.some((each) => each.type !== "Literal")
      )
        break;
      value = (value as (...args: unknown[]) => unknown)(
        ...given.map((each) => each["value"]),
      );
    } else {
      const property = nodeOf(node["property"]);
      if (node["computed"] === true && property?.type !== "Literal") break;
      value = held(value, nameOf(property));
    }
    if (value === undefined) break;
    result = { node, value };
  }
  return result;
}

// `(count) => `${count} min`` called with `items.length` is `${items.length} min`.
function calledText(
  call: Node,
  made: string,
  source: string,
  texts: unknown,
): string | undefined {
  const [statement] = parse("text.ts", `(${made});`);
  let body = nodeOf(statement?.["expression"]);
  if (body?.type === "ParenthesizedExpression")
    body = nodeOf(body["expression"]);
  const result = nodeOf(body?.["body"]);
  if (
    body?.type !== "ArrowFunctionExpression" ||
    result === undefined ||
    result.type === "BlockStatement"
  )
    return undefined;
  const given = nodesOf(call["arguments"]).map((each) =>
    edited(source, each, textEdits(each, texts, source)),
  );
  const parameters = nodesOf(body["params"]).map(nameOf);
  const edits: Edit[] = [];
  walk(result, (node, parent) => {
    const value = given[parameters.indexOf(nameOf(node))];
    if (node.type !== "Identifier" || value === undefined) return;
    edits.push({
      start: node.start,
      end: node.end,
      text:
        parent?.type === "TemplateLiteral" || /^[\w$.]+$/.test(value)
          ? value
          : `(${value})`,
    });
  });
  return edited(`(${made});`, result, edits);
}

// Of two ways that a language chooses between, the code in that language has one.
function knownBranch(
  node: Node,
  texts: unknown,
  source: string,
): Node | undefined {
  const test = nodeOf(node["test"]);
  if (node.type !== "ConditionalExpression" || test === undefined)
    return undefined;
  const answer = edited(source, test, textEdits(test, texts, source));
  return answer === "true"
    ? nodeOf(node["consequent"])
    : answer === "false"
      ? nodeOf(node["alternate"])
      : undefined;
}

// Nothing depends on a text that is written out, so it leaves the list of a hook.
function dependencyEdit(
  node: Node,
  list: Node | undefined,
  call: Node | undefined,
): Edit | undefined {
  if (
    list?.type !== "ArrayExpression" ||
    !/^use[A-Z]/.test(nameOf(call?.["callee"])) ||
    nodesOf(call?.["arguments"])[1] !== list
  )
    return undefined;
  const all = nodesOf(list["elements"]);
  const at = all.indexOf(node);
  return {
    start: all[at - 1]?.end ?? node.start,
    end: at === 0 ? (all[1]?.start ?? node.end) : node.end,
    text: "",
  };
}

// With the source a text that takes values is written out where it is called, too.
export function textEdits(
  root: Node,
  texts: unknown,
  source?: string,
): readonly Edit[] {
  const edits: Edit[] = [];
  const visit = (node: Node, above: readonly Node[]) => {
    const branch =
      source === undefined ? undefined : knownBranch(node, texts, source);
    if (source !== undefined && branch !== undefined) {
      edits.push({
        start: node.start,
        end: node.end,
        text: edited(source, branch, textEdits(branch, texts, source)),
      });
      return;
    }
    if (node.type === "Identifier" && nameOf(node) === "t") {
      const chain: Node[] = [];
      let inner = node;
      for (const outer of above) {
        const follows =
          (outer.type === "MemberExpression" && outer["object"] === inner) ||
          (outer.type === "CallExpression" && outer["callee"] === inner);
        if (!follows) break;
        chain.push(outer);
        inner = outer;
      }
      const found = resolve(chain, texts);
      if (found === undefined) return;
      const parent = above[above.indexOf(found.node) + 1];
      const holder = above[above.indexOf(found.node) + 2];
      const { value } = found;
      const dependency = dependencyEdit(found.node, parent, holder);
      if (dependency !== undefined && typeof value !== "function") {
        edits.push(dependency);
        return;
      }
      if (
        source !== undefined &&
        typeof value === "function" &&
        parent?.type === "CallExpression"
      ) {
        const text = calledText(
          parent,
          written(value as (...args: never[]) => unknown),
          source,
          texts,
        );
        if (text !== undefined) {
          edits.push({ start: parent.start, end: parent.end, text });
          return;
        }
      }
      if (
        typeof value === "string" &&
        parent?.type === "JSXExpressionContainer"
      ) {
        const isAttribute = holder?.type === "JSXAttribute";
        const isPlain = isAttribute
          ? !/["\\\n]/.test(value)
          : !/[{}<>\n]|^\s|\s$/.test(value);
        if (isPlain) {
          edits.push({
            start: parent.start,
            end: parent.end,
            text: isAttribute ? `"${value}"` : value,
          });
          return;
        }
      }
      // `t.prices[0]!` is a number once it is written out, and nothing to assert.
      const whole =
        parent?.type === "TSNonNullExpression" ? parent : found.node;
      edits.push({
        start: whole.start,
        end: whole.end,
        text:
          typeof value === "number" && parent?.type === "MemberExpression"
            ? `(${value})`
            : literal(value),
      });
      return;
    }
    for (const [name, value] of Object.entries(node)) {
      if (name === "type") continue;
      for (const child of nodesOf(value)) visit(child, [node, ...above]);
    }
  };
  visit(root, []);
  return edits;
}

export function edited(
  source: string,
  range: { readonly start: number; readonly end: number },
  edits: readonly Edit[],
): string {
  let text = "";
  let from = range.start;
  for (const edit of [...edits].sort((a, b) => a.start - b.start)) {
    if (edit.start < from || edit.end > range.end) continue;
    text += source.slice(from, edit.start) + edit.text;
    from = edit.end;
  }
  return text + source.slice(from, range.end);
}

export function importLines(
  imports: readonly Node[],
  used: ReadonlySet<string>,
): readonly string[] {
  return imports.flatMap((statement) => {
    const from = String(nodeOf(statement["source"])?.["value"]);
    if (from.startsWith("../src/")) return [];
    if (nodesOf(statement["specifiers"]).length === 0)
      return [`import "${from.replace(uiFolder, "./ui/")}";`];
    const wanted = nodesOf(statement["specifiers"]).filter((each) =>
      used.has(nameOf(each["local"])),
    );
    if (wanted.length === 0) return [];
    const inBraces = wanted
      .filter((each) => each.type === "ImportSpecifier")
      .map((each) => {
        const isType =
          each["importKind"] === "type" || statement["importKind"] === "type";
        const [imported, local] = [
          nameOf(each["imported"]),
          nameOf(each["local"]),
        ];
        return `${isType ? "type " : ""}${imported === local ? local : `${imported} as ${local}`}`;
      });
    const whole = wanted
      .filter((each) => each.type !== "ImportSpecifier")
      .map((each) =>
        each.type === "ImportNamespaceSpecifier"
          ? `* as ${nameOf(each["local"])}`
          : nameOf(each["local"]),
      );
    const target = from.replace(uiFolder, "./ui/");
    const short = `{ ${inBraces.join(", ")} }`;
    const braces =
      inBraces.length === 0
        ? []
        : [
            short.length + target.length > 60
              ? `{\n${inBraces.map((each) => `  ${each},\n`).join("")}}`
              : short,
          ];
    return [`import ${[...whole, ...braces].join(", ")} from "${target}";`];
  });
}

// What a file exports by default, worked out without the rest of the page. Types are all it may import.
export async function defaultOf(
  file: string,
  source: string,
): Promise<Readonly<Record<string, unknown>>> {
  const { code } = await transformWithOxc(source, file);
  const module = (await import(
    `data:text/javascript,${encodeURIComponent(code)}`
  )) as { readonly default: Readonly<Record<string, unknown>> };
  return module.default;
}

export async function textsOf(
  file: string,
  source: string,
  statements: readonly Node[],
): Promise<Readonly<Record<string, unknown>>> {
  for (const statement of statements) {
    const call = initOf(statement);
    const given = isCallOf(call, "defineTexts")
      ? nodesOf(call?.["arguments"])[0]
      : undefined;
    if (given === undefined) continue;
    return defaultOf(
      file.replace(/\.tsx$/, ".texts.ts"),
      `export default (${source.slice(given.start, given.end)});`,
    );
  }
  return {};
}

// The source as if it had been written in one language only.
export async function withTextsWritten(
  file: string,
  source: string,
  language: Language,
): Promise<string> {
  const statements = parse(file, source);
  const texts = await textsOf(file, source, statements);
  return edited(
    source,
    { start: 0, end: source.length },
    statements.flatMap((each) => textEdits(each, texts[language])),
  );
}
