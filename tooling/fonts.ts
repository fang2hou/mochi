import { mkdir, readdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { layerOrder } from "./registry-contracts";
import { type PlexFont, plexFonts, plexLine, plexWeights } from "./plex-fonts";

const root = join(import.meta.dir, "..");

async function formatted(source: string, name: string) {
  const formatter = Bun.spawn(["bun", "fmt", "--stdin-filepath", name], {
    cwd: root,
    stdin: "pipe",
    stdout: "pipe",
  });
  await formatter.stdin.write(source);
  await formatter.stdin.end();
  return new Response(formatter.stdout).text();
}

async function writeFont(font: PlexFont) {
  const source = join(
    root,
    "node_modules",
    font.package,
    "fonts/split/woff2/hinted",
  );
  const target = join(root, "preview/public/fonts", font.folder);
  await mkdir(target, { recursive: true });

  const wanted = new Set<string>();
  const rules: string[] = [];
  const copies: Promise<number>[] = [];
  for (const [style, weight] of Object.entries(plexWeights)) {
    const declared = await Bun.file(
      join(source, `${font.filePrefix}-${style}.css`),
    ).text();
    for (const [, file, range] of declared.matchAll(
      /url\("([^"]+\.woff2)"\)[^}]*?unicode-range:\s*([^;}]+)/g,
    )) {
      if (file === undefined || range === undefined) continue;
      rules.push(`@font-face {
  font-family: "${font.family}";
  font-weight: ${weight};
  font-display: swap;
  src: url("/fonts/${font.folder}/${file}") format("woff2");
${plexLine.map((line) => `  ${line};\n`).join("")}  unicode-range: ${range.trim()};
}`);
      if (!font.inPreview) continue;
      copies.push(Bun.write(join(target, file), Bun.file(join(source, file))));
      wanted.add(file);
    }
  }
  const stale = (await readdir(target)).filter(
    (file) => file.endsWith(".woff2") && !wanted.has(file),
  );
  const licence = await Bun.file(
    join(root, "node_modules", font.package, "LICENSE.txt"),
  ).text();
  await Promise.all([
    ...copies,
    ...stale.map((file) => rm(join(target, file))),
    Bun.write(join(target, "OFL.txt"), licence.replaceAll("\r\n", "\n")),
  ]);
  const sheet = Bun.file(join(root, "registry/ui", font.sheet));
  const written = await formatted(
    `${layerOrder}\n\n${rules.join("\n\n")}\n`,
    font.sheet,
  );
  if ((await sheet.text().catch(() => "")) !== written)
    await Bun.write(sheet, written);
  console.log(`${font.sheet}: ${rules.length} files`);
}

await Promise.all(plexFonts.map(writeFont));
