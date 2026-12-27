import { $ } from "bun";
import { join } from "node:path";

const root = join(import.meta.dir, "..");
const kept = 50;

export const withTree = (
  trees: readonly string[],
  tree: string,
): readonly string[] =>
  [...trees.filter((each) => each !== tree), tree].slice(-kept);

const git = async (...given: readonly string[]) =>
  (await $`git ${given}`.cwd(root).quiet().text()).trim();

// All worktrees share this folder.
const record = async () =>
  Bun.file(
    join(
      await git("rev-parse", "--path-format=absolute", "--git-common-dir"),
      "mochi-passed-trees",
    ),
  );

async function passedTrees(): Promise<readonly string[]> {
  const file = await record();
  return (await file.exists()) ? (await file.text()).trim().split("\n") : [];
}

// What is not committed belongs to no tree.
export const cleanTree = async (): Promise<string | undefined> =>
  (await git("status", "--porcelain")) === ""
    ? git("rev-parse", "HEAD^{tree}")
    : undefined;

export const hasPassed = async (tree: string | undefined): Promise<boolean> =>
  tree !== undefined && (await passedTrees()).includes(tree);

export async function rememberTree(tree: string): Promise<void> {
  const trees = withTree(await passedTrees(), tree);
  await (await record()).write(`${trees.join("\n")}\n`);
}
