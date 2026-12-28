import { buildKit } from "./build";
import { comparePictures, type Pair } from "./compare";
import { cornersApart, smoothedOutline, squircleOutline } from "./kit/corner";
import type { WrittenSet } from "./kit/components";
import type { Drawn } from "./kit/drawn";
import { runScript } from "./kit/script";
import { openStage } from "./open-stage";
import type { SeenLayer } from "./seen";

interface Paint {
  readonly type: string;
  readonly visible?: boolean;
  readonly stops?: readonly unknown[];
}

interface FileNode {
  readonly id: number;
  readonly name: string;
  readonly type?: string;
  readonly kind?: { readonly type: string; readonly component?: number };
  /** The layer of the main component it is a copy of. */
  readonly source?: number;
  readonly corners?: {
    readonly radii: readonly number[];
    readonly smoothing: number;
  };
  /** An instance as large as its main does not say it. */
  readonly width: number;
  readonly height: number;
  readonly visible?: boolean;
  readonly transform?: readonly number[];
  readonly children?: readonly number[];
  readonly fills?: readonly Paint[];
  readonly strokes?: readonly Paint[];
  readonly is_mask?: boolean;
  readonly bound?: Readonly<Record<string, string>>;
  readonly styles?: { readonly text?: string | null };
}

const folder = "node_modules/.cache/design-kit";
/** A text is up to a pixel wider here, for its box ends on a whole one, and what follows it moves along. */
const mostApart = 0.045;
/** Of small words alone hardly anything is ground, and either engine sets them a little wider. */
const mostApartInWords = 0.08;
/** Letters half a pixel aside reach 0.2, an icon with too thick a line 0.24. */
const mostInOnePlace = 0.22;

/** Between the outline of a corner in the browser and in the file, in pixels. */
const cornerLimit = 0.5;
/** What a part may be bound to. The others are for the designer and for these to point at. */
const forParts = ["Appearance", "Size", "Parts", "Type"];

const measured = new Map<string, number>();
let worstCorner = 0;

function cornerApart(
  css: number,
  { corners, width, height }: FileNode,
  [, , realWidth, realHeight]: Drawn["seen"]["box"],
): number {
  const { radii = [], smoothing = 0 } = corners ?? {};
  // The round ones of a sheet whose other corners are square.
  const radius = Math.max(0, ...radii);
  const given = [css, realWidth, realHeight, radius, smoothing, width, height];
  const key = given.map((each) => each.toFixed(2)).join();
  const known = measured.get(key);
  if (known !== undefined) return known;
  const far = cornersApart(
    squircleOutline(css, realWidth, realHeight),
    smoothedOutline(radius, smoothing, width, height),
  );
  measured.set(key, far);
  return far;
}

const pictureOf = (component: string) => `${folder}/check-${component}.png`;

async function tool(...given: readonly string[]) {
  const child = Bun.spawn(["figcraft-cli", ...given], {
    stdout: "ignore",
    stderr: "pipe",
  });
  const faults = await new Response(child.stderr).text();
  if ((await child.exited) !== 0) throw new Error(faults);
}

/** A layer of an instance says only what is its own; the rest is that of its main. */
function whole(
  node: FileNode,
  nodes: Readonly<Record<string, FileNode>>,
): FileNode {
  const from = nodes[String(node.source ?? node.kind?.component)];
  if (from === undefined) return node;
  const { width, height, corners } = whole(from, nodes);
  return {
    ...node,
    width: node.width ?? width,
    height: node.height ?? height,
    ...(corners && { corners: node.corners ?? corners }),
  };
}

const isWordsAlone = ({
  ground,
  children,
  use,
  drawing,
  icon,
}: SeenLayer): boolean =>
  ground?.background === undefined &&
  use === undefined &&
  drawing === undefined &&
  icon === undefined &&
  children.every(isWordsAlone);

const textsIn = ({ seen, children }: Drawn): number =>
  (seen.text === undefined ? 0 : 1) +
  children.reduce((all, each) => all + textsIn(each), 0);

function compareLayers(
  drawn: Drawn,
  given: FileNode,
  nodes: Readonly<Record<string, FileNode>>,
  path: string,
  isRoot: boolean,
  textsBefore = 0,
  higher = 0,
): readonly string[] {
  const { seen } = drawn;
  const node = whole(given, nodes);
  const [x, y, width, height] = seen.box;
  const [, , , , left = 0, top = 0] = node.transform ?? [];
  const faults: string[] = [];
  const isText = seen.text !== undefined;
  const texts = textsIn(drawn);
  // A line has the height of its style, which a small control sets lower; its middle stays.
  const hugsLines = texts > 0 && (isText || seen.height === "hug") && !isRoot;
  const compare = (what: string, real: number, own: number, by = 0.75) => {
    if (Math.abs(real - own) > by)
      faults.push(
        `${path}: ${what} ${own.toFixed(1)}, really ${real.toFixed(1)}`,
      );
  };
  const more = hugsLines ? node.height - height : 0;
  // Lines have the height of their style here, and only their middle is that of the page.
  const isLetters = seen.layout?.cross === "baseline" && seen.name === "words";
  if (isLetters) {
    compare("y", y + height / 2, top + node.height / 2);
    compare("width", width, node.width, 2.5);
    return faults;
  }
  if (!isRoot) {
    compare(
      "x",
      x + (isText ? width / 2 : 0),
      left + (isText ? node.width / 2 : 0),
      1 + textsBefore,
    );
    compare(
      "y",
      y + (isText ? height / 2 : 0),
      top + (isText ? node.height / 2 : 0) - higher,
      0.75 + (hugsLines ? Math.max(0.35, Math.abs(more) / 2) : 0),
    );
  }
  compare("width", width, node.width, isText ? 1.5 : 1.1 * Math.max(1, texts));
  if (!isText) compare("height", height, node.height, hugsLines ? 4.1 : 0.75);
  const { ground } = seen;
  if (ground?.isSquircle === true && ground.radius > 0) {
    const far = cornerApart(ground.radius, node, seen.box);
    worstCorner = Math.max(worstCorner, far);
    if (far > cornerLimit)
      faults.push(
        `${path}: its corner is ${far.toFixed(2)} px from the real one`,
      );
  }
  if (seen.use !== undefined && node.kind?.type !== "instance")
    faults.push(`${path}: is no instance`);
  if (
    seen.use !== undefined ||
    seen.icon !== undefined ||
    isText ||
    seen.drawing !== undefined
  )
    return faults;
  return [
    ...faults,
    ...drawn.children.flatMap((child, index) => {
      const own = nodes[String(node.children?.[index])];
      return own === undefined
        ? [`${path}: lacks ${child.seen.name}`]
        : compareLayers(
            child,
            own,
            nodes,
            `${path}/${child.seen.name}`,
            false,
            drawn.children
              .slice(0, index)
              .reduce((all, each) => all + textsIn(each), 0),
            seen.layout?.cross === "center" ? more / 2 : 0,
          );
    }),
  ];
}

function rulesOf(
  node: FileNode,
  nodes: Readonly<Record<string, FileNode>>,
  collectionOf: ReadonlyMap<string, string>,
  path: string,
): readonly string[] {
  const strangers = Object.entries(node.bound ?? {}).flatMap(([field, id]) => {
    const collection = collectionOf.get(id);
    return collection === undefined || forParts.includes(collection)
      ? []
      : [`${path}: its ${field} is bound to ${collection} itself`];
  });
  const bound = Object.keys(node.bound ?? {});
  const isBound = (kind: "fill" | "stroke", index: number) =>
    (index === 0 && bound.includes(kind)) ||
    bound.includes(`${kind}s/${index}/color`);
  const hasBoundStops = (index: number, { stops = [] }: Paint) =>
    stops.length > 0 &&
    stops.every((_, at) => bound.includes(`fills/${index}/stops/${at}/color`));
  const loose = (["fill", "stroke"] as const).flatMap((kind) =>
    (node[`${kind}s`] ?? []).flatMap((paint, index) =>
      paint.visible === false ||
      paint.type === "image" ||
      node.is_mask === true ||
      isBound(kind, index) ||
      hasBoundStops(index, paint)
        ? []
        : [`${path}: its ${kind} is no variable`],
    ),
  );
  return [
    ...loose,
    ...strangers,
    ...(node.type === "text" && !node.styles?.text
      ? [`${path}: its text has no style`]
      : []),
    ...(node.children ?? []).flatMap((id) => {
      const child = nodes[String(id)];
      if (child === undefined) return [];
      const end = (child.transform?.[4] ?? 0) + child.width;
      return [
        ...(child.type === "text" &&
        child.visible !== false &&
        end > node.width + 1
          ? [`${path}: "${child.name}" goes over its edge`]
          : []),
        ...rulesOf(child, nodes, collectionOf, `${path}/${child.name}`),
      ];
    }),
  ];
}

const given = process.argv.slice(2);
if (given.length === 0) {
  console.error(
    "Name the parts to compare, such as `mise run design-kit:check button list`.",
  );
  process.exit(1);
}

const began = performance.now();
const since = () => `${((performance.now() - began) / 1000).toFixed(1)} s`;
const stage = await openStage();
let hasFaults = false;
try {
  const draft = `${folder}/check.figcraft`;
  const unread: string[] = [];
  const { drawn, sets } = await buildKit(
    stage,
    draft,
    given,
    undefined,
    unread,
  );
  console.log(`Read and written after ${since()}`);
  for (const fault of unread) console.log(fault);
  hasFaults ||= unread.length > 0;
  const asked = given.filter((name) => drawn.some(({ part }) => part === name));
  const own = drawn.filter(({ part }) => asked.includes(part));
  const written = own.map(({ set }) => sets.get(set.component) as WrittenSet);
  // The real part is drawn with everything a property can show, so the component shows it as well.
  const shown = written.flatMap(({ id, switches }) =>
    switches.map((name) => ({
      command: "component.editProperty",
      params: { id, name, default: true },
    })),
  );
  const answers = await runScript(
    [...shown, { command: "text.missingFonts", params: {} }],
    draft,
    draft,
  );
  const missing = JSON.stringify(answers.at(-1)?.result ?? {});
  const data = `${folder}/check.json`;
  await runScript(
    written.map(({ id, component }) => ({
      command: "file.export",
      params: {
        ids: [id],
        path: `${process.cwd()}/${pictureOf(component)}`,
        scale: 2,
        includeBoundingBox: true,
      },
    })),
    undefined,
    draft,
  );
  await tool("convert", draft, data);
  const { nodes, variables } = (await Bun.file(data).json()) as {
    readonly nodes: Readonly<Record<string, FileNode>>;
    readonly variables: {
      readonly collections: readonly {
        readonly id: string;
        readonly name: string;
      }[];
      readonly variables: readonly {
        readonly id: string;
        readonly collection: string;
      }[];
    };
  };
  const collectionNames = new Map(
    variables.collections.map(({ id, name }) => [id, name]),
  );
  const collectionOf = new Map(
    variables.variables.map(({ id, collection }) => [
      id,
      collectionNames.get(collection) ?? "",
    ]),
  );
  const comparer = await stage.blank();
  for (const part of asked) {
    await stage.show(part);
    await stage.look({ theme: "ink", isDark: false });
    const places = await stage.page.evaluate(() => window.stage.places());
    const size = await stage.page.evaluate(() => [
      document.documentElement.scrollWidth,
      document.documentElement.scrollHeight,
    ]);
    const [wide = 0, high = 0] = size;
    const step = 4000;
    const slices: string[] = [];
    for (let y = 0; y < high; y += step)
      slices.push(
        `data:image/png;base64,${(
          await stage.page.screenshot({
            fullPage: true,
            clip: { x: 0, y, width: wide, height: Math.min(step, high - y) },
          })
        ).toString("base64")}`,
      );
    for (const each of written.filter(({ component }) =>
      own.some(
        ({ part: of, set }) => of === part && set.component === component,
      ),
    )) {
      const picture = pictureOf(each.component);
      const image = `data:image/png;base64,${Buffer.from(await Bun.file(picture).arrayBuffer()).toString("base64")}`;
      const faults: string[] = [];
      const pairs: Pair[] = [];
      const words = new Set<string>();
      worstCorner = 0;
      for (const [name, { id, layer }] of each.variants) {
        const node = nodes[String(id)];
        if (node === undefined)
          throw new Error(`${each.component} lacks ${name}`);
        const label = name === "" ? each.component : name;
        if (isWordsAlone(layer.seen)) words.add(label);
        faults.push(
          ...compareLayers(layer, node, nodes, label, true),
          ...rulesOf(node, nodes, collectionOf, label),
        );
        const place = places.find(
          ({ component, variant }) =>
            component === each.component &&
            Object.entries(variant).every(([key, value]) =>
              name.split(", ").includes(`${key}=${value}`),
            ),
        );
        if (place === undefined) continue;
        const [x = 0, y = 0, width = 0, height = 0] = place.box;
        const slice = Math.floor((y - 10) / step);
        const isOnDesk = drawn
          .find(({ set }) => set.component === each.component)
          ?.variants.some((of) => of.layer === layer && of.isOnDesk);
        pairs.push({
          name: label,
          isOnDesk: isOnDesk === true,
          real: {
            picture: Math.max(0, slice),
            box: [x, y - Math.max(0, slice) * step, width, height],
          },
          drawn: {
            picture: slices.length,
            box: [
              each.variants.size > 1 ? (node.transform?.[4] ?? 0) : 0,
              each.variants.size > 1 ? (node.transform?.[5] ?? 0) : 0,
              width,
              height,
            ],
          },
        });
      }
      const { faults: apart, sheet } = await comparePictures(
        comparer,
        [...slices, image],
        pairs,
        24,
      );
      await Bun.write(picture, Buffer.from(sheet, "base64"));
      for (const { name, share, worst, lost } of apart) {
        if (lost.length > 0)
          faults.push(`${name}: lacks the colour ${lost.join(", ")}`);
        if (share > (words.has(name) ? mostApartInWords : mostApart))
          faults.push(
            `${name}: ${(share * 100).toFixed(1)} % of the picture differs`,
          );
        if (worst > mostInOnePlace)
          faults.push(
            `${name}: ${(worst * 100).toFixed(0)} % differs in one place`,
          );
      }
      hasFaults ||= faults.length > 0;
      const most = (of: "share" | "worst") =>
        `${(Math.max(...apart.map((one) => one[of])) * 100).toFixed(1)} %`;
      console.log(
        `${each.component}: ${each.variants.size} variants, ${faults.length} faults, at most ${most("share")} apart and ${most("worst")} in one place, corners ${worstCorner.toFixed(2)} px, ${picture}`,
      );
      for (const fault of faults.slice(0, 12)) console.log(`  ${fault}`);
    }
  }
  if (!/^\{\}$|"(families|fonts|missing)":\[\]/.test(missing)) {
    hasFaults = true;
    console.log(`Fonts that are not there: ${missing}`);
  }
} finally {
  await stage.close();
}
console.log(`Compared after ${since()}`);
if (hasFaults) process.exitCode = 1;
