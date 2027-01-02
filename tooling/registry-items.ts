import { screenTarget } from "../registry/setup/screens";
import { brand, screenPath } from "./brand";
import { formerFiles } from "./former-names";
import { partNotes } from "./parts";
import { type PlexFont, plexFonts, plexWeights } from "./plex-fonts";
import { importsOf, resolveSibling } from "./registry-contracts";
import type { ScreenSource } from "./screens";
import { presetNames, presets } from "./theme-presets";

const { repository } = brand;

export interface RegistryFile {
  readonly path: string;
  readonly type: "registry:ui" | "registry:component" | "registry:file";
  readonly target: string;
}

export interface RegistryItem {
  readonly name: string;
  readonly type: "registry:ui" | "registry:block" | "registry:item";
  readonly title: string;
  readonly description?: string;
  readonly categories?: readonly string[];
  readonly dependencies?: readonly string[];
  readonly registryDependencies?: readonly string[];
  readonly files?: readonly RegistryFile[];
  readonly docs?: string;
}

export interface DemoTitles {
  readonly ja: string;
  readonly zh: string;
  readonly en: string;
}

export interface DemoMeta {
  readonly title: DemoTitles;
  readonly group: string;
  // What an example screen is about.
  readonly topic?: string | undefined;
}

export interface RegistryInput {
  readonly files: ReadonlyMap<string, string>;
  readonly demos: ReadonlyMap<string, DemoMeta>;
  readonly screens?: ReadonlyMap<string, ScreenSource>;
  readonly versions: Readonly<Record<string, string>>;
}

const providedByTheProject = new Set(["react", "react-dom"]);

const sheetItems: Readonly<
  Record<string, { readonly title: string; readonly description: string }>
> = {
  "fonts.css": {
    title: "Fonts",
    description:
      "Outfit in three weights with its license, plus the stylesheet declaring it for Latin letters and digits in every language.",
  },
  "fonts-ja.css": {
    title: "Fonts for Japanese",
    description:
      "M PLUS 1p in three weights with its license, subsetted so pages load only used characters, plus the stylesheet declaring them.",
  },
  "fonts-zh.css": {
    title: "Fonts for Chinese",
    description:
      "IBM Plex Sans SC in three weights with its license, subsetted so pages load only used characters, plus the stylesheet declaring them.",
  },
  "fonts-zh-hant.css": {
    title: "Fonts for Traditional Chinese",
    description:
      "IBM Plex Sans TC in three weights with its license, subsetted so pages load only used characters, plus the stylesheet declaring them.",
  },
  "fonts-ko.css": {
    title: "Fonts for Korean",
    description:
      "LINE Seed KR in regular and bold with its license, subsetted so pages load only used characters, plus the stylesheet declaring them.",
  },
  "shadcn-bridge.css": {
    title: "Bridge for stock shadcn components",
    description:
      "Maps the variables of stock shadcn components (--background, --primary, --radius, …) to the tokens.",
  },
  "parts-base.css": {
    title: "Base for the parts alone",
    description:
      "Tokens and shared rules for a page that keeps its own looks: import it in place of tokens.css and base.css.",
  },
  "tailwind.css": {
    title: "Tailwind",
    description:
      "Tokens and base styles for a project with Tailwind v4, whose utilities know the tokens: bg-surface, text-note, rounded-card. The command of mochi connects it.",
  },
  ...Object.fromEntries(
    presetNames.map((name) => {
      const { title, about, asTheyCome } = presets[name];
      return [
        `theme-${name}.css`,
        {
          title: `Theme: ${title}`,
          description: `Color theme, light and dark. ${about} ${asTheyCome ? "The tokens have it already; the sheet is only for a page or an element beside other themes." : "Import the sheet after tokens.css."}`,
        },
      ];
    }),
  ),
};

const themeSheets = ["tokens.css", "base.css"];

const fontFolder = "preview/public/fonts";
const latinSheet = "fonts.css";
const isFontSheet = (sheet: string) => /^fonts(-|\.)/.test(sheet);
// The folders of the files that `make-fonts.py` makes.
const madeFonts: Readonly<Record<string, readonly string[]>> = {
  [latinSheet]: ["outfit"],
  "fonts-ja.css": ["m-plus-1p"],
  "fonts-ko.css": ["line-seed-kr"],
};

// The shadcn CLI reads registry files as text, so the font files themselves are fetched with curl.
function madeDocs(folders: readonly string[]) {
  const top = `${repository.split("/")[1]}-main`;
  const depth = `${top}/${fontFolder}`.split("/").length;
  return [
    "The font files are binary and do not come with this item. Unpack them from the repository into public/fonts:",
    "mkdir -p public/fonts",
    `curl -fsSL https://codeload.github.com/${repository}/tar.gz/main | tar -xz -C public/fonts --strip-components=${depth} ${folders.map((folder) => `${top}/${fontFolder}/${folder}`).join(" ")}`,
  ].join("\n");
}

// Unpacked rather than installed: the package reports from build servers when its install script runs.
function plexDocs(font: PlexFont, versions: RegistryInput["versions"]) {
  const folder = `public/fonts/${font.folder}`;
  const file = `${font.package.split("/")[1]}-${versions[font.package]}.tgz`;
  return [
    `The font files are binary and do not come with this item. Unpack them from the official package into ${folder}:`,
    `mkdir -p ${folder}`,
    `curl -fsSL https://registry.npmjs.org/${font.package}/-/${file} | tar -xz -C ${folder} --strip-components=5 package/fonts/split/woff2/hinted`,
    `find ${folder} -type f ${Object.keys(plexWeights)
      .map((style) => `! -name "*-${style}-*"`)
      .join(" ")} ! -name OFL.txt -delete`,
  ].join("\n");
}

/** Whether an item is a whole screen and not a part. */
export const isScreen = ({ type }: RegistryItem) => type === "registry:block";

const isCode = (name: string) =>
  /\.tsx?$/.test(name) && !/\.test\.tsx?$/.test(name);
const itemNameOf = (file: string) => file.replace(/\.(tsx?|css)$/, "");
const sheetsIn = (sheet: string) =>
  [...sheet.matchAll(/@import\s+"\.\/([\w-]+\.css)"/g)].map(
    ([, name = ""]) => name,
  );
const address = (item: string) => `${repository}/${item}`;
const uiFile = (name: string): RegistryFile => ({
  path: `registry/ui/${name}`,
  type: "registry:ui",
  target: `@ui/${name}`,
});

export function packageOf(specifier: string): string {
  const parts = specifier.split("/");
  return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0]!;
}

export function demoMetaOf(source: string): DemoMeta | undefined {
  const literal =
    /export const meta[^=]*=\s*(\{(?:[^{}]|\{[^{}]*\})*\})/.exec(source)?.[1] ??
    "";
  const field = (name: string) =>
    new RegExp(`\\b${name}:\\s*"([^"]+)"`).exec(literal)?.[1];
  const [ja, zh, en, group, topic] = ["ja", "zh", "en", "group", "topic"].map(
    field,
  );
  return ja === undefined ||
    zh === undefined ||
    en === undefined ||
    group === undefined
    ? undefined
    : { title: { ja, zh, en }, group, topic };
}

// Tools for agents search the name and the description, so each part says there what it is for.
function purposeOf(name: string) {
  const use = (
    partNotes[name] ??
    Object.values(partNotes).find((note) => note.with?.includes(name))
  )?.use;
  return use === undefined ? {} : { description: use.replaceAll("`", "") };
}

export function buildItems(input: RegistryInput): readonly RegistryItem[] {
  const names = new Set(input.files.keys());
  const codeFiles = [...names].filter(isCode).sort();
  const ownerOfSheet = new Map<string, string>();
  for (const file of codeFiles) {
    const sheet = `${itemNameOf(file)}.css`;
    if (names.has(sheet)) ownerOfSheet.set(sheet, itemNameOf(file));
  }
  for (const name of names)
    if (
      name.endsWith(".css") &&
      !ownerOfSheet.has(name) &&
      !themeSheets.includes(name)
    )
      ownerOfSheet.set(name, itemNameOf(name));

  const withVersion = (name: string) => {
    const version = input.versions[name];
    return version === undefined ? name : `${name}@^${version}`;
  };

  const former = formerFiles(input.files);
  const components = codeFiles.map((file): RegistryItem => {
    const name = itemNameOf(file);
    const imports = importsOf(input.files.get(file) ?? "");
    const packages = new Set<string>();
    const items = new Set<string>(["theme"]);
    for (const specifier of imports) {
      if (!specifier.startsWith("./")) {
        if (/^[a-z@]/.test(specifier) && !specifier.includes(":"))
          packages.add(packageOf(specifier));
        continue;
      }
      const sheetOwner = ownerOfSheet.get(specifier.slice(2));
      const sibling = resolveSibling(specifier, names);
      const owner =
        sheetOwner ?? (sibling === undefined ? undefined : itemNameOf(sibling));
      if (owner !== undefined && owner !== name) items.add(owner);
    }
    const demo = input.demos.get(name);
    const sheet = `${name}.css`;
    return {
      name,
      type: "registry:ui",
      title: demo?.title.en ?? name,
      ...(former.has(name)
        ? {
            description: `A former name. ${former.get(name)?.[0]?.instead.replaceAll("`", "")}`,
          }
        : purposeOf(name)),
      ...(demo === undefined ? {} : { categories: [demo.group] }),
      dependencies: [...packages]
        .filter((each) => !providedByTheProject.has(each))
        .sort()
        .map(withVersion),
      registryDependencies: [...items].sort().map(address),
      files: names.has(sheet) ? [uiFile(file), uiFile(sheet)] : [uiFile(file)],
    };
  });

  const sheets = [...ownerOfSheet]
    .filter(([sheet, owner]) => `${owner}.css` === sheet)
    .filter(
      ([sheet]) =>
        !codeFiles.some((file) => itemNameOf(file) === itemNameOf(sheet)),
    )
    .map(([sheet, name]): RegistryItem => {
      const known = sheetItems[sheet];
      const demo = input.demos.get(name);
      const plex = plexFonts.find((font) => font.sheet === sheet);
      const made = madeFonts[sheet];
      return {
        name,
        type: "registry:ui",
        title: known?.title ?? demo?.title.en ?? name,
        ...(known === undefined
          ? purposeOf(name)
          : { description: known.description }),
        ...(demo === undefined ? {} : { categories: [demo.group] }),
        ...(isFontSheet(sheet) && sheet !== latinSheet
          ? { registryDependencies: [address(itemNameOf(latinSheet))] }
          : isFontSheet(sheet)
            ? {}
            : {
                registryDependencies: [
                  "theme",
                  ...sheetsIn(input.files.get(sheet) ?? "")
                    .filter((each) => ownerOfSheet.has(each))
                    .map(itemNameOf),
                ]
                  .sort()
                  .map(address),
              }),
        ...(made !== undefined
          ? { docs: madeDocs(made) }
          : plex !== undefined
            ? { docs: plexDocs(plex, input.versions) }
            : {}),
        files: [
          uiFile(sheet),
          ...(made ?? (plex === undefined ? [] : [plex.folder])).map(
            (folder): RegistryFile => ({
              path: `${fontFolder}/${folder}/OFL.txt`,
              type: "registry:file",
              target: `~/public/fonts/${folder}/OFL.txt`,
            }),
          ),
        ],
      };
    });

  const theme: RegistryItem = {
    name: "theme",
    type: "registry:ui",
    title: "Theme",
    description:
      "Tokens and base styles. Import both stylesheets once, before anything else.",
    files: themeSheets.filter((sheet) => names.has(sheet)).map(uiFile),
  };

  // Its file names its place, so the CLI takes it without a components.json.
  const setup: RegistryItem = {
    name: "setup",
    type: "registry:item",
    title: "Setup",
    description:
      "A script that adds parts to a project, with Tailwind or without, connects their styles and brings them up to date later. It removes itself when it is done.",
    files: [
      {
        path: "registry/setup/start.mjs",
        type: "registry:file",
        target: "~/mochi.mjs",
      },
    ],
    docs: "Now run it with Bun or Node; it adds the parts you name, connects their styles and removes itself:\nbun mochi.mjs button card\nnode mochi.mjs button card",
  };

  const optional = new Set(Object.keys(sheetItems).map(itemNameOf));
  const parts = [...components, ...sheets, theme].sort((a, b) =>
    a.name.localeCompare(b.name),
  );
  const all: RegistryItem = {
    name: "all",
    type: "registry:item",
    title: "Everything",
    description: "Every component, hook, and helper with the theme.",
    registryDependencies: parts
      .filter(({ name }) => !optional.has(name) && !former.has(name))
      .map((item) => address(item.name)),
  };
  const screens = [...(input.screens ?? [])].map(
    ([name, { use, parts: used, packages }]): RegistryItem => {
      const { title, topic = "" } = input.demos.get(name)!;
      return {
        name,
        type: "registry:block",
        title: title.en,
        description: `${use}. A whole screen made of the parts, with sample texts and data.`,
        categories: ["screens", topic],
        dependencies: [...new Set(packages)]
          .filter((each) => !providedByTheProject.has(each))
          .sort()
          .map(withVersion),
        registryDependencies: [...new Set(used)].sort().map(address),
        files: [
          {
            path: screenPath(name),
            type: "registry:component",
            target: screenTarget(name),
          },
        ],
      };
    },
  );
  return [all, setup, ...parts, ...screens];
}

export function registryJson(items: readonly RegistryItem[]): string {
  return `${JSON.stringify(
    {
      $schema: "https://ui.shadcn.com/schema/registry.json",
      name: brand.name,
      homepage: `https://github.com/${repository}`,
      items,
    },
    null,
    2,
  )}\n`;
}
