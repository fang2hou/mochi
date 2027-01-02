import { afterAll, beforeAll } from "bun:test";
import { join } from "node:path";
import { type Browser, chromium, webkit } from "playwright-core";
import {
  findBrowser,
  type Browser as OwnBrowser,
  startBrowser,
  type Tab,
} from "../registry/setup/browser";

// On a busy machine a browser takes longer to start and to close than the 5 s a hook has.
const limit = 30_000;

/** A tab of the installed Chrome, open while the tests of a file run. */
export function tabForTests(): Pick<Tab, "run"> {
  let browser: OwnBrowser | undefined;
  let tab: Tab;
  beforeAll(async () => {
    const path = findBrowser(process.cwd());
    if (path === undefined) throw new Error("No browser to measure in");
    browser = startBrowser(path);
    tab = await browser.open();
  }, limit);
  afterAll(() => browser?.close(), limit);
  return { run: (task, ...given) => tab.run(task, ...given) };
}

export type Engine = "chrome" | "webkit";

/** Chrome and Safari's engine with a built page of this folder, for the tests of a file. */
export function enginesForTests(
  page: string,
  define: Readonly<Record<string, string>> = {},
) {
  const browsers: Partial<Record<Engine, Browser>> = {};
  const built = { browsers, script: "", sheet: "" };
  beforeAll(async () => {
    const [{ outputs }] = await Promise.all([
      Bun.build({
        entrypoints: [join(import.meta.dir, page)],
        target: "browser",
        define,
      }),
      chromium.launch({ channel: "chrome" }).then((chrome) => {
        browsers.chrome = chrome;
      }),
      webkit.launch().then((safari) => {
        browsers.webkit = safari;
      }),
    ]);
    for (const file of outputs)
      built[file.path.endsWith(".css") ? "sheet" : "script"] +=
        await file.text();
  }, limit);
  afterAll(
    () => Promise.all(Object.values(browsers).map((each) => each.close())),
    limit,
  );
  return built;
}
