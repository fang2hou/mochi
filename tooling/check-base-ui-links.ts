import { Glob } from "bun";
import { join } from "node:path";
import { partsReader } from "../preview/part-props";

const folder = join(import.meta.dir, "../registry/ui");
const files = new Map<string, string>();
for await (const name of new Glob("*.{ts,tsx}").scan(folder))
  files.set(name, await Bun.file(join(folder, name)).text());

const { partsOf, basisOf } = partsReader(files);
const addresses = new Set(
  [...files.keys()]
    .flatMap((file) => [
      ...partsOf(file).flatMap(({ also }) => also),
      ...[basisOf(file) ?? []].flat(),
    ])
    .flatMap(({ address }) => address ?? []),
);

const pages = Map.groupBy(addresses, (address) => address.split("#")[0] ?? "");
const lost = await Promise.all(
  [...pages].map(async ([page, wanted]) => {
    const answer = await fetch(page);
    if (!answer.ok) return [`${page}: ${answer.status}`];
    const text = await answer.text();
    return wanted.filter((address) => {
      const section = address.split("#")[1];
      return section !== undefined && !text.includes(`id="${section}"`);
    });
  }),
);

for (const address of lost.flat()) console.error(address);
if (lost.flat().length > 0) process.exit(1);
console.log(
  `${addresses.size} addresses on ${pages.size} pages of the Base UI docs: all there`,
);
