import { $ } from "bun";
import { join } from "node:path";
import { cleanTree, hasPassed, rememberTree } from "./passed-trees";

const args = process.argv.slice(2);
if (args.some((each) => each !== "--unless-passed")) {
  console.error("Usage: mise run check [--unless-passed]");
  process.exit(1);
}

const tree = await cleanTree();
if (args.length > 0 && (await hasPassed(tree))) {
  console.log(`Tree ${tree?.slice(0, 8)} has passed the whole check already.`);
  process.exit(0);
}
const { exitCode } = await $`mise run ${"check:*"}`
  .cwd(join(import.meta.dir, ".."))
  .nothrow();
// A commit or an edit on the way means that nobody knows which tree was checked.
if (exitCode === 0 && tree !== undefined && tree === (await cleanTree()))
  await rememberTree(tree);
process.exit(exitCode);
