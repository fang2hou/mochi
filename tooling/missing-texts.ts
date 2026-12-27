import {
  declarationOf,
  nameOf,
  nodeOf,
  nodesOf,
  parse,
  type Node,
} from "../preview/syntax";

// The value behind its types, and the list a helper such as `perAgent({…})` takes.
function valueOf(node: Node | undefined): Node | undefined {
  if (node === undefined) return undefined;
  if (node.type === "CallExpression")
    return valueOf(nodesOf(node["arguments"])[0]);
  return /^(?:TS(?:As|Satisfies)|Parenthesized)Expression$/.test(node.type)
    ? valueOf(nodeOf(node["expression"]))
    : node;
}

type Entries = ReadonlyMap<string, Node>;

export function entriesOf(node: Node | undefined): Entries | undefined {
  const value = valueOf(node);
  return value?.type === "ObjectExpression"
    ? new Map(
        nodesOf(value["properties"]).flatMap((each) => {
          const entry = nodeOf(each["value"]);
          return entry === undefined ? [] : [[nameOf(each["key"]), entry]];
        }),
      )
    : undefined;
}

// What a file exports by default, by name.
export function exportedTexts(file: string, source: string): Entries {
  const page = parse(file, source).find(
    ({ type }) => type === "ExportDefaultDeclaration",
  );
  return entriesOf(page && declarationOf(page)) ?? new Map();
}

const isEmpty = (node: Node) => node.type === "Literal" && node["value"] === "";

// The texts of the English the further language lacks. A list, and an object with sentences as keys, is given whole.
export function missingTexts(
  path: string,
  english: Node,
  further: Node | undefined,
): readonly string[] {
  if (further === undefined) return isEmpty(english) ? [] : [path];
  const [wanted, given] = [entriesOf(english), entriesOf(further)];
  if (wanted === undefined || given === undefined) return [];
  const names = [...wanted.keys()];
  if (names.some((name) => /\s/.test(name))) return [];
  return names.flatMap((name) =>
    missingTexts(`${path}.${name}`, wanted.get(name)!, given.get(name)),
  );
}
