import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import {
  declarationOf,
  nameOf,
  nodeOf,
  nodesOf,
  parse,
  walk,
  type Node,
} from "../preview/syntax";

export interface BaseUiProp {
  readonly name: string;
  readonly type: string;
  readonly required: boolean;
  readonly note?: string;
  readonly fallback?: string;
}

interface Place {
  readonly file: string;
  readonly name: string;
}

interface Part extends Place {
  readonly folder: string;
}

const installed = join(import.meta.dirname, "../node_modules/@base-ui/react");

function keep<Value>(read: (key: string) => Value): (key: string) => Value {
  const known = new Map<string, Value>();
  return (key) => {
    if (!known.has(key)) known.set(key, read(key));
    return known.get(key)!;
  };
}

const sourceText = keep((file) => readFileSync(file, "utf8"));
const bodyOf = keep((file) => parse(file, sourceText(file)));

const fileBehind = (file: string, from: unknown) =>
  join(
    dirname(file),
    String(nodeOf(from)?.["value"]).replace(/\.js$/, ".d.ts"),
  );

function exportsOf(file: string): ReadonlyMap<string, Place> {
  return new Map(
    bodyOf(file)
      .filter((each) => nodeOf(each["source"]) !== undefined)
      .flatMap((each) =>
        nodesOf(each["specifiers"]).map((one) => [
          nameOf(one["exported"]),
          {
            file: fileBehind(file, each["source"]),
            name: nameOf(one["local"]),
          },
        ]),
      ),
  );
}

// `Dialog.Popup` and `Button`, each with the file that declares it, from the lists the package exports.
function readParts(): ReadonlyMap<string, Part> {
  const parts = new Map<string, Part>();
  for (const folder of readdirSync(installed)) {
    const index = join(installed, folder, "index.d.ts");
    if (!existsSync(index)) continue;
    for (const [name, place] of exportsOf(index))
      parts.set(name, { ...place, folder });
    const list = join(installed, folder, "index.parts.d.ts");
    if (!existsSync(list)) continue;
    const group = /export \* as (\w+) from "\.\/index\.parts/.exec(
      sourceText(index),
    )?.[1];
    if (group === undefined) continue;
    parts.set(group, { file: list, name: group, folder });
    for (const [name, place] of exportsOf(list))
      parts.set(`${group}.${name}`, { ...place, folder });
  }
  return parts;
}

let read: ReadonlyMap<string, Part> | undefined;
const allParts = () => (read ??= readParts());

// The one rule of an address: the page that the package names in the comment of its own parts, and on it the heading
// of the part. A component of one piece has its props under the heading of the whole reference.
const pageOf = keep((folder) => {
  for (const { file } of allParts().values()) {
    const [, name, address] = file.startsWith(join(installed, folder, "/"))
      ? (/Documentation: \[Base UI ([^\]]*)\]\(([^)]+)\)/.exec(
          sourceText(file),
        ) ?? [])
      : [];
    if (name !== undefined && address !== undefined) return { name, address };
  }
  return undefined;
});

// The page with the name it has there, such as `Alert Dialog`.
export function baseUiPage(name: string) {
  const part = allParts().get(name);
  return part && pageOf(part.folder);
}

export function baseUiAddress(name: string): string | undefined {
  const page = baseUiPage(name);
  const section = name.split(".")[1]?.toLowerCase() ?? "api-reference";
  return page && `${page.address}#${section}`;
}

const oneLine = (text: string) => text.replace(/\s+/g, " ").trim();

const commentBefore = (text: string, node: Node) =>
  /\/\*\*((?:(?!\*\/)[\s\S])*)\*\/\s*$/
    .exec(text.slice(0, node.start))?.[1]
    ?.replace(/^\s*\* ?/gm, "") ?? "";

// Its first sentence; the rest of a comment goes into cases.
const noteIn = (comment: string) =>
  /^.*?\.(?= |$)/.exec(
    oneLine(comment.split(/\n\s*\n|\n@|\n- /)[0] ?? ""),
  )?.[0];

interface Found {
  readonly node: Node;
  readonly file: string;
}

function find({ file, name }: Place): Found | undefined {
  for (const statement of bodyOf(file)) {
    const node = declarationOf(statement);
    if (
      /^TS(Interface|TypeAlias)Declaration$/.test(node.type) &&
      nameOf(node["id"]) === name
    )
      return { file, node };
    if (statement.type !== "ImportDeclaration") continue;
    const imported = nodesOf(statement["specifiers"]).find(
      (each) => nameOf(each["local"]) === name,
    );
    const target = fileBehind(file, statement["source"]);
    if (imported !== undefined)
      return existsSync(target)
        ? find({ file: target, name: nameOf(imported["imported"]) })
        : undefined;
  }
  return undefined;
}

// `DialogRoot.Props` is the type `Props` in the namespace beside the component.
function findProps({ file, name }: Place): Found | undefined {
  for (const statement of bodyOf(file)) {
    const node = declarationOf(statement);
    if (node.type === "TSModuleDeclaration" && nameOf(node["id"]) === name)
      for (const inner of nodesOf(nodeOf(node["body"])?.["body"])) {
        const alias = declarationOf(inner);
        if (nameOf(alias["id"]) === "Props") return { file, node: alias };
      }
    if (statement.type !== "ImportDeclaration") continue;
    const imported = nodesOf(statement["specifiers"]).find(
      (each) => nameOf(each["local"]) === name,
    );
    const target = fileBehind(file, statement["source"]);
    if (imported !== undefined && existsSync(target))
      return findProps({ file: target, name: nameOf(imported["imported"]) });
  }
  return undefined;
}

type Props = ReadonlyMap<string, BaseUiProp>;

const literalsIn = (node: Node | undefined) => {
  const found = new Set<string>();
  if (node !== undefined)
    walk(node, (each) => {
      if (each.type === "Literal") found.add(String(each["value"]));
    });
  return found;
};

const reactTypes = join(installed, "../../@types/react/index.d.ts");

// `React.ComponentProps<"input">["value"]` in the words of React.
const typeOfInput = (prop: string) =>
  ["InputHTMLAttributes", "HTMLAttributes"]
    .map((name) =>
      new RegExp(
        `interface ${name}<T>[^{]*\\{[^}]*?\\n\\s+${prop}\\?: ([^;]+?)(?: \\| undefined)?;`,
      ).exec(sourceText(reactTypes)),
    )
    .find((found) => found !== null)?.[1];

// A type as one reads it: what is worked out from a type parameter stands there with all it may be.
function typeText(
  file: string,
  type: Node,
  limits: ReadonlyMap<string, Node> = new Map(),
): string {
  const text = (node: Node) =>
    oneLine(sourceText(file).slice(node.start, node.end)).replaceAll("'", '"');
  const either = (nodes: readonly Node[]) =>
    [
      ...new Set(
        nodes.flatMap((each) => {
          const read = typeText(file, each, limits);
          return each.type === "TSFunctionType" ? [read] : read.split(" | ");
        }),
      ),
    ]
      .filter((each) => each !== "undefined" && each !== "never")
      .join(" | ");
  if (type.type === "TSUnionType") return either(nodesOf(type["types"]));
  if (type.type === "TSConditionalType")
    return either([type["trueType"], type["falseType"]].flatMap(nodesOf));
  if (type.type === "TSParenthesizedType")
    return typeText(file, nodeOf(type["typeAnnotation"])!, limits);
  if (type.type === "TSFunctionType") {
    const takes = nodesOf(type["params"]).map((each) => {
      const taken = nodeOf(nodeOf(each["typeAnnotation"])?.["typeAnnotation"]);
      return taken === undefined
        ? text(each)
        : `${nameOf(each)}: ${typeText(file, taken, limits)}`;
    });
    const gives = nodeOf(nodeOf(type["returnType"])?.["typeAnnotation"]);
    return `(${takes.join(", ")}) => ${gives === undefined ? "void" : text(gives)}`;
  }
  if (type.type === "TSIndexedAccessType") {
    const whole = text(type);
    const [, part, prop = ""] =
      /^([\w.]+)\.Props\["(\w+)"\]$/.exec(whole) ?? [];
    const input = /^React\.ComponentProps<"input">\["(\w+)"\]$/.exec(
      whole,
    )?.[1];
    const key = [...literalsIn(nodeOf(type["indexType"]))][0] ?? "";
    const owner = find({
      file,
      name: nameOf(nodeOf(type["objectType"])?.["typeName"]),
    });
    return (
      (part && baseUiProps(part).get(prop)?.type) ??
      (input && typeOfInput(input)) ??
      (owner && propsIn(owner.file, owner.node).get(key)?.type) ??
      whole
    );
  }
  const limit = limits.get(nameOf(type["typeName"]));
  if (limit !== undefined) return typeText(file, limit);
  const alias = find({ file, name: nameOf(type["typeName"]) })?.node;
  const meant = nodeOf(alias?.["typeAnnotation"]);
  if (
    meant?.type === "TSUnionType" &&
    nodesOf(meant["types"]).every((each) => each.type === "TSLiteralType")
  )
    return typeText(file, meant);
  const names = nodesOf(nodeOf(alias?.["typeParameters"])?.["params"]);
  const given = nodesOf(nodeOf(type["typeArguments"])?.["params"]);
  return meant !== undefined &&
    /^TS(Conditional|Array)Type$/.test(meant.type) &&
    names.every((each, index) => nameOf(each["name"]) === text(given[index]!))
    ? typeText(file, meant)
    : text(type);
}

const isSaid = (fallback: string | undefined) =>
  fallback !== undefined && fallback !== "undefined";

function membersOf(
  file: string,
  members: readonly Node[],
  limits: ReadonlyMap<string, Node>,
): Props {
  return new Map(
    members
      .filter((each) => each.type === "TSPropertySignature")
      .map((each) => {
        const name = nameOf(each["key"]);
        const type = nodeOf(nodeOf(each["typeAnnotation"])?.["typeAnnotation"]);
        const comment = commentBefore(sourceText(file), each);
        const note = noteIn(comment);
        const fallback = /@default (.+)/.exec(comment)?.[1]?.trim();
        return [
          name,
          {
            name,
            type: type === undefined ? "" : typeText(file, type, limits),
            required: each["optional"] !== true,
            ...(note !== undefined && { note }),
            ...(isSaid(fallback) && {
              fallback: fallback?.replaceAll("'", '"'),
            }),
          },
        ];
      }),
  );
}

function propsIn(file: string, node: Node | undefined): Props {
  if (node === undefined) return new Map();
  const limits = new Map(
    nodesOf(nodeOf(node["typeParameters"])?.["params"]).flatMap((each) => {
      const limit = nodeOf(each["constraint"]);
      return limit === undefined ? [] : [[nameOf(each["name"]), limit]];
    }),
  );
  const all = (nodes: readonly Node[]): Props =>
    new Map(nodes.flatMap((each) => [...of(each)]));
  const of = (type: Node | undefined): Props => {
    if (type === undefined) return new Map();
    if (type.type === "TSTypeLiteral")
      return membersOf(file, nodesOf(type["members"]), limits);
    if (type.type === "TSIntersectionType") return all(nodesOf(type["types"]));
    const name = nameOf(type["typeName"] ?? type["expression"]);
    const given = nodesOf(nodeOf(type["typeArguments"])?.["params"]);
    if (name === "Omit" || name === "Pick") {
      const listed = literalsIn(given[1]);
      return new Map(
        [...of(given[0])].filter(
          ([prop]) => listed.has(prop) === (name === "Pick"),
        ),
      );
    }
    const [local = "", member] = name.split(".");
    const found =
      member === "Props"
        ? findProps({ file, name: local })
        : member === undefined
          ? find({ file, name })
          : undefined;
    return found === undefined ? new Map() : propsIn(found.file, found.node);
  };
  if (node.type === "TSTypeAliasDeclaration")
    return of(nodeOf(node["typeAnnotation"]));
  return new Map([
    ...all(
      nodesOf(node["extends"]).map((each) => ({
        ...each,
        typeArguments: each["typeArguments"] ?? each["typeParameters"],
      })),
    ),
    ...membersOf(file, nodesOf(nodeOf(node["body"])?.["body"]), limits),
  ]);
}

export const baseUiProps = keep((name): Props => {
  const part = allParts().get(name);
  const found = part && existsSync(part.file) ? findProps(part) : undefined;
  if (found === undefined) return new Map();
  // `DialogRoot.ChangeEventDetails` is only to be had as `Dialog.Root.ChangeEventDetails`.
  const inside = new RegExp(`\\b${part?.name}\\.?(?=[A-Z]\\w*Details\\b)`, "g");
  return new Map(
    [...propsIn(found.file, found.node)].map(([prop, entry]) => [
      prop,
      { ...entry, type: entry.type.replace(inside, `${name}.`) },
    ]),
  );
});

// The props one reaches for first. The first state that is not ours already is enough; the docs of Base UI have the
// rest.
const states = [
  ["onCheckedChange", "checked", "defaultChecked"],
  ["onPressedChange", "pressed", "defaultPressed"],
  ["onValueChange", "value", "defaultValue"],
  ["onOpenChange", "open", "defaultOpen", "modal"],
] as const;
const besides = ["multiple", "min", "max", "step", "disabled"] as const;

export type CommonProp =
  (typeof states)[number][number] | (typeof besides)[number];

export function commonProps(
  name: string,
  isOurs: (prop: string) => boolean,
): readonly BaseUiProp[] {
  const props = baseUiProps(name);
  const [told = "", ...state] =
    states.find(([change]) => props.has(change) && !isOurs(change)) ?? [];
  // The value of an item, by which the one around it tells them apart.
  const own = states.slice(0, 3).some(([change]) => props.has(change))
    ? []
    : ["value"];
  return [...own, ...state, told, ...besides].flatMap((prop) => {
    const found = isOurs(prop) ? undefined : props.get(prop);
    return found === undefined ? [] : [found];
  });
}
