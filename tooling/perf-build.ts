import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gzipSync } from "bun";

const production = { "process.env.NODE_ENV": '"production"' };

async function bundle(
  entry: string,
  external: string[],
  outdir?: string,
  minify: Bun.BuildConfig["minify"] = true,
) {
  const { outputs } = await Bun.build({
    entrypoints: [entry],
    minify,
    format: external.length > 0 ? "esm" : "iife",
    define: production,
    external,
    ...(outdir !== undefined && { outdir }),
  });
  return outputs;
}

export async function benchPage() {
  const folder = await mkdtemp(join(tmpdir(), "mochi-perf-"));
  // The names stay, for the trace is asked which function wanted a layout.
  await bundle("bench/page.tsx", [], folder, {
    whitespace: true,
    syntax: true,
  });
  await Bun.write(
    join(folder, "index.html"),
    `<!doctype html><html lang="en"><meta charset="utf-8"><title>bench</title><link rel="stylesheet" href="page.css"><style>.case{padding:8px}</style><body><script src="page.js"></script></body></html>`,
  );
  return {
    address: `file://${folder}/index.html`,
    remove: () => rm(folder, { recursive: true }),
  };
}

export interface Weight {
  // Of our own code, everything a part takes along included; the packages it stands on are counted apart.
  readonly js: number;
  readonly css: number;
  readonly packages: number;
}

const kilobytes = (bytes: number) => Math.round(bytes / 102.4) / 10;

async function zipped(entry: string, external: string[]) {
  const size = { js: 0, css: 0 };
  for (const output of await bundle(entry, external)) {
    const bytes = gzipSync(await output.arrayBuffer()).length;
    if (output.path.endsWith(".css")) size.css += bytes;
    else size.js += bytes;
  }
  return size;
}

const react = ["react", "react-dom", "react/jsx-runtime"];
const packages = [
  ...react,
  "@base-ui/react",
  "@base-ui/react/*",
  "motion",
  "motion/*",
  "lucide-react",
];

export async function weigh(entry: string): Promise<Weight> {
  const [own, whole] = await Promise.all([
    zipped(entry, packages),
    zipped(entry, react),
  ]);
  return {
    js: kilobytes(own.js),
    css: kilobytes(own.css),
    packages: kilobytes(Math.max(0, whole.js - own.js)),
  };
}
