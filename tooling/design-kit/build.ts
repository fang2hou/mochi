import { mkdir, rename } from "node:fs/promises";
import { parseArgs } from "node:util";
import { brand } from "../brand";
import { presetNames, presets } from "../theme-presets";
import { groupNames, groups } from "../../preview/src/groups";
import { addShadowColors, writeShadows } from "./kit/shadows";
import type { Collections, Kit } from "./kit/components";
import { type DrawnSet, drawSets, type Readings } from "./kit/drawn";
import { IconSet } from "./kit/icon-set";
import { Measures } from "./kit/measures";
import { styleValues, writeStyle } from "./kit/style";
import { valueOf } from "./kit/follow";
import { ownMode, Palette } from "./kit/palette";
import { runScript, Script } from "./kit/script";
import { type SheetNote, writeSheet } from "./kit/sheets";
import { Typography } from "./kit/typography";
import { writeCover } from "./pages/cover";
import { writeElsewhere } from "./pages/elsewhere";
import { writeExamples } from "./pages/examples";
import { writeFoundations } from "./pages/foundations";
import { writeIcons } from "./pages/icons";
import { writePresenting } from "./pages/presenting";
import { writeYours } from "./pages/yours";
import { openStage, type OpenStage } from "./open-stage";
import { decisionsOf, exampleStyles, ownStyle, type Style } from "./own";
import { Reader } from "./readings";
import type { SeenLayer } from "./seen";

interface RegistryItem {
  readonly name: string;
  readonly title: string;
  readonly description?: string;
  readonly categories?: readonly string[];
}

function usedIn(layer: SeenLayer): readonly string[] {
  return [
    ...(layer.use === undefined ? [] : [layer.use.component]),
    ...layer.children.flatMap(usedIn),
  ];
}

// A part stands in the file before the parts that hold it, and its own sets are in the order of its description.
function inOrder(sets: readonly DrawnSet[]): readonly DrawnSet[] {
  const owners = new Map(sets.map(({ part, set }) => [set.component, part]));
  const done: string[] = [];
  const add = (part: string, holders: readonly string[]) => {
    if (done.includes(part)) return;
    if (holders.includes(part))
      throw new Error(`${[...holders, part].join(" → ")} is a circle`);
    for (const drawn of sets.filter((each) => each.part === part))
      for (const name of new Set(
        drawn.set.seen.flatMap(({ layer }) => usedIn(layer)),
      )) {
        const owner = owners.get(name);
        if (owner !== undefined && owner !== part)
          add(owner, [...holders, part]);
      }
    done.push(part);
  };
  for (const { part } of sets) add(part, []);
  return done.flatMap((part) => sets.filter((each) => each.part === part));
}

// Another icon in an instance keeps the colour it was given for its lines. One that is an area takes it as its ground.
async function fillAreas({ areas }: Kit, file: string) {
  if (areas.length === 0) return;
  const answers = await runScript(
    areas.map(({ id }) => ({
      command: "node.find",
      params: { root: id, name: "glyph" },
    })),
    undefined,
    file,
  );
  const glyphs = answers.map(({ result }) => result?.ids?.[0]);
  await runScript(
    [
      { command: "node.set", params: { ids: glyphs, stroke: "none" } },
      ...areas.map(({ ink }, index) => ({
        command: "variable.bind",
        params: { ids: [glyphs[index]], field: "fill", variable: ink },
      })),
    ],
    file,
    file,
  );
}

async function placePictures({ pictures }: Kit, file: string) {
  if (pictures.length === 0) return;
  const paths = new Map<string, string>();
  for (const data of new Set(pictures.map(([, each]) => each))) {
    const path = `${process.cwd()}/node_modules/.cache/design-kit/picture-${paths.size}.png`;
    await Bun.write(path, await (await fetch(data)).arrayBuffer());
    paths.set(data, path);
  }
  await runScript(
    pictures.map(([target, data]) => ({
      command: "image.place",
      params: { target, path: paths.get(data), mode: "fill" },
    })),
    file,
    file,
  );
}

/** Reads the parts named and those they hold, or all of them. */
async function readKit(
  stage: OpenStage,
  asked: readonly string[],
  own: Style,
  faults?: string[],
) {
  const reader = new Reader(stage, own, asked.length > 0);
  const { inLooks: tokens, icons: seenIcons, touch } = await reader.tokens();
  const [mouse] = tokens;
  if (mouse === undefined) throw new Error("There are no tokens");
  const palette = new Palette(tokens, own === ownStyle);
  addShadowColors(palette, tokens);
  const measures = new Measures(mouse);
  const type = await Typography.read(mouse, touch);

  const readings: Readings[] = [];
  const isAll = asked.length === 0;
  const owners = await stage.page.evaluate(() => window.stage.owners());
  const unread: string[] = [];
  const known = new Set<string>();
  let wanted: readonly string[] = isAll ? stage.parts : asked;
  // The parts named, then those they hold, then those these hold.
  while (wanted.length > 0) {
    for (const part of wanted) known.add(part);
    const found = await reader.parts(wanted, (part, reason) =>
      unread.push(
        `${part}: ${String(reason)
          .split("\n")[0]
          ?.replace(/^.*?Error: /, "")}`,
      ),
    );
    readings.push(...found);
    wanted = [
      ...new Set(
        found.flatMap(({ marked: [sets] }) =>
          sets.flatMap(({ seen }) =>
            seen.flatMap(({ layer }) => usedIn(layer)),
          ),
        ),
      ),
    ]
      .map((component) => owners[component] ?? "")
      .filter(
        (part, index, all) => !known.has(part) && all.indexOf(part) === index,
      );
  }
  if (unread.length > 0 && faults === undefined)
    throw new Error(unread.join("\n"));
  faults?.push(...unread);
  const drawn = readings.flatMap((each) =>
    drawSets(each, palette, measures, mouse),
  );
  palette.settle();
  return { palette, measures, type, drawn, seenIcons, mouse };
}

/** Writes the colours the library works out from three decisions into the mode "Your own" of a file, and nothing else. */
async function dressKit(stage: OpenStage, file: string, own: Style) {
  const { palette } = await readKit(stage, [], own);
  const colors = [
    ...styleValues(palette, [own])
      .filter(({ type }) => type === "color")
      .map(({ name, values }) => [name, values[0]] as const),
    ...[...palette.rules()].map(
      ([name, rule]) =>
        [name, valueOf(rule, (from) => from.replace("input ", ""))] as const,
    ),
  ];
  await runScript(
    colors.map(([variable, value]) => ({
      command: "variable.set",
      params: { variable, mode: ownMode, value },
    })),
    file,
    file,
  );
}

/** Reads the parts named, or all of them, and writes the file from nothing. */
export async function buildKit(
  stage: OpenStage,
  out: string,
  asked: readonly string[] = [],
  own: Style = ownStyle,
  faults?: string[],
) {
  const { items } = (await Bun.file("registry.json").json()) as {
    readonly items: readonly RegistryItem[];
  };
  const isAll = asked.length === 0;
  const { palette, measures, type, drawn, seenIcons, mouse } = await readKit(
    stage,
    asked,
    own,
    faults,
  );

  const script = new Script();
  const themes = presetNames.map((name) => presets[name].title);
  const style = writeStyle(script, palette, [own, ...exampleStyles]);
  const lengths = measures.write(script, style.ids);
  const colors = palette.write(script, themes, style.ids);
  type.write(script, style.ids);
  const { id: depths, styles: shadows } = writeShadows(
    script,
    palette,
    mouse,
    style.ids,
  );
  const collections: Collections = {
    style: style.id,
    ...lengths,
    ...colors,
    shadows: depths,
  };
  const icons = new IconSet(script, palette);
  const kit: Kit = {
    collections,
    script,
    palette,
    measures,
    type,
    icons,
    shadows,
    sets: new Map(),
    pictures: [],
    areas: [],
  };

  script.run("page.rename", { id: 1, name: "Cover" });
  const pages = {
    foundations: script.page("Foundations"),
    icons: script.page("Icons"),
    yours: script.page("Make it yours"),
    presenting: script.page("Presenting"),
    examples: script.page("Examples"),
  };
  const sorted = inOrder(drawn);
  const groupPages = new Map(
    groups.map((group) => [group, script.page(groupNames.en[group])]),
  );

  script.run("page.select", { id: pages.icons });
  writeIcons(kit, seenIcons);

  // A part is written before those that hold it, whatever pages they are on. The sheets of a page take their places by
  // name afterwards.
  const sheets = new Map<
    string,
    { readonly title: string; readonly id: number }[]
  >();
  for (const part of new Set(sorted.map((each) => each.part))) {
    const own = sorted.filter((each) => each.part === part);
    const page =
      own.find(({ set }) => set.page !== undefined)?.set.page ?? part;
    const [item, shownBy] = [part, page].map((each) =>
      items.find(({ name }) => name === each),
    );
    const group = groups.find((each) => shownBy?.categories?.includes(each));
    if (item === undefined || group === undefined)
      throw new Error(
        `The registry has no page for ${part}; name the one that shows it with \`page\``,
      );
    script.run("page.select", { id: groupPages.get(group) });
    const note: SheetNote = {
      title:
        page === part
          ? item.title
          : own.map(({ set }) => set.component).join(", "),
      about: item.description ?? "",
      address: `${brand.site}#/${page}`,
    };
    const sheet = { title: note.title, id: writeSheet(kit, own, note) };
    script.flush();
    sheets.set(group, [...(sheets.get(group) ?? []), sheet]);
  }
  for (const [group, page] of groupPages) {
    const byName = (sheets.get(group) ?? []).toSorted((a, b) =>
      a.title.localeCompare(b.title, "en"),
    );
    if (byName.length === 0) {
      script.run("page.delete", { id: page });
      continue;
    }
    script.run("page.select", { id: page });
    const ids = byName.map(({ id }) => id);
    if (ids.length < 2) continue;
    for (const [index, id] of ids.entries())
      script.run("node.set", { ids: [id], y: index });
    script.runLast("distribute.vertical", { ids, spacing: 96 });
    // The list of layers begins with the uppermost.
    script.run("layers.reparent", { ids: ids.toReversed(), parent: page });
  }

  if (isAll) {
    script.run("page.select", { id: pages.foundations });
    writeFoundations(kit, themes);
    script.run("page.select", { id: pages.yours });
    writeYours(kit);
    script.run("page.select", { id: pages.presenting });
    const pieces = writePresenting(kit);
    script.run("page.select", { id: pages.examples });
    writeExamples(kit, pieces);
    script.run("page.select", { id: 1 });
    const { width, height } = writeCover(kit);
    const described = new Set(drawn.map(({ part }) => part));
    writeElsewhere(
      kit,
      items.filter(
        ({ name, categories }) =>
          !described.has(name) &&
          groups.some((group) => categories?.includes(group)),
      ),
      width,
      height + 96,
    );
  }
  script.flush();
  if (!isAll)
    for (const id of [pages.yours, pages.presenting, pages.examples])
      script.run("page.delete", { id });
  script.run("page.select", { id: 1 });
  // The program takes the name of the document from that of the file.
  const drafts = "node_modules/.cache/design-kit/draft";
  await mkdir(drafts, { recursive: true });
  const steps = script.steps();
  const draft = `${drafts}/${out.split("/").at(-1)}`;
  await runScript(steps, draft);
  await fillAreas(kit, draft);
  await placePictures(kit, draft);
  await rename(draft, out);
  return { steps: steps.length, sets: kit.sets, drawn: sorted };
}

async function build(asked: readonly string[]) {
  const began = performance.now();
  const out =
    asked.length === 0
      ? "design/mochi.figcraft"
      : `node_modules/.cache/design-kit/${asked.join("-")}.figcraft`;
  const stage = await openStage();
  try {
    const { sets, steps } = await buildKit(stage, out, asked);
    const count = [...sets.values()].reduce(
      (all, { variants }) => all + variants.size,
      0,
    );
    console.log(
      `${out}: ${sets.size} components with ${count} variants, ${steps} steps, ${Math.round(Bun.file(out).size / 1024)} KB, ${((performance.now() - began) / 1000).toFixed(1)} s`,
    );
  } finally {
    await stage.close();
  }
}

async function dress(given: readonly string[], file: string | undefined) {
  const own = { ...ownStyle, decisions: decisionsOf(given) };
  const out = file ?? "node_modules/.cache/design-kit/own.figcraft";
  if (file === undefined)
    await Bun.write(out, Bun.file("design/mochi.figcraft"));
  const stage = await openStage(own);
  try {
    await dressKit(stage, out, own);
    console.log(`${out}: the mode "${ownMode}" has the new colours`);
  } finally {
    await stage.close();
  }
}

if (import.meta.main) {
  const { values, positionals } = parseArgs({
    options: { own: { type: "boolean" }, file: { type: "string" } },
    allowPositionals: true,
    // A cool ground is a number below nothing, and no option.
    args: process.argv
      .slice(2)
      .map((each) => (/^-[\d.]/.test(each) ? ` ${each}` : each)),
  });
  if (values.own) await dress(positionals, values.file);
  else await build(positionals);
}
