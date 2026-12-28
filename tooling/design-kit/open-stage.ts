import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { type Browser, chromium, type Page } from "playwright-core";
import { byLength, cornerScales, sheetOf, withCorners } from "./marks";
import type { SeenIcon, SeenSet, SeenTokens } from "./seen";
import { exampleStyles, ownStyle, type Style, sheetsOf } from "./own";
import { presetNames } from "../theme-presets";

const root = join(import.meta.dir, "../..");
const parts = join(import.meta.dir, "parts");

const bothSides = (themes: readonly string[]) =>
  themes.flatMap((theme) => [false, true].map((isDark) => ({ theme, isDark })));

/** The themes of the library, one's own, and the examples of one's own. */
export const looks = bothSides([
  ...presetNames,
  ...[ownStyle, ...exampleStyles].map(({ className }) => className),
]);

export const partNames = async () =>
  (await readdir(parts))
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => basename(file, ".tsx"))
    .sort();

// Every icon the library and the descriptions name, so that nobody keeps a list.
async function iconNames(): Promise<readonly string[]> {
  const names = new Set<string>();
  for (const folder of ["registry/ui", "tooling/design-kit/parts"])
    for await (const file of new Bun.Glob("*.tsx").scan(join(root, folder))) {
      const text = await Bun.file(join(root, folder, file)).text();
      for (const [, list = ""] of text.matchAll(
        /import \{([^}]*)\} from "lucide-react"/g,
      ))
        for (const each of list.split(",")) {
          const name = each.trim().split(" as ")[0]?.trim() ?? "";
          if (/^[A-Z]/.test(name)) names.add(name);
        }
    }
  names.delete("LucideIcon");
  return [...names].sort();
}

async function bundle(folder: string) {
  const [names, icons] = await Promise.all([partNames(), iconNames()]);
  const entry = join(root, "node_modules/.cache/design-kit/entry.tsx");
  await Bun.write(
    entry,
    [
      `import { start } from "${join(import.meta.dir, "stage/stage.tsx")}";`,
      ...names.map(
        (name, index) =>
          `import part${index} from "${join(parts, `${name}.tsx`)}";`,
      ),
      `import { ${icons.join(", ")} } from "lucide-react";`,
      `start({ ${names.map((name, index) => `"${name}": part${index}`).join(", ")} }, { ${icons.join(", ")} });`,
    ].join("\n"),
  );
  await Bun.build({
    entrypoints: [entry],
    outdir: folder,
    format: "iife",
    define: { "process.env.NODE_ENV": '"production"' },
    external: ["/fonts/*"],
  });
}

/** More than these only wait for one another. */
const tabs = 4;

// Nothing moves here, and an animation is at its end at once, such as the tick somebody has drawn by choosing.
const page = `<!doctype html><html lang="en"><meta charset="utf-8"><title>stage</title><link rel="stylesheet" href="/entry.css"><style>html,body{height:auto;overflow:visible;background:#fff}[data-stage]{display:flex;flex-wrap:wrap;align-items:flex-start}[data-cell]{flex:none;margin:24px;position:relative}*,*::before,*::after{transition:none!important;animation-duration:0s!important;animation-delay:0s!important;animation-iteration-count:1!important;caret-color:transparent!important}.ui-press{scale:none!important}:is(code,pre,samp){font-family:Menlo,monospace!important}.ui-skeleton__bar::before{content:none!important}[data-cell] [class*="positioner"]{margin-top:40px!important;position:static!important;transform:none!important;opacity:1!important;--available-width:900px!important;--available-height:900px!important}</style><body><script src="/entry.js"></script></body></html>`;

export type Look = (typeof looks)[number];

/** One tab, which shows one part at a time. */
export interface Desk {
  readonly page: Page;
  readonly tokens: (look?: Look) => Promise<SeenTokens>;
  readonly show: (part: string) => Promise<void>;
  readonly look: (look: Look) => Promise<void>;
  /** With marks every colour and length says which token it is. */
  readonly read: (look: Look, isMarked: boolean) => Promise<readonly SeenSet[]>;
  /** The same part with other corners, one reading for each scale. */
  readonly readCorners: () => Promise<readonly (readonly SeenSet[])[]>;
}

export interface OpenStage extends Desk {
  readonly parts: readonly string[];
  readonly icons: () => Promise<readonly SeenIcon[]>;
  readonly touchTokens: () => Promise<SeenTokens>;
  /** Several tabs, so that parts are read side by side. */
  readonly desks: () => Promise<readonly Desk[]>;
  /** An empty page, for work with pictures. */
  readonly blank: () => Promise<Page>;
  readonly close: () => Promise<void>;
}

export async function openStage(own: Style = ownStyle): Promise<OpenStage> {
  const folder = await mkdtemp(join(tmpdir(), "mochi-design-kit-"));
  await bundle(folder);
  const server = Bun.serve({
    port: 0,
    async fetch(request) {
      const { pathname } = new URL(request.url);
      if (pathname === "/")
        return new Response(page, { headers: { "content-type": "text/html" } });
      const from = pathname.startsWith("/fonts/")
        ? join(root, "preview/public")
        : folder;
      const file = Bun.file(join(from, pathname));
      return (await file.exists())
        ? new Response(file)
        : new Response(null, { status: 404 });
    },
  });
  const browser: Browser = await chromium.launch({ channel: "chrome" });
  const address = `http://localhost:${server.port}/`;
  const open = async (options: Parameters<Browser["newPage"]>[0]) => {
    const opened = await browser.newPage(options);
    const faults: string[] = [];
    opened.on("pageerror", (error) => faults.push(error.message));
    await opened.goto(address);
    await opened
      .waitForFunction(() => "stage" in window)
      .catch(() => {
        throw new Error(faults.join("\n") || "The stage did not open");
      });
    return opened;
  };
  const styles = await sheetsOf([own, ...exampleStyles]);
  const openDesk = async (): Promise<Desk> => {
    const main = await open({
      viewport: { width: 1600, height: 1200 },
      deviceScaleFactor: 2,
    });
    const protocol = await main.context().newCDPSession(main);
    await protocol.send("DOM.enable");
    await protocol.send("CSS.enable");
    await main.addStyleTag({ content: styles });
    const plain = await main.evaluate(() => window.stage.tokens());
    const marked = sheetOf(plain);
    const dress = async ({ theme, isDark }: Look, marks: string) => {
      await main.evaluate(
        (given) => {
          window.stage.look(given.theme, given.isDark);
          window.stage.mark(given.marks);
        },
        { theme, isDark, marks },
      );
    };
    return {
      page: main,
      async tokens(look = { theme: "ink", isDark: false }) {
        await dress(look, "");
        return main.evaluate(() => window.stage.tokens());
      },
      async show(part) {
        const forced = await main.evaluate(
          (name) => window.stage.show(name),
          part,
        );
        const { root: document } = await protocol.send("DOM.getDocument");
        for (const force of forced) {
          const { nodeIds } = await protocol.send("DOM.querySelectorAll", {
            nodeId: document.nodeId,
            selector: `[data-force="${force}"]`,
          });
          for (const nodeId of nodeIds)
            await protocol.send("CSS.forcePseudoState", {
              nodeId,
              forcedPseudoClasses: force.split(" "),
            });
        }
      },
      look: (look) => dress(look, ""),
      async read(look, isMarked) {
        await dress(look, isMarked ? marked : byLength(plain));
        return main.evaluate(() => window.stage.read());
      },
      async readCorners() {
        const readings = [];
        for (const scale of cornerScales) {
          await dress(
            { theme: "ink", isDark: false },
            byLength(withCorners(plain, scale.values)),
          );
          readings.push(await main.evaluate(() => window.stage.read()));
        }
        return readings;
      },
    };
  };
  const first = await openDesk();
  const others: Promise<Desk>[] = [];
  return {
    ...first,
    parts: await first.page.evaluate(() => window.stage.parts),
    icons: () => first.page.evaluate(() => window.stage.icons()),
    async desks() {
      while (others.length < tabs - 1) others.push(openDesk());
      return [first, ...(await Promise.all(others))];
    },
    async touchTokens() {
      const touched = await open({ hasTouch: true, isMobile: true });
      const seen = await touched.evaluate(() => window.stage.tokens());
      await touched.context().close();
      return seen;
    },
    blank: () => browser.newPage(),
    async close() {
      await browser.close();
      await server.stop(true);
      await rm(folder, { recursive: true });
    },
  };
}
