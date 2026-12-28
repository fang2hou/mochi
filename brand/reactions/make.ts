import { mkdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { acting } from "./acting";
import { filmed, mostBytes, type Reaction } from "./film";
import { show } from "./show";
import { wording } from "./wording";

const emoji = join(import.meta.dir, "emoji");
const [only = "", folder] = process.argv.slice(2);

// With as many colours as the size of the file allows.
async function made(reaction: Reaction) {
  const to = join(emoji, `${reaction.name}.gif`);
  for (const colours of [48, 40, 32, 26, 20]) {
    const pictures = await filmed(reaction, to, colours);
    const bytes = Bun.file(to).size;
    if (bytes >= mostBytes) continue;
    const seconds = reaction.beats.reduce((sum, beat) => sum + beat, 0) / 100;
    console.log(
      `${reaction.name}: ${pictures.length} pictures, ${seconds} s, ${colours} colours, ${(bytes / 1024).toFixed(0)} KB`,
    );
    return { ...reaction, pictures };
  }
  throw new Error(`${reaction.name} is too large for Slack`);
}

if (only === "") await rm(emoji, { recursive: true, force: true });
await mkdir(emoji, { recursive: true });
const all = (list: readonly Reaction[]) =>
  Promise.all(list.filter(({ name }) => name.includes(only)).map(made));
const [acts, words] = await Promise.all([all(acting), all(wording)]);
if (folder !== undefined) await show(folder, emoji, acts, words);
