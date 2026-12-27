import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { prefecturesOf } from "./japan-post";

// Writes the postal codes of Japan as files for `addressFiles`. Japan Post brings both lists up to date every month.

const site = "https://www.post.japanpost.jp/service/search/zipcode/download";
const sources = {
  codes: { address: `${site}/utf/zip/utf_ken_all.zip`, encoding: "utf-8" },
  offices: {
    address: `${site}/office/zip/jigyosyo.zip`,
    encoding: "shift_jis",
  },
} as const;

const target = join(import.meta.dir, "../preview/public/addresses/japan");

// No field holds a line break.
const rowsOf = (text: string) =>
  text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .filter((line) => line !== "")
    .map((line) =>
      [...line.matchAll(/"([^"]*)"|([^",]+)/g)].map(
        ([, quoted, bare]) => quoted ?? bare ?? "",
      ),
    );

async function load(
  folder: string,
  name: keyof typeof sources,
): Promise<readonly (readonly string[])[]> {
  const { address, encoding } = sources[name];
  const answer = await fetch(address);
  if (!answer.ok) throw new Error(`${address}: ${answer.status}`);
  const archive = join(folder, `${name}.zip`);
  await Bun.write(archive, answer);
  const unpacked = Bun.spawn(["unzip", "-p", archive], { stdout: "pipe" });
  const bytes = await new Response(unpacked.stdout).arrayBuffer();
  if ((await unpacked.exited) !== 0)
    throw new Error(`${address} is no archive`);
  return rowsOf(new TextDecoder(encoding).decode(bytes));
}

const folder = await mkdtemp(join(tmpdir(), "addresses-"));
try {
  const [codes, offices] = await Promise.all([
    load(folder, "codes"),
    load(folder, "offices"),
  ]);
  const prefectures = prefecturesOf(codes, offices);
  await rm(target, { recursive: true, force: true });
  await mkdir(target, { recursive: true });
  const lines = (items: readonly unknown[]) =>
    `[\n${items.map((item) => JSON.stringify(item)).join(",\n")}\n]\n`;
  await Promise.all([
    Bun.write(
      join(target, "index.json"),
      lines(prefectures.map(({ index }) => index)),
    ),
    ...prefectures.flatMap(({ id, towns, specials }) => [
      Bun.write(
        join(target, `${id}.json`),
        `{\n${Object.entries(towns)
          .map(
            ([city, list]) => `${JSON.stringify(city)}:${JSON.stringify(list)}`,
          )
          .join(",\n")}\n}\n`,
      ),
      Bun.write(join(target, `${id}-special.json`), lines(specials)),
    ]),
  ]);
  console.log(
    `${prefectures.length} prefectures from ${codes.length} codes and ${offices.length} offices`,
  );
} finally {
  await rm(folder, { recursive: true, force: true });
}
