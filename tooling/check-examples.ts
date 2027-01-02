import { cp, mkdir, mkdtemp, readdir, rm, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { examplesOfPage } from "../preview/example-code";
import { isScreen, type RegistryItem } from "./registry-items";
import { writePackage } from "./setup-package";

// Compiles all parts and the code of every example as a new project would: the parts in `ui` beside it, and nothing of the
// preview. In an app beside them the command of the package adds a screen of each topic, and that has to compile as well.
const root = join(import.meta.dir, "..");
const demoFolder = join(root, "preview/demos");

// What Vite writes for a new React project in TypeScript.
const compilerOptions = {
  target: "es2023",
  lib: ["ES2023", "DOM", "DOM.Iterable"],
  module: "esnext",
  types: ["vite/client"],
  skipLibCheck: true,
  moduleResolution: "bundler",
  allowImportingTsExtensions: true,
  verbatimModuleSyntax: true,
  moduleDetection: "force",
  noEmit: true,
  jsx: "react-jsx",
  strict: true,
  noUnusedLocals: true,
  noUnusedParameters: true,
  erasableSyntaxOnly: true,
  noFallthroughCasesInSwitch: true,
};

interface Manifest {
  readonly dependencies: Readonly<Record<string, string>>;
}

async function screensTaken(project: string): Promise<readonly string[]> {
  const { items } = (await Bun.file(join(root, "registry.json")).json()) as {
    readonly items: readonly RegistryItem[];
  };
  const { dependencies } = (await Bun.file(
    join(root, "package.json"),
  ).json()) as Manifest;
  const ofTopics = Map.groupBy(
    items.filter(isScreen),
    ({ categories }) => categories?.[1],
  );
  const names = [...ofTopics.values()].flatMap(([first]) => first?.name ?? []);
  const app = join(project, "src/app");
  await writePackage(join(project, "package"));
  await Bun.write(join(app, "package.json"), JSON.stringify({ dependencies }));
  const adding = Bun.spawn(
    [
      "node",
      join(project, "package/mochi.mjs"),
      ...["add", ...names, "--yes", "--no-agents"],
    ],
    { cwd: app, stdout: "pipe", stderr: "inherit" },
  );
  const said = await new Response(adding.stdout).text();
  if ((await adding.exited) !== 0) throw new Error(said);
  return names.map((name) =>
    join("src/app/components/screens", name, `${name}.tsx`),
  );
}

const start = performance.now();
const project = await mkdtemp(join(tmpdir(), "examples-"));
let failed: boolean;
try {
  await symlink(join(root, "node_modules"), join(project, "node_modules"));
  await Bun.write(
    join(project, "tsconfig.json"),
    JSON.stringify({
      compilerOptions,
      include: ["src/**/*.tsx", "src/ui/*.ts"],
    }),
  );
  const pages = (await readdir(demoFolder)).filter((file) =>
    file.endsWith(".tsx"),
  );
  const written = await Promise.all(
    pages.map(async (page) => {
      const file = join(demoFolder, page);
      const examples = await examplesOfPage(file);
      const paths: string[] = [];
      for (const { id, code } of examples)
        for (const [language, text] of Object.entries(code)) {
          const folder = join("src", basename(page, ".tsx"), language);
          await mkdir(join(project, folder), { recursive: true });
          const path = join(folder, `${id}.tsx`);
          await Bun.write(join(project, path), text);
          paths.push(path);
        }
      for (const folder of new Set(
        paths.map((path) => join(project, path, "..")),
      ))
        await symlink(join(root, "registry/ui"), join(folder, "ui"));
      return paths;
    }),
  );
  // Copied, for what lies behind a link is not in the project.
  const parts = (await readdir(join(root, "registry/ui")))
    .filter((file) => /(?<!\.test)\.tsx?$/.test(file))
    .map((file) => join("src/ui", file));
  await cp(join(root, "registry/ui"), join(project, "src/ui"), {
    recursive: true,
  });
  const taken = await screensTaken(project);
  const paths = written.flat();
  const check = Bun.spawn(
    [
      "bun",
      "check",
      "--no-follow-imports",
      "--no-pretty",
      "--all",
      ...parts,
      ...paths,
      ...taken,
    ],
    { cwd: project, stdout: "inherit", stderr: "inherit" },
  );
  failed = (await check.exited) !== 0;
  const seconds = ((performance.now() - start) / 1000).toFixed(1);
  console.log(
    `${paths.length} codes of examples and ${taken.length} screens of the command ${failed ? "do not all compile" : "compile"}, ${seconds} s`,
  );
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  failed = true;
} finally {
  await rm(project, { recursive: true, force: true });
}
process.exit(failed ? 1 : 0);
