import { mkdir, rm } from "node:fs/promises";
import { availableParallelism } from "node:os";
import { join } from "node:path";
import { filmed, mostBytes, type Reaction } from "./film";
import { groups } from "./set";
import { show, type Shown } from "./show";

const emoji = join(import.meta.dir, "emoji");
const [only = "", folder] = process.argv.slice(2);
const wanted = new Set(only.split(",").filter(Boolean));

// With as many colours as the size of the file allows.
async function made(reaction: Reaction): Promise<Shown> {
  const to = join(emoji, `${reaction.name}.gif`);
  for (const colours of [56, 44, 34, 26, 20]) {
    const pictures = await filmed(reaction, to, colours);
    const bytes = Bun.file(to).size;
    if (bytes >= mostBytes) continue;
    console.log(
      `${reaction.name}: ${pictures.length} pictures, ${colours} colours, ${bytes} bytes`,
    );
    return { ...reaction, pictures };
  }
  throw new Error(`${reaction.name} is too large for Slack`);
}

if (wanted.size === 0) await rm(emoji, { recursive: true, force: true });
await mkdir(emoji, { recursive: true });
const waiting = groups
  .flatMap(({ reactions }) => reactions)
  .filter(
    ({ name }) => wanted.size === 0 || wanted.has(name.replace("mochi-", "")),
  );
const done = new Map<string, Shown>();
// Side by side, and half of the machine is left to others.
await Promise.all(
  Array.from({ length: Math.ceil(availableParallelism() / 4) }, async () => {
    for (let next = waiting.shift(); next; next = waiting.shift())
      done.set(next.name, await made(next));
  }),
);
if (folder !== undefined)
  await show(
    folder,
    emoji,
    groups.map(({ title, reactions }) => ({
      title,
      reactions: reactions.flatMap(({ name }) => done.get(name) ?? []),
    })),
  );
