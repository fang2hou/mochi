import { chmod, copyFile, mkdir, rm } from "node:fs/promises";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { namesOf, sourceOf } from "../registry/setup/known-names";
import { brand } from "./brand";

const setup = join(import.meta.dir, "../registry/setup");
const parts = join(import.meta.dir, "../registry/ui");
const root = join(import.meta.dir, "..");

function namesToday(files: readonly string[]): readonly string[] {
  const { classes, ofMochi } = namesOf(
    files
      .filter((file) => file.endsWith(".css"))
      .map((file) =>
        sourceOf(
          file,
          readFileSync(join(parts, file), "utf8"),
          file.replace(/\.css$/, ""),
        ),
      ),
  );
  return [...ofMochi, ...classes].sort();
}

async function setupBundle() {
  const files = readdirSync(parts);
  const { outputs } = await Bun.build({
    entrypoints: [join(setup, "mochi.mjs")],
    target: "node",
    format: "esm",
    define: {
      partFiles: JSON.stringify(files),
      namesToday: JSON.stringify(namesToday(files)),
    },
  });
  if (outputs[0] === undefined) throw new Error("The setup was not built");
  return outputs[0];
}

/** Puts the setup beside the pages: `setup.tgz` for the package runners, and the script it starts. */
export async function writeSetup(folder: string, site: string = brand.site) {
  const manifest = {
    name: brand.name,
    version: "1.0.0",
    type: "module",
    license: "MIT",
    bin: "./start.mjs",
  };
  const starter = await Bun.file(join(setup, "start.mjs")).text();
  await mkdir(folder, { recursive: true });
  await rm(join(folder, "setup.tgz"), { force: true });
  await Bun.write(join(folder, "setup.mjs"), await setupBundle());
  await Bun.write(
    join(folder, "setup.tgz"),
    new Bun.Archive(
      {
        "package/package.json": `${JSON.stringify(manifest, null, 2)}\n`,
        "package/start.mjs": starter.replaceAll(brand.site, site),
      },
      { compress: "gzip" },
    ),
  );
}

if (import.meta.main) {
  const folder = join(root, "dist/npm");
  const binary = join(folder, "mochi.mjs");
  const bundle = await setupBundle();
  await mkdir(folder, { recursive: true });
  await Bun.write(binary, bundle);
  await chmod(binary, 0o755);
  await Promise.all([
    copyFile(join(setup, "npm-package.json"), join(folder, "package.json")),
    copyFile(join(root, "README.md"), join(folder, "README.md")),
    copyFile(join(root, "LICENSE"), join(folder, "LICENSE")),
  ]);
  console.log("Staged the npm package in dist/npm. Nothing was published.");
}
