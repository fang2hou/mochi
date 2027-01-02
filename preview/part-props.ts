import {
  baseUiAddress,
  baseUiPage,
  baseUiProps,
  commonProps,
} from "../tooling/base-ui";
import { commonNote } from "./prop-notes";
import type { PartEntry, PassedOn, PropEntry } from "./src/part-entry";
import {
  declarationOf,
  docComment,
  nameOf,
  nodeOf,
  nodesOf,
  parse,
  walk,
  type Node,
} from "./syntax";

interface Source {
  readonly text: string;
  readonly body: readonly Node[];
}

interface Shape {
  readonly props: ReadonlyMap<string, PropEntry>;
  // What else it takes, each with the props left out of it.
  readonly also: ReadonlyMap<string, ReadonlySet<string>>;
}

interface Place {
  readonly file: string;
  readonly node: Node;
}

const ofBaseUi = "Base UI ";
const baseUiName = (name: string) =>
  name.startsWith(ofBaseUi) ? name.slice(ofBaseUi.length) : undefined;
const passedOn = (name: string): PassedOn => {
  const from = baseUiName(name);
  const address = from && baseUiAddress(from);
  return { name: from ?? name, ...(address && { address }) };
};
const longestMeaning = 130;
const longestOutline = 240;
const givenTo = (node: Node | undefined) =>
  nodesOf(nodeOf(node?.["typeArguments"])?.["params"]);
const alsoOne = (name: string) => new Map([[name, new Set<string>()]]);

const wrappers = new Set(["Readonly", "Styled", "Part", "Partial", "Required"]);
const oneLine = (text: string) =>
  text
    .replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, "")
    .replace(/\s+/g, " ")
    .replace(/^\| /, "")
    .replace(/([({<]) | ([)}>])(?!=)/g, "$1$2")
    .replace(/\[ | \]/g, (bracket) => bracket.trim())
    .replace(/,(?=[)\]])/g, "")
    .trim();

// Reads the props of every exported part from the declarations, without a type checker.
export function partsReader(files: ReadonlyMap<string, string>) {
  const sources = new Map<string, Source>();
  const sourceOf = (file: string): Source | undefined => {
    const text = files.get(file);
    if (text === undefined) return undefined;
    const known = sources.get(file) ?? { text, body: parse(file, text) };
    sources.set(file, known);
    return known;
  };

  const find = (file: string, name: string): Place | undefined => {
    const body = sourceOf(file)?.body ?? [];
    for (const statement of body) {
      const node = declarationOf(statement);
      if (
        /^TS(Interface|TypeAlias)Declaration$/.test(node.type) &&
        nameOf(node["id"]) === name
      )
        return { file, node };
      if (statement.type !== "ImportDeclaration") continue;
      const from = String(nodeOf(statement["source"])?.["value"]);
      if (!from.startsWith("./")) continue;
      const imported = nodesOf(statement["specifiers"]).find(
        (each) => nameOf(each["local"]) === name,
      );
      if (imported === undefined) continue;
      const base = from.slice(2);
      const target = [`${base}.tsx`, `${base}.ts`].find((each) =>
        files.has(each),
      );
      return target === undefined
        ? undefined
        : find(target, nameOf(imported["imported"]));
    }
    return undefined;
  };

  const slice = (file: string, node: Node) =>
    oneLine(files.get(file)!.slice(node.start, node.end));

  const literalNames = (node: Node | undefined): readonly string[] => {
    const found: string[] = [];
    if (node !== undefined)
      walk(node, (each) => {
        if (each.type === "Literal") found.push(String(each["value"]));
      });
    return found;
  };

  // Dialog.Popup for BaseDialog.Popup, by the name under which Base UI has it.
  const elementName = (file: string, node: Node): string => {
    const text = slice(file, node)
      .replace(/^typeof /, "")
      .replace(/^"(.*)"$/, "<$1>")
      .replace(/\.Props$/, "")
      .replace(
        /^HTML(\w+?)Element$/,
        (_, tag: string) => `<${tag.toLowerCase()}>`,
      );
    const [local = "", ...rest] = text.split(".");
    for (const statement of sourceOf(file)?.body ?? []) {
      if (statement.type !== "ImportDeclaration") continue;
      const imported = nodesOf(statement["specifiers"]).find(
        (each) => nameOf(each["local"]) === local,
      );
      if (imported !== undefined)
        return `${
          String(nodeOf(statement["source"])?.["value"]).startsWith("@base-ui/")
            ? ofBaseUi
            : ""
        }${[nameOf(imported["imported"]), ...rest].join(".")}`;
    }
    return text;
  };

  const meantBy = (place: Place) => {
    const meant = nodeOf(place.node["typeAnnotation"]);
    const isReadonly = nameOf(meant?.["typeName"]) === "Readonly";
    return isReadonly ? givenTo(meant)[0] : meant;
  };
  const isShape = (node: Node | undefined) =>
    node === undefined ||
    /^TS(TypeLiteral|IntersectionType|ArrayType|TypeOperator)$/.test(
      node.type,
    ) ||
    /^(Partial|Record|Readonly|Omit|Pick)$/.test(nameOf(node["typeName"]));

  // `keyof typeof texts` and `keyof (typeof texts)["en"]`, by the object itself.
  const keysOf = (file: string, node: Node): string | undefined => {
    const path: string[] = [];
    walk(node, (each) => {
      if (each.type === "TSTypeQuery")
        path.unshift(...nameOf(each["exprName"]).split("."));
      if (each.type === "Literal") path.push(String(each["value"]));
    });
    const inside = (value: Node | undefined): readonly Node[] =>
      value === undefined || value.type === "ObjectExpression"
        ? nodesOf(value?.["properties"])
        : inside(nodeOf(value["expression"]));
    const named = (among: readonly Node[], key: string, name: string) =>
      among.find((each) => nameOf(each[key]) === name);
    const [object = "", ...rest] = path;
    const constants = (sourceOf(file)?.body ?? []).flatMap((each) =>
      nodesOf(declarationOf(each)["declarations"]),
    );
    const keys = rest
      .reduce(
        (among, name) => inside(nodeOf(named(among, "key", name)?.["value"])),
        inside(nodeOf(named(constants, "id", object)?.["init"])),
      )
      .map((each) => nameOf(each["key"]));
    return keys.length === 0 || keys.includes("")
      ? undefined
      : keys.map((key) => `"${key}"`).join(" | ");
  };

  // `NonNullable`, `Extract` and `Exclude`, worked out on the values they choose from.
  const chosen = (name: string, file: string, given: readonly Node[]) => {
    const [from, by] = given.map((each) => typeText(file, each).split(" | "));
    return from
      ?.filter((each) =>
        name === "NonNullable"
          ? each !== "null" && each !== "undefined"
          : by?.includes(each) === (name === "Extract"),
      )
      .join(" | ");
  };

  // A name that stands for a few values, or for the prop of another part, says less than what it stands for.
  // One too long to stand inside another type keeps its name.
  const typeText = (file: string, node: Node, most = Infinity): string => {
    if (node.type === "TSUnionType")
      return [
        ...new Set(nodesOf(node["types"]).map((each) => typeText(file, each))),
      ].join(" | ");
    if (node.type === "TSIndexedAccessType") {
      const prop = literalNames(nodeOf(node["indexType"]))[0] ?? "";
      const { props, also } = shapeOf(file, nodeOf(node["objectType"]));
      const theirs = [...also.keys()].flatMap(
        (each) => baseUiProps(baseUiName(each) ?? "").get(prop)?.type ?? [],
      );
      return props.get(prop)?.type ?? theirs[0] ?? slice(file, node);
    }
    if (node.type === "TSTypeOperator" && node["operator"] === "keyof")
      return keysOf(file, node) ?? slice(file, node);
    if (node.type === "TSTypeReference") {
      const name = nameOf(node["typeName"]);
      if (/^(NonNullable|Extract|Exclude)$/.test(name))
        return chosen(name, file, givenTo(node)) ?? slice(file, node);
      const place = find(file, name);
      const meant = place && meantBy(place);
      const isKeys = meant?.["operator"] === "keyof";
      if (place && meant && (isKeys || !isShape(meant))) {
        const text = typeText(place.file, meant);
        if (text.length <= most && !text.startsWith("keyof ")) return text;
      }
    }
    return withMeanings(file, node);
  };

  // The source of a type, with what the names in it stand for.
  const withMeanings = (file: string, node: Node): string => {
    const source = files.get(file)!;
    let text = "";
    let at = node.start;
    walk(node, (each, parent) => {
      if (
        each === node ||
        !/^TS(TypeReference|IndexedAccessType)$/.test(each.type)
      )
        return true;
      const meant = typeText(file, each, longestMeaning);
      const isOneOfMany =
        /^TS(ArrayType|TypeOperator)$/.test(parent?.type ?? "") &&
        meant.includes(" | ");
      text +=
        source.slice(at, each.start) + (isOneOfMany ? `(${meant})` : meant);
      at = each.end;
      return false;
    });
    return oneLine(text + source.slice(at, node.end)).replace(
      "(string & {})",
      "string",
    );
  };

  const outlines = new Map<Node, string>();
  const outlineOf = ({ file, node }: Place): string => {
    const known = outlines.get(node);
    if (known !== undefined) return known;
    outlines.set(node, "");
    const meant = meantBy({ file, node });
    const { props } = meant === undefined ? shapeOf(file, node) : merge([]);
    const members = [...props.values()].map(
      ({ name, type, required }) => `${name}${required ? "" : "?"}: ${type}`,
    );
    const whole =
      meant === undefined
        ? `{${members.join("; ")}}`
        : typeText(file, meant).replace(/\breadonly /g, "");
    const text =
      whole.length <= longestOutline || props.size === 0
        ? whole
        : `{${members.map((each) => each.replace(/:.*/s, "")).join(", ")}}`;
    outlines.set(node, text);
    return text;
  };

  // What is behind the names of our own that are left in a type.
  const shapesIn = (file: string, type: Node, text: string) => {
    const shapes: Record<string, string> = {};
    walk(type, (each) => {
      const name = nameOf(each["typeName"]);
      const place = name === "" ? undefined : find(file, name);
      if (place && new RegExp(`\\b${name}\\b`).test(text))
        shapes[name] = outlineOf(place);
    });
    return Object.keys(shapes).length === 0 ? {} : { shapes };
  };

  const merge = (shapes: readonly Shape[]): Shape => ({
    props: new Map(shapes.flatMap((shape) => [...shape.props])),
    also: new Map(shapes.flatMap((shape) => [...shape.also])),
  });

  const noteAt = (file: string, node: Node) => {
    const note = docComment(files.get(file)!, node.start);
    return note === undefined ? {} : { note };
  };

  const membersOf = (file: string, members: readonly Node[]): Shape => ({
    props: new Map(
      members
        .filter((each) => each.type === "TSPropertySignature")
        .map((each) => {
          const name = nameOf(each["key"]);
          const type = nodeOf(
            nodeOf(each["typeAnnotation"])?.["typeAnnotation"],
          );
          const text = type === undefined ? "" : typeText(file, type);
          return [
            name,
            {
              name,
              type: text,
              required: each["optional"] !== true,
              ...(type && shapesIn(file, type, text)),
              ...noteAt(file, each),
            },
          ];
        }),
    ),
    also: new Map(),
  });

  const shapeOf = (file: string, node: Node | undefined): Shape => {
    if (node === undefined) return merge([]);
    if (node.type === "TSTypeLiteral")
      return membersOf(file, nodesOf(node["members"]));
    if (node.type === "TSIntersectionType")
      return merge(nodesOf(node["types"]).map((each) => shapeOf(file, each)));
    // One of several forms: a prop that only some of them take can be left out.
    if (node.type === "TSUnionType") {
      const shapes = nodesOf(node["types"]).map((each) => shapeOf(file, each));
      const whole = merge(
        shapes.map(({ props, also }) => ({
          props: new Map(
            [...props].filter(([, { type }]) => type !== "undefined"),
          ),
          also,
        })),
      );
      const isInAll = (name: string) =>
        shapes.every(({ props }) => props.get(name)?.required === true);
      return {
        ...whole,
        props: new Map(
          [...whole.props].map(([name, prop]) => [
            name,
            { ...prop, required: isInAll(name) },
          ]),
        ),
      };
    }
    if (node.type === "TSParenthesizedType")
      return shapeOf(file, nodeOf(node["typeAnnotation"]));
    if (node.type === "TSInterfaceDeclaration")
      return merge([
        ...nodesOf(node["extends"]).map((each) => shapeOf(file, each)),
        membersOf(file, nodesOf(nodeOf(node["body"])?.["body"])),
      ]);
    if (node.type !== "TSTypeReference" && node.type !== "TSInterfaceHeritage")
      return merge([]);
    const name = nameOf(node["typeName"] ?? node["expression"]).replace(
      /^React\./,
      "",
    );
    const given = givenTo(node);
    if (wrappers.has(name)) {
      const inner: Shape =
        given[0]?.type === "TSTypeQuery"
          ? { props: new Map(), also: alsoOne(elementName(file, given[0])) }
          : shapeOf(file, given[0]);
      // `Styled` or `Part` of a file adds props of its own.
      const own = find(file, name);
      const added = nodesOf(
        nodeOf(own?.node["typeAnnotation"])?.["types"],
      ).filter(({ type }) => type === "TSTypeLiteral");
      return own === undefined
        ? inner
        : merge([inner, ...added.map((each) => shapeOf(own.file, each))]);
    }
    if (name === "Omit" || name === "Pick") {
      const whole = shapeOf(file, given[0]);
      const listed = new Set(literalNames(given[1]));
      const keeps = (prop: string) => listed.has(prop) === (name === "Pick");
      const props = new Map([...whole.props].filter(([prop]) => keeps(prop)));
      if (name === "Omit")
        return {
          props,
          also: new Map(
            [...whole.also].map(([each, left]) => [
              each,
              new Set([...left, ...listed]),
            ]),
          ),
        };
      const [from] = whole.also.keys();
      for (const prop of listed)
        if (from !== undefined && !props.has(prop))
          props.set(prop, {
            name: prop,
            type:
              baseUiProps(baseUiName(from) ?? "").get(prop)?.type ??
              `${from}["${prop}"]`,
            required: false,
          });
      return { props, also: new Map() };
    }
    if (/^(ComponentProps|PartProps|HTMLAttributes)$/.test(name))
      return {
        props: new Map(),
        also: new Map(
          given
            .slice(0, 1)
            .map((each) => elementName(file, each))
            .filter((each) => each !== "T")
            .map((each) => [each, new Set()]),
        ),
      };
    const place = find(file, name);
    if (place === undefined && name.endsWith(".Props"))
      return {
        props: new Map(),
        also: alsoOne(
          elementName(file, nodeOf(node["typeName"] ?? node["expression"])!),
        ),
      };
    if (place === undefined) return merge([]);
    return shapeOf(
      place.file,
      place.node.type === "TSTypeAliasDeclaration"
        ? nodeOf(place.node["typeAnnotation"])
        : place.node,
    );
  };

  const inherited = ({ props, also }: Shape): readonly PropEntry[] => {
    const theirs = [...also].flatMap(([name, left]) => {
      const from = baseUiName(name);
      return from === undefined
        ? []
        : commonProps(from, (prop) => props.has(prop) || left.has(prop)).map(
            (prop) => ({ ...prop, from }),
          );
    });
    const isTold =
      props.has("onValueChange") ||
      theirs.some(({ name }) => name === "onValueChange");
    return theirs.map((prop) => ({ ...prop, note: commonNote(prop, isTold) }));
  };

  const partNamed = (file: string, name: string): PartEntry | undefined => {
    for (const statement of sourceOf(file)?.body ?? []) {
      const from = String(nodeOf(statement["source"])?.["value"]);
      const imported = nodesOf(statement["specifiers"]).find(
        (each) => nameOf(each["local"]) === name,
      );
      if (imported !== undefined && from.startsWith("./"))
        return ownParts(`${from.slice(2)}.tsx`).find(
          (each) => each.name === nameOf(imported["imported"]),
        );
    }
    return ownParts(file).find((each) => each.name === name);
  };

  const ownParts = (file: string): readonly PartEntry[] =>
    (sourceOf(file)?.body ?? []).flatMap((statement): readonly PartEntry[] => {
      const node = declarationOf(statement);
      const constant = nodesOf(node["declarations"])[0];
      const value = nodeOf(constant?.["init"]);
      const name = nameOf((constant ?? node)["id"]);
      const made = value?.type === "ArrowFunctionExpression" ? value : node;
      if (
        statement.type === "ExportNamedDeclaration" &&
        value?.type === "MemberExpression" &&
        /^[A-Z]/.test(name)
      )
        return [
          { name, props: [], also: [passedOn(elementName(file, value))] },
        ];
      // `CommandShortcut` is the `Shortcut` of another file.
      if (
        statement.type === "ExportNamedDeclaration" &&
        value?.type === "Identifier" &&
        /^[A-Z]/.test(name)
      ) {
        const meant = partNamed(file, nameOf(value));
        return meant === undefined ? [] : [{ ...meant, name }];
      }
      if (
        statement.type !== "ExportNamedDeclaration" ||
        !/^((Function|Class)Declaration|ArrowFunctionExpression)$/.test(
          made.type,
        ) ||
        !/^[A-Z]/.test(name)
      )
        return [];
      const parameter = nodesOf(made["params"])[0];
      const shape = shapeOf(
        file,
        made.type === "ClassDeclaration"
          ? nodesOf(nodeOf(made["superTypeArguments"])?.["params"])[0]
          : nodeOf(nodeOf(parameter?.["typeAnnotation"])?.["typeAnnotation"]),
      );
      const defaults = new Map(
        nodesOf(parameter?.["properties"]).flatMap((each) => {
          const value = nodeOf(each["value"]);
          const right = nodeOf(value?.["right"]);
          return value?.type === "AssignmentPattern" && right !== undefined
            ? [[nameOf(each["key"]), slice(file, right)] as const]
            : [];
        }),
      );
      return [
        {
          name,
          props: [...shape.props.values(), ...inherited(shape)].map((prop) => {
            const fallback = defaults.get(prop.name);
            return fallback === undefined ? prop : { ...prop, fallback };
          }),
          also: [...shape.also.keys()].map(passedOn),
        },
      ];
    });

  // What a file takes over from another stands behind its own, under the name it has here.
  const partsOf = (file: string): readonly PartEntry[] => [
    ...ownParts(file),
    ...(sourceOf(file)?.body ?? []).flatMap((statement) => {
      const from = String(nodeOf(statement["source"])?.["value"]);
      if (statement.type !== "ExportNamedDeclaration" || !from.startsWith("./"))
        return [];
      const there = partsOf(`${from.slice(2)}.tsx`);
      return nodesOf(statement["specifiers"]).flatMap((each) => {
        const part = there.find(({ name }) => name === nameOf(each["local"]));
        return part === undefined
          ? []
          : [{ ...part, name: nameOf(each["exported"]) }];
      });
    }),
  ];

  // The page of Base UI all of it rests on: the only one it imports from, whose outermost part it passes on.
  const basisOf = (file: string): PassedOn | undefined => {
    const pages = new Map(
      (sourceOf(file)?.body ?? [])
        .filter(
          (each) =>
            each.type === "ImportDeclaration" &&
            String(nodeOf(each["source"])?.["value"]).startsWith("@base-ui/"),
        )
        .flatMap((each) => nodesOf(each["specifiers"]))
        .map((each) => baseUiPage(nameOf(each["imported"])))
        .flatMap((page) => (page === undefined ? [] : [[page.address, page]])),
    );
    const [page] = pages.values();
    const isPassedOn = partsOf(file).some(({ also }) =>
      also.some(
        ({ name, address }) =>
          address?.startsWith(`${page?.address}#`) &&
          /^\w+(\.(Root|Provider))?$/.test(name),
      ),
    );
    return pages.size === 1 && isPassedOn ? page : undefined;
  };

  return { partsOf, basisOf };
}
