import { afterAll, beforeAll, expect, setDefaultTimeout, test } from "bun:test";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { packageName } from "../registry/setup/command";
import { writePackage } from "./setup-package";

let scratch = "";
let npm: ReturnType<typeof Bun.serve>;

// Each test starts several processes, which a busy machine makes wait.
setDefaultTimeout(30_000);

async function newApp(files: Readonly<Record<string, string>>, more = {}) {
  const folder = await mkdtemp(join(scratch, "app-"));
  const dependencies = {
    react: "^19.0.0",
    "@base-ui/react": "^99.0.0",
    "lucide-react": "^99.0.0",
    ...more,
  };
  await Promise.all(
    Object.entries({
      ...files,
      "package.json": JSON.stringify({ dependencies }),
    }).map(([path, text]) => Bun.write(join(folder, path), text)),
  );
  return {
    folder,
    textOf: (path: string) => Bun.file(join(folder, path)).text(),
    mochi: (version: string, ...given: readonly string[]) =>
      mochiIn(folder, version, given),
  };
}

const viteApp = (more = {}) =>
  newApp(
    {
      "index.html": '<script type="module" src="/src/main.tsx"></script>',
      "src/main.tsx": 'import { Button } from "./ui/button";\n',
    },
    more,
  );

async function mochiIn(cwd: string, version: string, given: readonly string[]) {
  const child = Bun.spawn(
    ["node", join(scratch, version, "mochi.mjs"), ...given],
    {
      cwd,
      // Without npm's answer the command would clone from GitHub.
      env: {
        ...process.env,
        npm_config_registry: npm.url.href,
        GIT_ALLOW_PROTOCOL: "file",
      },
      stdout: "pipe",
      stderr: "pipe",
      timeout: 20_000,
    },
  );
  const [exitCode, ...said] = await Promise.all([
    child.exited,
    new Response(child.stdout).text(),
    new Response(child.stderr).text(),
  ]);
  return { exitCode, said: said.join("") };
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
    hostname: "127.0.0.1",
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
});

afterAll(async () => {
  await npm.stop(true);
  await rm(scratch, { recursive: true, force: true });
});

test("the package adds a part with all it needs, once", async () => {
  const { mochi, textOf } = await viteApp();
  const added = await mochi("0.0.1", "add", "button");
  expect(added).toMatchObject({ exitCode: 0 });
  expect(added.said).not.toContain("GitHub");
  expect(await textOf("src/main.tsx")).toContain("./ui/parts-base.css");
  expect(await textOf("AGENTS.md")).toContain(`npx ${packageName}@latest add`);
  expect(JSON.parse(await textOf("src/ui/mochi.json"))).toMatchObject({
    version: "0.0.1",
  });
  expect((await mochi("0.0.1", "button")).said).toContain("up to date");
});

test("a screen comes with its parts into a folder of its own, and is never touched again", async () => {
  const { folder, mochi, textOf } = await viteApp({
    "@floating-ui/dom": "^99.0.0",
    motion: "^99.0.0",
  });
  const path = "src/components/screens/connections/connections.tsx";
  const added = await mochi("0.0.1", "add", "connections");
  expect(added).toMatchObject({ exitCode: 0 });
  expect(added.said).toContain(`<Services /> of ${path}`);
  const code = await textOf(path);
  expect(code).toContain('from "../../../ui/list"');
  expect(code).not.toContain("@/registry");
  expect(await textOf("src/ui/list.tsx")).not.toBe("");
  await Bun.write(join(folder, path), `${code}// Ours.\n`);
  const again = await mochi("0.0.2", "add", "connections");
  expect(again.said).toContain("there already");
  expect(await textOf(path)).toEndWith("// Ours.\n");
});

test("a later package updates against the version npm still has, and an earlier one refuses", async () => {
  const { folder, mochi, textOf } = await viteApp();
  expect(await mochi("0.0.1", "add", "button")).toMatchObject({ exitCode: 0 });
  const css = `/* Ours. */\n${await textOf("src/ui/button.css")}`;
  await Bun.write(join(folder, "src/ui/button.css"), css);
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
  const { mochi } = await viteApp();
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
  const { folder, textOf } = await newApp(
    {
      "app/layout.tsx": "export default 1;\n",
      "pages/_app.tsx": "export default 1;\n",
    },
    { next: "^16.0.0" },
  );
  const unclear = await mochiIn(scratch, "0.0.2", [
    "add",
    "button",
    "--cwd",
    folder,
  ]);
  expect(unclear.exitCode).toBe(1);
  expect(unclear.said).toContain("app/layout.tsx and pages/_app.tsx");
  expect(unclear.said).toContain("--entry");

  const given = ["button", "-c", folder, "--entry", "pages/_app.tsx"];
  expect(await mochiIn(scratch, "0.0.2", given)).toMatchObject({ exitCode: 0 });
  expect(await textOf("pages/_app.tsx")).toContain("mochi-pages.css");
  expect(await textOf("components/ui/mochi-pages.css")).toContain("button.css");
  expect(await textOf("components/ui/button.tsx")).not.toMatch(
    /^import ".*\.css"/m,
  );
});
