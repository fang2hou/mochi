import { mkdir, rm } from "node:fs/promises";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { brand } from "./brand";

const script = join(import.meta.dir, "../registry/setup/mochi.mjs");
const parts = join(import.meta.dir, "../registry/ui");

// A package runner keeps what it has fetched once, npx for good. So the package only starts the script of today.
const starter = (address: string) => `#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const answer = await fetch("${address}").catch(() => undefined);
if (!answer?.ok) {
  console.error("${address} cannot be reached.");
  process.exit(1);
}
const folder = mkdtempSync(join(tmpdir(), "${brand.name}-"));
try {
  const file = join(folder, "mochi.mjs");
  writeFileSync(file, await answer.text());
  const { status } = spawnSync(
    process.execPath,
    [file, ...process.argv.slice(2)],
    { stdio: "inherit" },
  );
  process.exitCode = status ?? 1;
} finally {
  rmSync(folder, { recursive: true, force: true });
}
`;

/** Puts the setup beside the pages: `setup.tgz` for the package runners, and the script it starts. */
export async function writeSetup(folder: string, site: string = brand.site) {
  const manifest = {
    name: brand.name,
    version: "1.0.0",
    type: "module",
    license: "MIT",
    bin: "./start.mjs",
  };
  await mkdir(folder, { recursive: true });
  await rm(join(folder, "setup.tgz"), { force: true });
  const { outputs } = await Bun.build({
    entrypoints: [script],
    target: "node",
    define: { partFiles: JSON.stringify(readdirSync(parts)) },
  });
  if (outputs[0] === undefined) throw new Error("The setup was not built");
  await Bun.write(join(folder, "setup.mjs"), outputs[0]);
  await Bun.write(
    join(folder, "setup.tgz"),
    new Bun.Archive(
      {
        "package/package.json": `${JSON.stringify(manifest, null, 2)}\n`,
        "package/start.mjs": starter(new URL("setup.mjs", site).href),
      },
      { compress: "gzip" },
    ),
  );
}
