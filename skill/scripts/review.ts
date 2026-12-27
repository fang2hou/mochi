// Reports the breaches of the design that can be seen in source.
//   bun review.ts <folder or file>… [--copies [folder of the parts]]
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { review } from "./source-rules";

const repository = "fang2hou/mochi";
const partsFolder = "registry/ui";

const skipped = new Set([
  "node_modules",
  "dist",
  "build",
  "out",
  "coverage",
  "public",
  "vendor",
]);
const reviewed = /(?<!\.d|\.test|\.spec|\.stories)\.(?:css|tsx|jsx|ts|js)$/;

function filesIn(path: string): readonly string[] {
  if (statSync(path).isFile()) return [path];
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) =>
    entry.name.startsWith(".") || skipped.has(entry.name)
      ? []
      : entry.isDirectory()
        ? filesIn(join(path, entry.name))
        : reviewed.test(entry.name)
          ? [join(path, entry.name)]
          : [],
  );
}

const isParts = (path: string) =>
  basename(path) === "tokens.css" &&
  readFileSync(path, "utf8").includes("--squircle-extent");

const blobId = (text: string) =>
  createHash("sha1")
    .update(`blob ${Buffer.byteLength(text)}\0${text}`)
    .digest("hex");

const git = (...args: readonly string[]) =>
  execFileSync("git", args, {
    encoding: "utf8",
    env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
    maxBuffer: 1 << 28,
    stdio: ["ignore", "pipe", "pipe"],
  });

type AskRepository = (...args: readonly string[]) => string;

function withRepository<Result>(use: (ask: AskRepository) => Result): Result {
  const copy = mkdtempSync(join(tmpdir(), "mochi-"));
  try {
    git(
      ...["clone", "--quiet", "--bare", "--single-branch", "--branch", "main"],
      `https://github.com/${repository}.git`,
      copy,
    );
    return use((...args) => git(`--git-dir=${copy}`, ...args));
  } finally {
    rmSync(copy, { recursive: true, force: true });
  }
}

const linesOf = (text: string) => text.split("\n").filter(Boolean);

function linesApart(a: string, b: string): number {
  const count = new Map<string, number>();
  for (const line of a.split("\n")) count.set(line, (count.get(line) ?? 0) + 1);
  for (const line of b.split("\n")) count.set(line, (count.get(line) ?? 0) - 1);
  return [...count.values()].reduce((sum, each) => sum + Math.abs(each), 0);
}

// Which version a copy began as: the one it differs from least.
export function standing(
  copy: string,
  versions: readonly string[],
): { readonly behind: number; readonly changed: boolean } {
  let behind = 0;
  let least = Number.POSITIVE_INFINITY;
  versions.forEach((version, index) => {
    const apart = linesApart(copy, version);
    if (apart < least) {
      least = apart;
      behind = index;
    }
  });
  return { behind, changed: least > 0 };
}

function reviewCopies(folder: string, ask: AskRepository): readonly string[] {
  const differing = linesOf(ask("ls-tree", `main:${partsFolder}`)).flatMap(
    (entry) => {
      const [about = "", path = ""] = entry.split("\t");
      const local = join(folder, path);
      if (!existsSync(local)) return [];
      const text = readFileSync(local, "utf8");
      return about.endsWith(` ${blobId(text)}`) ? [] : [{ path, text }];
    },
  );
  if (differing.length === 0) return ["Every copy is the present version."];
  return differing.map(({ path, text }) => {
    const source = `${partsFolder}/${path}`;
    const versions = linesOf(
      ask(
        ...["log", "-20", "--diff-filter=AM", "--format=%H", "main"],
        ...["--", source],
      ),
    ).map((commit) => ({ commit, text: ask("show", `${commit}:${source}`) }));
    const { behind, changed } = standing(
      text,
      versions.map((version) => version.text),
    );
    const file = join(relative(process.cwd(), folder), path);
    const part = path.replace(/\.\w+$/, "");
    if (behind === 0) return `${file}  changed here, up to date`;
    const lag = `${behind} ${behind === 1 ? "version" : "versions"} behind`;
    return changed
      ? `${file}  changed here and ${lag}: merge it, began as ${versions[behind]?.commit ?? "unknown"}`
      : `${file}  ${lag}, unchanged here: add ${repository}/${part} --overwrite`;
  });
}

function main(args: readonly string[]): number {
  const flag = args.indexOf("--copies");
  const targets = flag < 0 ? args : args.slice(0, flag);
  const folders = flag < 0 ? [] : args.slice(flag + 1);
  const missing = [...targets, ...folders].filter((path) => !existsSync(path));
  if (missing.length > 0 || (targets.length === 0 && flag < 0)) {
    console.error(
      missing.length > 0
        ? `Not found: ${missing.join(", ")}`
        : "Usage: bun review.ts <folder or file>… [--copies [folder of the parts]]",
    );
    return 2;
  }
  const files = targets.flatMap(filesIn);
  const findings = files.flatMap((file) =>
    review(relative(process.cwd(), file) || file, readFileSync(file, "utf8")),
  );
  for (const each of findings)
    console.log(
      `${each.file}:${each.line}  ${each.rule}  ${each.found}\n    instead: ${each.instead}`,
    );
  if (targets.length > 0)
    console.log(
      `${findings.length} ${findings.length === 1 ? "breach" : "breaches"} in ${files.length} files`,
    );
  if (flag >= 0) {
    const parts =
      folders.length > 0
        ? folders
        : files.filter(isParts).map((file) => dirname(file));
    if (parts.length === 0)
      console.log("No folder with the parts found; name it after --copies.");
    try {
      if (parts.length > 0)
        withRepository((ask) => {
          for (const folder of parts)
            for (const line of reviewCopies(folder, ask)) console.log(line);
        });
    } catch (error) {
      console.error(
        `The copies could not be compared; this needs git and a way to github.com/${repository}.\n${error instanceof Error ? error.message.split("\n")[0] : ""}`,
      );
      return 2;
    }
  }
  return findings.length > 0 ? 1 : 0;
}

if (
  process.argv[1] !== undefined &&
  fileURLToPath(import.meta.url) === process.argv[1]
)
  process.exitCode = main(process.argv.slice(2));
