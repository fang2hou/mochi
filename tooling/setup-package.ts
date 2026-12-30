import { $ } from "bun";
import { copyFile, mkdir, rm } from "node:fs/promises";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { namesOf, sourceOf } from "../registry/setup/known-names";
import { distTagOf } from "../registry/setup/versions";
import { brand } from "./brand";
import type { RegistryItem } from "./registry-items";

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

async function setupBundle(distTag = "latest") {
  const files = readdirSync(parts);
  const { outputs } = await Bun.build({
    entrypoints: [join(setup, "mochi.mjs")],
    target: "node",
    format: "esm",
    define: {
      partFiles: JSON.stringify(files),
      packageTag: JSON.stringify(distTag),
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

const changesPage = "skill/references/changes.md";

/** Puts the npm package into a folder: the setup, and the parts in the places they have in the repository. */
export async function writePackage(folder: string, version?: string) {
  const { items } = (await Bun.file(join(root, "registry.json")).json()) as {
    readonly items: readonly RegistryItem[];
  };
  // Its script would fetch the setup that is running already.
  const offered = items.filter(({ name }) => name !== "setup");
  const paths = new Set(
    offered.flatMap(({ files = [] }) => files.map(({ path }) => path)),
  );
  const manifest = (await Bun.file(join(setup, "npm-package.json")).json()) as {
    readonly version: string;
  };
  const ownVersion = version ?? manifest.version;
  const [commit = "", date = ""] = (
    await $`git log -1 --format=%H,%cs`.cwd(root).text()
  )
    .trim()
    .split(",");
  await rm(folder, { recursive: true, force: true });
  await mkdir(folder, { recursive: true });
  await Promise.all([
    Bun.write(
      join(folder, "mochi.mjs"),
      await setupBundle(distTagOf(ownVersion)),
      { mode: 0o755 },
    ),
    Bun.write(
      join(folder, "package.json"),
      `${JSON.stringify({ ...manifest, version: ownVersion, source: { commit, date } }, null, 2)}\n`,
    ),
    Bun.write(
      join(folder, "registry.json"),
      JSON.stringify({ items: offered }),
    ),
    copyFile(join(setup, "npm-readme.md"), join(folder, "README.md")),
    ...["LICENSE", changesPage, ...paths].map((path) =>
      Bun.write(join(folder, path), Bun.file(join(root, path))),
    ),
  ]);
}

if (import.meta.main) {
  const [version] = process.argv.slice(2);
  await writePackage(join(root, "dist/npm"), version);
  console.log("The package is in dist/npm. Nothing was published.");
}
