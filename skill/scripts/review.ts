// Reports the breaches of the design that can be seen in source.
//   bun review.ts <folder or file>…
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { review } from "./source-rules";

const skipped = new Set([
  "node_modules",
  "dist",
  "build",
  "out",
  "coverage",
  "public",
  "vendor",
]);
const reviewed = /(?<!\.d|\.test|\.spec|\.stories)\.(?:css|tsx|jsx|ts|js)$/;

function filesIn(path: string): readonly string[] {
  if (statSync(path).isFile()) return [path];
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) =>
    entry.name.startsWith(".") || skipped.has(entry.name)
      ? []
      : entry.isDirectory()
        ? filesIn(join(path, entry.name))
        : reviewed.test(entry.name)
          ? [join(path, entry.name)]
          : [],
  );
}

function main(targets: readonly string[]): number {
  const missing = targets.filter((path) => !existsSync(path));
  if (missing.length > 0 || targets.length === 0) {
    console.error(
      missing.length > 0
        ? `Not found: ${missing.join(", ")}`
        : "Usage: bun review.ts <folder or file>…",
    );
    return 2;
  }
  const files = targets.flatMap(filesIn);
  const findings = files.flatMap((file) =>
    review(relative(process.cwd(), file) || file, readFileSync(file, "utf8")),
  );
  for (const each of findings)
    console.log(
      `${each.file}:${each.line}  ${each.rule}  ${each.found}\n    instead: ${each.instead}`,
    );
  console.log(
    `${findings.length} ${findings.length === 1 ? "breach" : "breaches"} in ${files.length} files`,
  );
  return findings.length > 0 ? 1 : 0;
}

if (
  process.argv[1] !== undefined &&
  fileURLToPath(import.meta.url) === process.argv[1]
)
  process.exitCode = main(process.argv.slice(2));
