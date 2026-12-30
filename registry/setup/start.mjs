#!/usr/bin/env node
// Fetches the setup of mochi from its site and starts it: a package runner keeps what it has fetched once, so it is this
// file that is kept. In the root of a project it goes away once it is done, unless --keep is given.
import { spawnSync } from "node:child_process";
import { mkdtempSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

const address = "https://mochi.fang2hou.com/setup.mjs";
const given = process.argv.slice(2);
const answer = await fetch(address).catch(() => undefined);
if (!answer?.ok) {
  console.error(`${address} cannot be reached.`);
  process.exit(1);
}
const folder = mkdtempSync(join(tmpdir(), "mochi-"));
try {
  const file = join(folder, "mochi.mjs");
  writeFileSync(file, await answer.text());
  const { status } = spawnSync(
    process.execPath,
    [file, ...given.filter((each) => each !== "--keep")],
    { stdio: "inherit" },
  );
  process.exitCode = status ?? 1;
} finally {
  rmSync(folder, { recursive: true, force: true });
}
const own = realpathSync(process.argv[1]);
if (
  process.exitCode === 0 &&
  dirname(own) === realpathSync(".") &&
  given[0] !== "check" &&
  !given.some((each) => each === "--keep" || each === "--dry-run")
)
  rmSync(own);
