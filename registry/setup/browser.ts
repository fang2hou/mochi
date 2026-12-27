// Drives a Chrome that is on the machine already, over a pipe of its own: nothing is installed, no port is opened.
import { type ChildProcess, spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir, tmpdir } from "node:os";
import { delimiter, join } from "node:path";
import type { Readable, Writable } from "node:stream";

const onMac = ["Google Chrome", "Chromium", "Microsoft Edge", "Brave Browser"];
const onLinux = [
  "google-chrome",
  "google-chrome-stable",
  "chromium",
  "chromium-browser",
  "microsoft-edge",
];
const onWindows = [
  "Google\\Chrome\\Application\\chrome.exe",
  "Microsoft\\Edge\\Application\\msedge.exe",
];

function installed(): readonly string[] {
  if (process.platform === "darwin")
    return ["/Applications", join(homedir(), "Applications")].flatMap(
      (folder) =>
        onMac.map((name) => `${folder}/${name}.app/Contents/MacOS/${name}`),
    );
  if (process.platform === "win32")
    return ["PROGRAMFILES", "PROGRAMFILES(X86)", "LOCALAPPDATA"].flatMap(
      (name) => {
        const folder = process.env[name];
        return folder === undefined
          ? []
          : onWindows.map((path) => join(folder, path));
      },
    );
  return (process.env["PATH"] ?? "")
    .split(delimiter)
    .flatMap((folder) => onLinux.map((name) => join(folder, name)));
}

// The one the project has fetched for its own tests.
function ofPlaywright(root: string): readonly string[] {
  const ask = createRequire(join(root, "package.json"));
  return ["playwright", "playwright-core", "@playwright/test"].flatMap(
    (name) => {
      try {
        const { chromium } = ask(name) as {
          readonly chromium: { readonly executablePath: () => string };
        };
        return [chromium.executablePath()];
      } catch {
        return [];
      }
    },
  );
}

export const findBrowser = (root: string): string | undefined =>
  [
    ...(process.env["CHROME_PATH"] ? [process.env["CHROME_PATH"]] : []),
    ...installed(),
    ...ofPlaywright(root),
  ].find((path) => existsSync(path));

interface Answer {
  readonly id?: number;
  readonly method?: string;
  readonly sessionId?: string;
  readonly params?: unknown;
  readonly result?: Readonly<Record<string, unknown>>;
  readonly error?: { readonly message: string };
}

type Waiting = readonly [
  done: (result: Readonly<Record<string, unknown>>) => void,
  fail: (error: Error) => void,
];

export interface Tab {
  readonly ask: (
    method: string,
    params?: Readonly<Record<string, unknown>>,
  ) => Promise<Readonly<Record<string, unknown>>>;
  /** Runs a function that needs nothing around it in the page. */
  readonly run: <Given extends readonly unknown[], Result>(
    task: (...given: Given) => Result,
    ...given: Given
  ) => Promise<Awaited<Result>>;
}

export interface Browser {
  readonly open: () => Promise<Tab>;
  readonly close: () => Promise<void>;
}

const flags = [
  "--headless=new",
  "--remote-debugging-pipe",
  "--no-first-run",
  "--no-default-browser-check",
  "--no-pings",
  "--disable-background-networking",
  "--disable-background-timer-throttling",
  "--disable-backgrounding-occluded-windows",
  "--disable-renderer-backgrounding",
  "--disable-component-update",
  "--disable-default-apps",
  "--disable-domain-reliability",
  "--disable-extensions",
  "--disable-sync",
  "--metrics-recording-only",
  "--password-store=basic",
  "--use-mock-keychain",
  "--hide-scrollbars",
  "--mute-audio",
];

const ended = (child: ChildProcess) =>
  child.exitCode === null && child.signalCode === null
    ? new Promise<void>((done) => child.once("exit", () => done()))
    : Promise.resolve();

export function startBrowser(path: string): Browser {
  const folder = mkdtempSync(join(tmpdir(), "mochi-look-"));
  const child = spawn(
    path,
    [...flags, `--user-data-dir=${folder}`, "about:blank"],
    { stdio: ["ignore", "ignore", "ignore", "pipe", "pipe"] },
  );
  const to = child.stdio[3] as Writable;
  const from = child.stdio[4] as Readable;
  const waiting = new Map<number, Waiting>();
  let last = 0;
  let begun = "";
  const stop = (error: Error) => {
    for (const [, fail] of waiting.values()) fail(error);
    waiting.clear();
  };
  child.once("error", stop);
  child.once("exit", () => stop(new Error("The browser has ended")));
  to.on("error", stop);
  from.setEncoding("utf8");
  from.on("data", (piece: string) => {
    const messages = (begun + piece).split("\0");
    begun = messages.pop() ?? "";
    for (const each of messages) {
      const { id, result, error } = JSON.parse(each) as Answer;
      const [done, fail] = waiting.get(id ?? -1) ?? [];
      waiting.delete(id ?? -1);
      if (error !== undefined) fail?.(new Error(error.message));
      else done?.(result ?? {});
    }
  });
  const ask = (
    method: string,
    params: Readonly<Record<string, unknown>> = {},
    sessionId?: string,
  ) =>
    new Promise<Readonly<Record<string, unknown>>>((done, fail) => {
      last += 1;
      waiting.set(last, [done, fail]);
      to.write(`${JSON.stringify({ id: last, method, params, sessionId })}\0`);
    });

  return {
    async open() {
      const { targetId } = await ask("Target.createTarget", {
        url: "about:blank",
        // A tab behind another one draws no frames.
        newWindow: true,
      });
      const { sessionId } = await ask("Target.attachToTarget", {
        targetId,
        flatten: true,
      });
      const own: Tab["ask"] = (method, params) =>
        ask(method, params, sessionId as string);
      await own("Emulation.setFocusEmulationEnabled", { enabled: true });
      return {
        ask: own,
        async run(task, ...given) {
          const { result, exceptionDetails } = (await own("Runtime.evaluate", {
            expression: `(${task.toString()})(...${JSON.stringify(given)})`,
            awaitPromise: true,
            returnByValue: true,
          })) as {
            readonly result?: { readonly value?: unknown };
            readonly exceptionDetails?: {
              readonly text: string;
              readonly exception?: { readonly description?: string };
            };
          };
          if (exceptionDetails !== undefined)
            throw new Error(
              exceptionDetails.exception?.description ?? exceptionDetails.text,
            );
          return result?.value as never;
        },
      };
    },
    async close() {
      const isGone = ended(child);
      ask("Browser.close").catch(() => undefined);
      const timer = setTimeout(() => child.kill("SIGKILL"), 3000);
      await isGone;
      clearTimeout(timer);
      rmSync(folder, { recursive: true, force: true, maxRetries: 5 });
    },
  };
}
