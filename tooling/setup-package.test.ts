import { afterAll, beforeAll, expect, test } from "bun:test";
import { $ } from "bun";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { packageName } from "../registry/setup/command";
import { writePackage } from "./setup-package";

let scratch = "";
let npm: ReturnType<typeof Bun.serve>;

const app = () => join(scratch, "app");
const textOf = (path: string) => Bun.file(join(app(), path)).text();

async function mochi(version: string, ...given: readonly string[]) {
  const { exitCode, stdout, stderr } =
    await $`node ${join(scratch, version, "mochi.mjs")} ${given}`
      .cwd(app())
      .env({ ...process.env, npm_config_registry: npm.url.href })
      .nothrow()
      .quiet();
  return { exitCode, said: stdout.toString() + stderr.toString() };
}

beforeAll(async () => {
  scratch = await mkdtemp(join(tmpdir(), "mochi-package-"));
  await Promise.all(
    ["0.0.1", "0.0.2"].map((version) =>
      writePackage(join(scratch, version), version),
    ),
  );
  const later = join(scratch, "0.0.2");
  const manifest = await Bun.file(join(later, "package.json")).text();
  await Bun.write(
    join(later, "package.json"),
    manifest.replace(/"commit": "\w+"/, `"commit": "${"f".repeat(40)}"`),
  );
  for (const name of ["button.css", "press.ts"]) {
    const file = Bun.file(join(later, "registry/ui", name));
    await Bun.write(file, `${await file.text()}\n/* Later. */\n`);
  }

  const files = await Array.fromAsync(
    new Bun.Glob("**/*").scan({ cwd: join(scratch, "0.0.1") }),
  );
  const contents = await Promise.all(
    files.map(async (path): Promise<[string, string]> => [
      `package/${path}`,
      await Bun.file(join(scratch, "0.0.1", path)).text(),
    ]),
  );
  const packed = await new Bun.Archive(Object.fromEntries(contents), {
    compress: "gzip",
  }).bytes();
  npm = Bun.serve({
    port: 0,
    fetch: ({ url }) =>
      url.endsWith(".tgz")
        ? new Response(packed)
        : url.endsWith(`/${packageName.replace("/", "%2f")}/0.0.1`)
          ? Response.json({
              dist: {
                tarball: `${npm.url.href}one.tgz`,
                integrity: `sha512-${new Bun.CryptoHasher("sha512").update(packed).digest("base64")}`,
              },
            })
          : new Response("", { status: 404 }),
  });

  await mkdir(join(app(), "src"), { recursive: true });
  const installed = {
    react: "^19.0.0",
    "@base-ui/react": "^99.0.0",
    "lucide-react": "^99.0.0",
  };
  await Bun.write(
    join(app(), "package.json"),
    JSON.stringify({ dependencies: installed }),
  );
  await Bun.write(
    join(app(), "index.html"),
    '<script type="module" src="/src/main.tsx"></script>',
  );
  await Bun.write(
    join(app(), "src/main.tsx"),
    'import { Button } from "./ui/button";\n',
  );
});

afterAll(async () => {
  await npm.stop(true);
  await rm(scratch, { recursive: true, force: true });
});

test("the package adds, and a later one updates against the version npm still has", async () => {
  const added = await mochi("0.0.1", "add", "button");
  expect(added).toMatchObject({ exitCode: 0 });
  expect(added.said).not.toContain("GitHub");
  expect(await textOf("src/main.tsx")).toContain("./ui/parts-base.css");
  expect(await textOf("AGENTS.md")).toContain(`npx ${packageName}@latest add`);
  expect(JSON.parse(await textOf("src/ui/mochi.json"))).toMatchObject({
    version: "0.0.1",
  });
  expect((await mochi("0.0.1", "button")).said).toContain("up to date");

  const css = `/* Ours. */\n${await textOf("src/ui/button.css")}`;
  await Bun.write(join(app(), "src/ui/button.css"), css);
  const updated = await mochi("0.0.2", "update");
  expect(updated).toMatchObject({ exitCode: 0 });
  expect(updated.said).toContain("from npm");
  expect(await textOf("src/ui/button.css")).toBe(`${css}\n/* Later. */\n`);
  expect(await textOf("src/ui/press.ts")).toEndWith("/* Later. */\n");
  expect(JSON.parse(await textOf("src/ui/mochi.json"))).toMatchObject({
    version: "0.0.2",
  });

  const back = await mochi("0.0.1", "update");
  expect(back.exitCode).toBe(1);
  expect(back.said).toContain("Run npx");
});

test("what is wrong is said in one line, with what to do", async () => {
  for (const [given, answer] of [
    [["add"], "Name the parts to add"],
    [["add", "buton"], "Did you mean button?"],
    [["udpate"], "Did you mean update?"],
    [["--nothing"], "--help shows"],
    [["add", "button", "--entry", "none.tsx"], "is not there"],
  ] as const) {
    const { exitCode, said } = await mochi("0.0.2", ...given);
    expect(exitCode).toBe(1);
    expect(said).toContain(answer);
    expect(said.trim()).not.toContain("\n");
  }
});

test("two routers of Next.js are left to the reader, and the Pages Router gets its sheets in one", async () => {
  const next = join(scratch, "next");
  await Promise.all([
    Bun.write(
      join(next, "package.json"),
      JSON.stringify({
        dependencies: {
          next: "^16.0.0",
          react: "^19.0.0",
          "@base-ui/react": "^99.0.0",
          "lucide-react": "^99.0.0",
        },
      }),
    ),
    Bun.write(join(next, "app/layout.tsx"), "export default 1;\n"),
    Bun.write(join(next, "pages/_app.tsx"), "export default 1;\n"),
  ]);
  const unclear = await mochi("0.0.2", "add", "button", "--cwd", next);
  expect(unclear.exitCode).toBe(1);
  expect(unclear.said).toContain("app/layout.tsx and pages/_app.tsx");
  expect(unclear.said).toContain("--entry");

  const given = ["button", "-c", next, "--entry", "pages/_app.tsx"];
  expect(await mochi("0.0.2", ...given)).toMatchObject({ exitCode: 0 });
  const inNext = (path: string) => Bun.file(join(next, path)).text();
  expect(await inNext("pages/_app.tsx")).toContain("mochi-pages.css");
  expect(await inNext("components/ui/mochi-pages.css")).toContain("button.css");
  expect(await inNext("components/ui/button.tsx")).not.toMatch(
    /^import ".*\.css"/m,
  );
});
