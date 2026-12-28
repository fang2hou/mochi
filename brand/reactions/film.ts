import { $ } from "bun";
import { defs } from "./mochi";
import { canvas } from "./shapes";

export interface Reaction {
  readonly name: string;
  readonly meaning: string;
  readonly word: readonly string[];
  // Each picture and how long it stands, in hundredths of a second. The first one says the word.
  readonly beats: readonly number[];
  readonly draw: (seconds: number) => string;
}

const finer = 4;
const columns = 8;
const least = 128;
// Below 128 KB however they are counted.
export const mostBytes = 127_000;
export const mostFrames = 50;

export type Picture = Uint8Array;

export async function painted(
  arts: readonly string[],
): Promise<readonly Picture[]> {
  const rows = Math.ceil(arts.length / columns);
  const [wide, tall] = [columns * canvas * finer, rows * canvas * finer];
  const cells = arts.map(
    (art, index) =>
      `<svg x="${(index % columns) * canvas}" y="${Math.floor(index / columns) * canvas}" width="${canvas}" height="${canvas}" viewBox="0 0 ${canvas} ${canvas}">${art}</svg>`,
  );
  const sheet = `<svg xmlns="http://www.w3.org/2000/svg" width="${wide}" height="${tall}" viewBox="0 0 ${wide / finer} ${tall / finer}">${defs}${cells.join("")}</svg>`;
  const pixels = new Uint8Array(
    await $`resvg --resources-dir . - -c < ${Buffer.from(sheet)} | ffmpeg -v error -f png_pipe -i - -f rawvideo -pix_fmt rgba -`.arrayBuffer(),
  );
  return arts.map((_, index) => {
    const picture = new Uint8Array(canvas * canvas * 4);
    const left = (index % columns) * canvas * finer;
    const top = Math.floor(index / columns) * canvas * finer;
    for (let y = 0; y < canvas; y++)
      for (let x = 0; x < canvas; x++) {
        const sum = [0, 0, 0, 0];
        for (let down = 0; down < finer; down++)
          for (let along = 0; along < finer; along++) {
            const from =
              ((top + y * finer + down) * wide + left + x * finer + along) * 4;
            const there = pixels[from + 3] ?? 0;
            for (let part = 0; part < 3; part++)
              sum[part] = (sum[part] ?? 0) + (pixels[from + part] ?? 0) * there;
            sum[3] = (sum[3] ?? 0) + there;
          }
        const [, , , there = 0] = sum;
        // Each pixel is wholly there or not at all, and in the colour of what is there, so no fringe is left on any ground.
        if (there < least * finer * finer) continue;
        for (let part = 0; part < 3; part++)
          picture[(y * canvas + x) * 4 + part] = Math.round(
            (sum[part] ?? 0) / there,
          );
        picture[(y * canvas + x) * 4 + 3] = 255;
      }
    return picture;
  });
}

export async function filmed(
  { name, beats, draw }: Reaction,
  to: string,
  colours: number,
): Promise<readonly Picture[]> {
  if (beats.length > mostFrames)
    throw new Error(`${name} has ${beats.length} pictures`);
  let now = 0;
  const pictures = await painted(
    beats.map((beat) => {
      const art = draw(now / 100);
      now += beat;
      return art;
    }),
  );
  const starts = beats
    .slice(0, -1)
    .map((beat, index) => `gte(N,${index + 1})*${beat}`);
  const palette = `settb=1/100,setpts='${["0", ...starts].join("+")}',split[a][b];[a]palettegen=reserve_transparent=1:stats_mode=full:max_colors=${colours}[p];[b][p]paletteuse=dither=none:alpha_threshold=128`;
  await $`ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s ${canvas}x${canvas} -i - -filter_complex ${palette} -fps_mode passthrough -loop 0 -final_delay ${beats.at(-1) ?? 0} ${to} < ${Buffer.concat(pictures)}`;
  return pictures;
}
