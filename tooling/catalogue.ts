import type { PassedOn, PropEntry } from "../preview/src/part-entry";
import { partsReader } from "../preview/part-props";
import { baseUiAddress, baseUiProps } from "./base-ui";
import { formerFiles } from "./former-names";
import { importsOf } from "./registry-contracts";
import type { RegistryItem } from "./registry-items";
import type { ScreenSource } from "./screens";

export interface PartNote {
  readonly use: string;
  readonly not?: string;
  // Parts that stand on the page of this one and are chosen with it.
  readonly with?: readonly string[];
  // For a hook, whose use does not show in an element of the demo.
  readonly sample?: string;
}

export interface Prop {
  readonly name: string;
  readonly required: boolean;
  readonly note?: string;
  readonly type: string;
}

export interface PartExport {
  readonly name: string;
  readonly props: readonly Prop[];
  readonly rest?: string;
  // Those of Base UI one reaches for first.
  readonly inherited?: readonly PropEntry[];
}

export interface CataloguePart {
  readonly name: string;
  readonly title: string;
  readonly group: string;
  readonly use: string;
  readonly not?: string;
  readonly command: string;
  readonly files: readonly string[];
  readonly packages: readonly string[];
  readonly needs: readonly string[];
  readonly components: readonly PartExport[];
  readonly others: readonly string[];
  readonly types: Readonly<Record<string, string>>;
  readonly sample?: string;
  readonly basis?: PassedOn;
}

function matching(source: string, open: number): number {
  const pairs: Readonly<Record<string, string>> = {
    "(": ")",
    "{": "}",
    "<": ">",
  };
  const opener = source[open] ?? "";
  const closer = pairs[opener];
  let depth = 0;
  for (let index = open; index < source.length; index++) {
    const char = source[index];
    if (char === "=" && source[index + 1] === ">") index++;
    else if (char === opener) depth++;
    else if (char === closer && --depth === 0) return index;
  }
  return -1;
}

function topLevelParts(text: string, separator: string): readonly string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let index = 0; index < text.length; index++) {
    const char = text[index] ?? "";
    if (char === "=" && text[index + 1] === ">") index++;
    else if ("({<[".includes(char)) depth++;
    else if (")}>]".includes(char)) depth--;
    else if (char === separator && depth === 0) {
      parts.push(text.slice(start, index));
      start = index + 1;
    }
  }
  parts.push(text.slice(start));
  return parts.map((part) => part.trim()).filter((part) => part !== "");
}

const oneLine = (text: string) => text.replace(/\s+/g, " ").trim();
const withoutComments = (text: string) =>
  text.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");

export function membersOf(block: string): readonly Prop[] {
  return topLevelParts(withoutComments(block), ";").flatMap((member) => {
    const match = /^(?:readonly\s+)?["']?([\w-]+)["']?(\?)?:\s*([\s\S]+)$/.exec(
      member,
    );
    return match === null
      ? []
      : [
          {
            name: match[1] ?? "",
            required: match[2] === undefined,
            type: oneLine(match[3] ?? "").replace(/^\| /, ""),
          },
        ];
  });
}

interface Shape {
  readonly props: readonly Prop[];
  readonly rest?: string;
}

const argumentsOf = (piece: string): readonly string[] => {
  const open = piece.indexOf("<");
  return open < 0
    ? []
    : topLevelParts(piece.slice(open + 1, matching(piece, open)), ",");
};

const parameterNames = (list: string) =>
  list === ""
    ? []
    : topLevelParts(list.slice(1, -1), ",").map(
        (each) => /^\w+/.exec(each)?.[0] ?? "",
      );

function filledIn(
  shape: Shape | undefined,
  names: readonly string[],
  values: readonly string[],
): Shape | undefined {
  if (shape?.rest === undefined) return shape;
  const rest = names.reduce(
    (text, name, index) =>
      values[index] === undefined
        ? text
        : text.replace(new RegExp(`\\b${name}\\b`, "g"), values[index]),
    shape.rest,
  );
  return { props: shape.props, rest };
}

interface Place {
  readonly source: string;
  readonly siblings: ReadonlyMap<string, string>;
}

const importedName = (name: string, source: string) =>
  [
    ...source.matchAll(/import (?:type )?\{([^}]*)\} from "\.\/([\w-]+)"/g),
  ].find((match) => new RegExp(`\\b${name}\\b`).test(match[1] ?? ""))?.[2];

function importedFrom(
  name: string,
  { source, siblings }: Place,
): string | undefined {
  const file = importedName(name, source);
  // The props of part.ts are only an element with `render`, which the words say.
  return file === "part"
    ? undefined
    : (siblings.get(`${file}.tsx`) ?? siblings.get(`${file}.ts`));
}

function endOfStatement(source: string, from: number): number {
  let depth = 0;
  for (let index = from; index < source.length; index++) {
    const char = source[index] ?? "";
    if (char === "=" && source[index + 1] === ">") index++;
    else if ("({<[".includes(char)) depth++;
    else if (")}>]".includes(char)) depth--;
    else if (char === ";" && depth === 0) return index;
  }
  return source.length;
}

function importedDeclaration(
  name: string,
  place: Place,
  seen: number,
): Shape | undefined {
  const sibling = importedFrom(name, place);
  return sibling === undefined
    ? undefined
    : declarationOf(name, { ...place, source: sibling }, seen);
}

// One of several shapes: a prop that only some of them take can be left out.
function eitherOf(shapes: readonly Shape[]): readonly Prop[] {
  const names = new Set(
    shapes.flatMap(({ props }) => props.map(({ name }) => name)),
  );
  return [...names].flatMap((name): Prop[] => {
    const all = shapes.map(({ props }) =>
      props.find((prop) => prop.name === name),
    );
    const taken = all.filter(
      (prop) => prop !== undefined && prop.type !== "undefined",
    );
    const [first] = taken;
    if (first === undefined) return [];
    const types = new Set(
      taken.flatMap((prop) => topLevelParts(prop?.type ?? "", "|")),
    );
    types.delete("undefined");
    if (types.delete("true") && types.delete("false")) types.add("boolean");
    return [
      {
        ...first,
        type: [...types].join(" | "),
        required: all.every((prop) => prop?.required === true),
      },
    ];
  });
}

function shapeOfType(type: string, place: Place, seen: number): Shape {
  const props: Prop[] = [];
  const rest: string[] = [];
  const forms = topLevelParts(type, "|");
  if (forms.length > 1) {
    const shapes = forms.map((each) => shapeOfType(each, place, seen + 1));
    const others = shapes.flatMap((shape) => shape.rest ?? []);
    return {
      props: eitherOf(shapes),
      ...(others.length > 0 && { rest: others.join(" & ") }),
    };
  }
  for (const whole of topLevelParts(type, "&")) {
    const omit = /^Omit<\s*(\w+Props),([^>]*)>$/.exec(whole);
    const piece = omit?.[1] ?? whole;
    const left = new Set(
      [...(omit?.[2] ?? "").matchAll(/"([^"]+)"/g)].map((match) => match[1]),
    );
    if (piece.startsWith("{")) {
      props.push(...membersOf(piece.slice(1, matching(piece, 0))));
      continue;
    }
    if (piece.startsWith("(")) {
      const choices = topLevelParts(piece.slice(1, matching(piece, 0)), "|");
      const shapes = choices.map((each) => shapeOfType(each, place, seen + 1));
      if (
        choices.length > 1 &&
        shapes.every(({ rest }) => rest === undefined)
      ) {
        props.push(...eitherOf(shapes));
        continue;
      }
    }
    const name = /^[A-Z]\w*/.exec(piece)?.[0];
    const declared =
      name === undefined || seen > 3
        ? undefined
        : (declarationOf(name, place, seen + 1, argumentsOf(piece)) ??
          importedDeclaration(name, place, seen + 1));
    if (declared === undefined) rest.push(oneLine(whole));
    else {
      props.push(...declared.props.filter((prop) => !left.has(prop.name)));
      if (declared.rest !== undefined) rest.push(declared.rest);
    }
  }
  return rest.length === 0 ? { props } : { props, rest: rest.join(" & ") };
}

function declarationOf(
  name: string,
  place: Place,
  seen = 0,
  values: readonly string[] = [],
): Shape | undefined {
  const { source } = place;
  const asInterface = new RegExp(
    `interface ${name}\\b(?:<[^{]*?>)?\\s*(?:extends\\s+([^{]+?))?\\s*\\{`,
  ).exec(source);
  if (asInterface !== null) {
    const open = asInterface.index + asInterface[0].length - 1;
    const own = membersOf(source.slice(open + 1, matching(source, open)));
    const base =
      asInterface[1] === undefined
        ? undefined
        : shapeOfType(
            topLevelParts(asInterface[1], ",").join(" & "),
            place,
            seen,
          );
    const rest = base?.rest;
    const props = [...own, ...(base?.props ?? [])];
    return rest === undefined ? { props } : { props, rest };
  }
  const asAlias = new RegExp(`^(?:export )?type ${name}\\b`, "m").exec(source);
  if (asAlias === null) return undefined;
  const after = asAlias.index + asAlias[0].length;
  const listEnd = source[after] === "<" ? matching(source, after) + 1 : after;
  const from = source.indexOf("=", listEnd) + 1;
  const end = endOfStatement(source, from);
  return filledIn(
    shapeOfType(source.slice(from, end), place, seen),
    parameterNames(source.slice(after, listEnd)),
    values,
  );
}

function signatureAt(source: string, start: number): string {
  const close = matching(source, source.indexOf("(", start));
  const result = /^:\s*/.exec(source.slice(close + 1));
  if (result === null) return oneLine(source.slice(start, close + 1));
  const type = close + 1 + result[0].length;
  const end =
    source[type] === "{"
      ? matching(source, type) + 1
      : source.indexOf(" {", type);
  return oneLine(withoutComments(source.slice(start, end)));
}

export function exportsOf(
  original: string,
  siblings: ReadonlyMap<string, string> = new Map(),
  item = "",
): {
  readonly components: readonly PartExport[];
  readonly others: readonly string[];
  readonly types: Readonly<Record<string, string>>;
} {
  const source = [
    ...original.matchAll(/(\w+) as (\w+)[^}]*\} from "@base-ui/g),
  ].reduce(
    (text, match) =>
      text.replace(new RegExp(`\\b${match[2]}\\b`, "g"), match[1] ?? ""),
    original,
  );
  const place = { source, siblings };
  const components: PartExport[] = [];
  const others: string[] = [];
  for (const match of source.matchAll(
    /^export (?:async )?(function|const|class) (\w+)(?: extends Component<(\w+))?/gm,
  )) {
    const name = match[2] ?? "";
    if (!/^[A-Z]/.test(name)) {
      others.push(
        match[1] === "function"
          ? signatureAt(source, source.indexOf(name, match.index))
          : name,
      );
      continue;
    }
    if (match[1] === "class") {
      components.push({ name, ...shapeOfType(match[3] ?? "", place, 0) });
      continue;
    }
    if (match[1] === "const") {
      if (/^[A-Z][a-z]/.test(name)) components.push({ name, props: [] });
      continue;
    }
    const open = source.indexOf("(", match.index);
    const close = matching(source, open);
    // One of several signatures; the function itself comes after them.
    if (/^(?::[^;{]*)?;/.test(source.slice(close + 1))) continue;
    const parameters = source.slice(open + 1, close);
    const first = topLevelParts(parameters, ",")[0] ?? "";
    const colon = first.startsWith("{")
      ? matching(first, 0) + 1
      : first.indexOf(":");
    const annotation = colon < 0 ? "" : first.slice(colon).replace(/^:\s*/, "");
    components.push({
      name,
      ...(annotation === ""
        ? { props: [] }
        : shapeOfType(annotation, place, 0)),
    });
  }
  for (const [, list, file] of source.matchAll(
    /^export \{([^}]*)\} from "\.\/([\w-]+)"/gm,
  )) {
    const sibling = siblings.get(`${file}.tsx`) ?? siblings.get(`${file}.ts`);
    if (sibling === undefined || file === item) continue;
    const from = exportsOf(sibling, siblings, file).components;
    for (const [, name, renamed] of (list ?? "").matchAll(
      /(?<![\w ])\s*(?!type )(\w+)(?: as (\w+))?/g,
    )) {
      const component = from.find((each) => each.name === name);
      if (component !== undefined)
        components.push({
          ...component,
          name: renamed ?? component.name,
        });
    }
  }
  const types: Record<string, string> = {};
  const describe = (text: string) => {
    for (const [name] of text.matchAll(/\b[A-Z]\w+/g)) {
      const written = name in types ? undefined : typeText(name, place);
      if (written === undefined) continue;
      types[name] = written;
      describe(written);
    }
  };
  for (const component of components)
    for (const prop of component.props) describe(prop.type);
  return { components, others, types };
}

const typeTextLimit = 400;

function typeText(name: string, place: Place): string | undefined {
  const own = new RegExp(
    `^(?:export )?(?:type|interface) ${name}\\b`,
    "m",
  ).exec(place.source);
  if (own === null) {
    const sibling = importedFrom(name, place);
    return sibling === undefined
      ? undefined
      : typeText(name, { ...place, source: sibling });
  }
  const isInterface = own[0].includes("interface");
  const shape = isInterface ? declarationOf(name, place) : undefined;
  const from = place.source.indexOf("=", own.index) + 1;
  const text =
    shape === undefined
      ? oneLine(
          withoutComments(
            place.source.slice(from, endOfStatement(place.source, from)),
          ),
        ).replace(/^\| /, "")
      : `{ ${shape.props
          .map(
            (prop) => `${prop.name}${prop.required ? "" : "?"}: ${prop.type}`,
          )
          .join("; ")} }`;
  return text.length > typeTextLimit ? undefined : text;
}

function elementAt(source: string, start: number, name: string): string {
  let braces = 0;
  let quote = "";
  let index = start;
  for (; index < source.length; index++) {
    const char = source[index] ?? "";
    if (quote !== "") {
      if (char === quote) quote = "";
    } else if (braces === 0 && (char === '"' || char === "'")) quote = char;
    else if (char === "{") braces++;
    else if (char === "}") braces--;
    else if (char === ">" && braces === 0 && source[index - 1] !== "=") break;
  }
  if (source[index - 1] === "/") return source.slice(start, index + 1);
  const close = `</${name}>`;
  const opening = new RegExp(`<${name}(?=[\\s>/])`, "g");
  let depth = 1;
  let cursor = index + 1;
  while (depth > 0) {
    const nextClose = source.indexOf(close, cursor);
    if (nextClose < 0) return source.slice(start, index + 1);
    opening.lastIndex = cursor;
    const nextOpen = opening.exec(source);
    if (nextOpen !== null && nextOpen.index < nextClose) {
      const inner = elementAt(source, nextOpen.index, name);
      cursor = nextOpen.index + inner.length;
      continue;
    }
    depth--;
    cursor = nextClose + close.length;
  }
  return source.slice(start, cursor);
}

function dedent(text: string): string {
  const lines = text.split("\n");
  const indent = Math.min(
    ...lines
      .slice(1)
      .filter((line) => line.trim() !== "")
      .map((line) => /^\s*/.exec(line)?.[0].length ?? 0),
  );
  return Number.isFinite(indent)
    ? [lines[0], ...lines.slice(1).map((line) => line.slice(indent))].join("\n")
    : text;
}

const sampleLimit = 28;

const demoClass = /\s+className="pv-[^"]*"/g;

// The demo is the one place where a use is written down. A use that names its values reads better than one out of a loop.
export function sampleOf(
  demo: string,
  names: readonly string[],
): string | undefined {
  for (const name of names) {
    const fitting = [...demo.matchAll(new RegExp(`<${name}(?=[\\s>/])`, "g"))]
      .map((match) =>
        dedent(elementAt(demo, match.index, name)).replace(demoClass, ""),
      )
      .filter((element) => element.split("\n").length <= sampleLimit);
    const found =
      fitting.find((element) => !/\{[a-z]\w*\}/.test(element)) ?? fitting[0];
    if (found !== undefined) return found;
  }
  return undefined;
}

export interface CatalogueInput {
  readonly items: readonly RegistryItem[];
  readonly files: ReadonlyMap<string, string>;
  readonly demos: ReadonlyMap<string, string>;
  readonly notes: Readonly<Record<string, PartNote>>;
  readonly command: (...items: readonly string[]) => string;
}

export function buildCatalogue(input: CatalogueInput): {
  readonly parts: readonly CataloguePart[];
  readonly problems: readonly string[];
} {
  const problems: string[] = [];
  const former = formerFiles(input.files);
  const items = input.items.filter(({ name }) => !former.has(name));
  const { partsOf, basisOf } = partsReader(input.files);
  const read = new Map(
    [...input.files.keys()]
      .filter((file) => file.endsWith(".tsx"))
      .flatMap(partsOf)
      .map(({ name, props }) => [name, props]),
  );
  // What it says of a prop stands in the source, and so does what a type such as `Positioned["side"]` means, be it under a
  // name of its own.
  const pointsElsewhere = (type: string) =>
    type.includes('["') && !type.includes("{");
  const explained = (
    component: string,
    prop: Prop,
    types: Readonly<Record<string, string>>,
  ): Prop => {
    const known = read.get(component)?.find(({ name }) => name === prop.name);
    const isNamed = Object.entries(types).some(
      ([name, type]) =>
        pointsElsewhere(type) && new RegExp(`\\b${name}\\b`).test(prop.type),
    );
    return {
      ...prop,
      ...(known?.note !== undefined && { note: known.note }),
      type:
        prop.type.includes('["') || isNamed
          ? (known?.type ?? prop.type)
          : prop.type,
    };
  };
  const readable = (
    types: Readonly<Record<string, string>>,
    components: readonly { readonly name: string }[],
  ) =>
    Object.fromEntries(
      Object.entries(types).flatMap(([name, type]) => {
        if (!pointsElsewhere(type)) return [[name, type]];
        const meant = components
          .flatMap((each) => read.get(each.name) ?? [])
          .find(({ shapes }) => shapes?.[name] !== undefined)?.shapes?.[name];
        return meant === undefined ? [] : [[name, meant]];
      }),
    );
  const owner = new Map<string, string>();
  const shapes = new Map<string, ReturnType<typeof exportsOf>>();
  for (const item of items) {
    const code = item.files
      ?.map((file) => file.path.replace(/^.*\//, ""))
      .find((file) => /\.tsx?$/.test(file));
    if (code === undefined) continue;
    const shape = exportsOf(input.files.get(code) ?? "", input.files);
    shapes.set(item.name, shape);
    for (const component of shape.components)
      owner.set(component.name, item.name);
  }

  const parts = items.flatMap((item): readonly CataloguePart[] => {
    const own = shapes.get(item.name);
    const note = input.notes[item.name];
    const demo = input.demos.get(item.name);
    if (own === undefined) return [];
    const guests = note?.with ?? [];
    const members = [...guests, item.name];
    const all = members.flatMap((name) => shapes.get(name) ?? []);
    const shape = {
      components: all.flatMap(({ components }) => components),
      others: all.flatMap(({ others }) => others),
      types: Object.assign({}, ...all.map(({ types }) => types)) as Readonly<
        Record<string, string>
      >,
    };
    const together = items.filter(({ name }) => members.includes(name));
    if (note === undefined) {
      if (demo !== undefined)
        problems.push(
          `tooling/parts.ts: "${item.name}" has a demo but no note on its use`,
        );
      return [];
    }
    const element =
      demo === undefined
        ? undefined
        : sampleOf(
            demo,
            shape.components.map((component) => component.name),
          );
    const used =
      element === undefined
        ? []
        : [...new Set(element.match(/<[A-Z]\w*/g) ?? [])].map((tag) =>
            tag.slice(1),
          );
    const imports = new Map<string, string[]>();
    for (const name of used) {
      const part = owner.get(name);
      if (part !== undefined)
        imports.set(part, [...(imports.get(part) ?? []), name]);
    }
    const lucide =
      demo === undefined
        ? []
        : importsOf(demo).includes("lucide-react")
          ? (/import \{([^}]*)\} from "lucide-react"/
              .exec(demo)?.[1]
              ?.split(",")
              .map((name) => name.trim())
              .filter(
                (name) =>
                  name !== "" &&
                  new RegExp(`\\b${name}\\b`).test(element ?? ""),
              ) ?? [])
          : [];
    const sample =
      element === undefined
        ? undefined
        : [
            ...(lucide.length === 0
              ? []
              : [`import { ${lucide.join(", ")} } from "lucide-react";`]),
            ...[...imports]
              .sort(([a], [b]) => a.localeCompare(b))
              .map(
                ([part, names]) =>
                  `import { ${names.sort().join(", ")} } from "./${part}";`,
              ),
            "",
            element,
          ].join("\n");
    const shown = note.sample ?? sample;
    const basis = basisOf(`${item.name}.tsx`);
    return [
      {
        name: item.name,
        title: item.title,
        group: item.categories?.[0] ?? "helper",
        use: note.use,
        ...(note.not === undefined ? {} : { not: note.not }),
        command: input.command(item.name, ...guests),
        files: together
          .flatMap(({ files = [] }) => files)
          .map((file) => file.path.replace(/^.*\//, "")),
        packages: [
          ...new Set(together.flatMap(({ dependencies = [] }) => dependencies)),
        ],
        needs: [
          ...new Set(
            together
              .flatMap(({ registryDependencies = [] }) => registryDependencies)
              .map((each) => each.replace(/^.*\//, "")),
          ),
        ].filter((each) => each !== "theme" && !members.includes(each)),
        ...shape,
        types: readable(shape.types, shape.components),
        components: shape.components.map((component) => ({
          ...component,
          props: component.props.map((prop) =>
            explained(component.name, prop, shape.types),
          ),
          inherited:
            read
              .get(component.name)
              ?.filter(({ from }) => from !== undefined) ?? [],
        })),
        ...(basis !== undefined && { basis }),
        ...(shown === undefined ? {} : { sample: shown }),
      },
    ];
  });
  for (const name of Object.keys(input.notes))
    if (!input.items.some((item) => item.name === name))
      problems.push(`tooling/parts.ts: "${name}" is not a part any more`);
  return { parts, problems };
}

const picked = (rest: string) =>
  [...rest.matchAll(/\| "(\w+)"/g)].map((match) => `\`${match[1] ?? ""}\``);

// The types behind a component in words: the element, the Base UI part or the component whose props it passes on.
export function restInWords(rest: string): string {
  const words = topLevelParts(rest, "&").map((piece) => {
    const element = /(?:Props|HTMLAttributes)<"?(\w+)"?>/.exec(piece)?.[1];
    const primitive =
      /typeof (\w+(?:\.\w+)*)/.exec(piece)?.[1] ??
      /\b(\w+(?:\.\w+)*)\.Props\b/.exec(piece)?.[1];
    if (/Pick</.test(piece)) return picked(piece).join(", ");
    if (primitive !== undefined) {
      const name = primitive.replace(/^Base/, "");
      const address = baseUiAddress(name);
      return address === undefined
        ? `the props of \`${name}\``
        : `the props of Base UI [\`${name}\`](${address})`;
    }
    if (element === "HTMLDivElement") return "the props of `<div>`";
    if (element !== undefined && /^[a-z]/.test(element))
      return `the props of \`<${element}>\`${piece.includes("PartProps") ? " and `render`" : ""}`;
    return `\`${/^(?:Readonly|Omit)<\s*(\w+)/.exec(piece)?.[1] ?? /^\w+/.exec(piece)?.[0] ?? piece}\``;
  });
  return words.filter((each) => each !== "").join(", ");
}

const propLine = (prop: Prop | PropEntry) =>
  `\`${prop.name}${prop.required ? "" : "?"}: ${prop.type}\``;

export function partPage(part: CataloguePart): string {
  const lines = [
    `# ${part.name}`,
    "",
    part.use,
    ...(part.not === undefined ? [] : ["", `Not for: ${part.not}`]),
    "",
    "```sh",
    part.command,
    "```",
    "",
    `Files: ${part.files.map((file) => `\`${file}\``).join(", ")}.${
      part.needs.length === 0
        ? ""
        : ` Comes with: ${part.needs.map((each) => `\`${each}\``).join(", ")}.`
    }${
      part.packages.length === 0
        ? ""
        : ` npm: ${part.packages.map((each) => `\`${each}\``).join(", ")}.`
    }${
      part.basis === undefined
        ? ""
        : ` Built on Base UI [${part.basis.name}](${part.basis.address}).`
    }`,
  ];
  if (part.components.length > 0) {
    lines.push("", "## Components", "");
    for (const component of part.components) {
      const rest =
        component.rest === undefined
          ? ""
          : `plus ${restInWords(component.rest)}`;
      lines.push(
        `- \`${component.name}\`${rest === "" ? "" : `: ${rest}`}`,
        ...component.props.map(
          (prop) =>
            `  - ${propLine(prop)}${prop.note === undefined ? "" : `: ${prop.note}`}`,
        ),
        ...(component.inherited ?? []).map((prop) => {
          const note = baseUiProps(prop.from ?? "").get(prop.name)?.note;
          return `  - ${propLine(prop)}, from Base UI${note === undefined ? "" : `: ${note}`}`;
        }),
      );
    }
  }
  if (part.others.length > 0)
    lines.push(
      "",
      `Also exports: ${part.others.map((each) => `\`${each}\``).join(", ")}.`,
    );
  const types = Object.entries(part.types);
  if (types.length > 0) {
    lines.push("", "## Types", "");
    for (const [name, text] of types) lines.push(`- \`${name}\`: \`${text}\``);
  }
  if (part.sample !== undefined)
    lines.push("", "## Sample", "", "```tsx", part.sample, "```");
  return `${lines.join("\n")}\n`;
}

/** The screens by topic, in the order of the site. */
export const screenRows = (
  items: readonly RegistryItem[],
  sources: ReadonlyMap<string, ScreenSource>,
  topics: readonly (readonly [string, string])[],
): readonly string[] =>
  topics.flatMap(([topic, title]) =>
    items
      .filter(({ categories }) => categories?.includes(topic))
      .map(({ name }) => {
        const { use = "", states = [] } = sources.get(name) ?? {};
        return `| \`${name}\` | ${title} | ${use} | ${states.join("; ")} |`;
      }),
  );

export function cataloguePage(
  parts: readonly CataloguePart[],
  groups: Readonly<Record<string, string>>,
  screens: readonly string[],
): string {
  const lines = [
    "# Catalogue",
    "",
    "Generated from the library; do not edit. One line per part: what it is for, and what it is not for. The props, the command and a sample of a part are in `parts/<name>.md`. Whole screens made of them stand in the last table.",
  ];
  for (const [group, name] of Object.entries(groups)) {
    const members = parts.filter((part) => part.group === group);
    if (members.length === 0) continue;
    lines.push("", `## ${name}`, "");
    for (const part of members)
      lines.push(
        `- \`${part.name}\`: ${part.use}${part.not === undefined ? "" : ` Not for: ${part.not}`}`,
      );
  }
  lines.push(
    "",
    "## Screens",
    "",
    "Each is one file with sample texts and data, added by its name like a part ([take](take.md#take-a-whole-screen)). The states are those its demo shows besides.",
    "",
    "| Screen | Topic | What for | States |",
    "| --- | --- | --- | --- |",
    ...screens,
  );
  return `${lines.join("\n")}\n`;
}
