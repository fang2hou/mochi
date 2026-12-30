// The repository of mochi as the setup reads it: a clone without the files, which come in one go as they are asked for.
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const repository = "https://github.com/fang2hou/mochi.git";
export const partsFolder = "registry/ui";

/** Said to the user as it is, without a stack. */
export class Refusal extends Error {}

export interface PastFile {
  readonly id: string;
  /** The commit that brought it. */
  readonly commit: string;
}

export interface Library {
  /** The version of the package; nothing for a commit. */
  readonly version?: string;
  readonly commit: string;
  readonly date: string;
  /** The names of the parts at a commit, each with the id of its text. */
  readonly filesAt: (commit: string) => ReadonlyMap<string, string>;
  /** All that a file has been, the latest first. */
  readonly history: ReadonlyMap<string, readonly PastFile[]>;
  readonly has: (commit: string) => boolean;
  readonly dateOf: (commit: string) => string;
  /** The subjects of a commit and all before it. */
  readonly subjectsTo: (commit: string) => string;
  readonly read: (ids: Iterable<string>) => ReadonlyMap<string, string>;
  readonly textAt: (commit: string, path: string) => string | undefined;
  readonly close: () => void;
}

function run(args: readonly string[], input?: string): Buffer {
  return execFileSync("git", args, {
    env: { ...process.env, GIT_TERMINAL_PROMPT: "0" },
    ...(input === undefined ? {} : { input }),
    maxBuffer: 1 << 29,
    stdio: ["pipe", "pipe", "pipe"],
  });
}

const reasonOf = (error: unknown) =>
  String((error as { stderr?: Buffer }).stderr ?? "")
    .split("\n")
    .find((line) => /^(?:fatal|error)/.test(line)) ?? String(error);

export function openLibrary(from: string, wanted?: string): Library {
  const folder = mkdtempSync(join(tmpdir(), "mochi-"));
  const close = () => rmSync(folder, { recursive: true, force: true });
  const git = (...args: readonly string[]) =>
    run(["--git-dir", folder, ...args]).toString("utf8");
  const attempt = (...args: readonly string[]) => {
    try {
      return git(...args).trim();
    } catch {
      return undefined;
    }
  };
  const isFar = /^(?:https?|ssh):/.test(from);
  const fetchAll = (ids: readonly string[]) =>
    run(
      [
        ...["--git-dir", folder, "-c", "fetch.negotiationAlgorithm=noop"],
        ...["fetch", "--quiet", "--no-tags", "--no-write-fetch-head"],
        ...["--filter=blob:none", "--stdin", "origin"],
      ],
      `${ids.join("\n")}\n`,
    );
  try {
    run([
      ...["clone", "--quiet", "--bare", "--single-branch"],
      ...(isFar ? ["--filter=blob:none"] : []),
      ...[from, folder],
    ]);
  } catch (error) {
    close();
    throw new Refusal(
      (error as { code?: string }).code === "ENOENT"
        ? "This needs git, which is not here: https://git-scm.com"
        : `mochi cannot be fetched from ${from}: ${reasonOf(error)}`,
    );
  }
  const has = (commit: string) =>
    attempt("cat-file", "-e", `${commit}^{commit}`) !== undefined;
  const target = wanted ?? "HEAD";
  if (!has(target) && /^[\da-f]{40}$/.test(target))
    try {
      fetchAll([target]);
    } catch {
      // Said below.
    }
  const commit = attempt("rev-parse", "--verify", `${target}^{commit}`);
  if (commit === undefined) {
    close();
    throw new Refusal(`mochi has no commit ${target}.`);
  }

  const history = new Map<string, PastFile[]>();
  let brought = "";
  for (const line of git(
    ...["log", "--raw", "--no-abbrev", "--no-renames", "--diff-filter=AM"],
    ...["--format=@%H", "HEAD", commit, "--", partsFolder],
  ).split("\n")) {
    if (line.startsWith("@")) brought = line.slice(1);
    const [about = "", path = ""] = line.split("\t");
    const name = path.slice(partsFolder.length + 1);
    const id = about.split(" ")[3];
    if (id === undefined || name === "" || name.includes("/")) continue;
    history.set(name, [...(history.get(name) ?? []), { id, commit: brought }]);
  }

  const known = new Map<string, string>();
  const read = (ids: Iterable<string>) => {
    const asked = [...new Set(ids)];
    const missing = asked.filter((id) => !known.has(id));
    if (missing.length > 0) {
      if (isFar) fetchAll(missing);
      const answer = run(
        ["--git-dir", folder, "cat-file", "--batch"],
        `${missing.join("\n")}\n`,
      );
      let at = 0;
      for (const id of missing) {
        const end = answer.indexOf(10, at);
        const size = Number(answer.toString("utf8", at, end).split(" ")[2]);
        known.set(id, answer.toString("utf8", end + 1, end + 1 + size));
        at = end + size + 2;
      }
    }
    return new Map(asked.map((id) => [id, known.get(id) ?? ""]));
  };

  return {
    commit,
    date: git("log", "-1", "--format=%cs", commit).trim(),
    history,
    has,
    dateOf: (of) => git("log", "-1", "--format=%cs", of).trim(),
    subjectsTo: (of) => git("log", "--format=%s", of),
    filesAt: (of) =>
      new Map(
        (attempt("ls-tree", `${of}:${partsFolder}`) ?? "")
          .split("\n")
          .flatMap((line) => {
            const [about = "", name = ""] = line.split("\t");
            const [, kind, id = ""] = about.split(" ");
            return kind === "blob" ? [[name, id] as const] : [];
          }),
      ),
    read,
    textAt: (of, path) => {
      const id = attempt("rev-parse", "--verify", `${of}:${path}`);
      return id === undefined ? undefined : read([id]).get(id);
    },
    close,
  };
}
