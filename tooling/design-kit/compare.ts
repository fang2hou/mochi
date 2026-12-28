import type { Page } from "playwright-core";

type Box = readonly number[];

/** A place in one of the pictures, in pixels of the page. */
export interface Place {
  readonly picture: number;
  readonly box: Box;
}

export interface Pair {
  readonly name: string;
  /** It stands on another ground than paper, which is taken from beside it. */
  readonly isOnDesk: boolean;
  readonly real: Place;
  readonly drawn: Place;
}

export interface PictureFault {
  readonly name: string;
  /** The share of the picture that is clearly another colour, 0 to 1. */
  readonly share: number;
  /** The same in the square of 16 px where it is worst, for a small thing is lost in a wide part. */
  readonly worst: number;
  /** Colours of whole areas that the drawing lacks. */
  readonly lost: readonly string[];
}

/**
 * Lays each part over its drawing and says how much differs. The sheet shows the real part, the drawing, and what of
 * the two is not the same, the worst first.
 */
export const comparePictures = (
  page: Page,
  pictures: readonly string[],
  pairs: readonly Pair[],
  most: number,
) =>
  page.evaluate(
    async (given) => {
      const scale = 2;
      const images = await Promise.all(
        given.pictures.map(async (data) =>
          createImageBitmap(await (await fetch(data)).blob()),
        ),
      );
      const cut = (
        { picture, box }: Place,
        width: number,
        height: number,
        room: number,
        ground = "#fff",
      ) => {
        const canvas = new OffscreenCanvas(width, height);
        const context = canvas.getContext("2d", { willReadFrequently: true });
        const image = images[picture];
        if (context === null || image === undefined)
          throw new Error("No picture");
        context.fillStyle = ground;
        context.fillRect(0, 0, width, height);
        const [x = 0, y = 0] = box;
        context.drawImage(
          image,
          Math.round((room - x) * scale),
          Math.round((room - y) * scale),
        );
        return context.getImageData(0, 0, width, height);
      };
      // Beside the box lie the shadow and whatever the part stands in, which the drawing does not have. A line has no
      // colour to go by either: half a pixel aside it is two paler ones.
      const areasOf = ({ data, width, height }: ImageData, edge: number) => {
        const found = new Map<number, number>();
        const colorAt = (at: number) =>
          ((data[at] ?? 0) << 16) |
          ((data[at + 1] ?? 0) << 8) |
          (data[at + 2] ?? 0);
        for (let at = 0; at < data.length; at += 4) {
          const [x, y] = [(at / 4) % width, Math.floor(at / 4 / width)];
          if (Math.min(x, y, width - 1 - x, height - 1 - y) < edge) continue;
          const color = colorAt(at);
          if (
            [-2, 2].some(
              (far) =>
                colorAt(at + far * 4) !== color ||
                colorAt(at + far * width * 4) !== color,
            )
          )
            continue;
          found.set(color, (found.get(color) ?? 0) + 1);
        }
        return found;
      };
      const isNear = (a: number, b: number) =>
        [16, 8, 0].every(
          (by) => Math.abs(((a >> by) & 255) - ((b >> by) & 255)) <= 3,
        );
      const results = given.pairs.map(({ name, isOnDesk, real, drawn }) => {
        const room = isOnDesk ? 3 : 6;
        const [, , w = 0, h = 0] = real.box;
        const width = Math.round((w + 2 * room) * scale);
        const height = Math.round((h + 2 * room) * scale);
        const one = cut(real, width, height, room);
        const beside =
          (Math.floor(height / 2) * width + (room - 1) * scale) * 4;
        const [red, green, blue] = one.data.subarray(beside, beside + 3);
        const two = cut(
          drawn,
          width,
          height,
          room,
          isOnDesk ? `rgb(${red} ${green} ${blue})` : undefined,
        );
        const difference = new ImageData(width, height);
        let count = 0;
        const squares = new Map<number, number>();
        const side = 16 * scale;
        const apart = (a: number, b: number) =>
          Math.max(
            Math.abs((one.data[a] ?? 0) - (two.data[b] ?? 0)),
            Math.abs((one.data[a + 1] ?? 0) - (two.data[b + 1] ?? 0)),
            Math.abs((one.data[a + 2] ?? 0) - (two.data[b + 2] ?? 0)),
          );
        const around = [-1, 0, 1].flatMap((down) =>
          [-1, 0, 1].map((right) => (down * width + right) * 4),
        );
        for (let at = 0; at < one.data.length; at += 4) {
          const far = apart(at, at);
          // Two engines round an edge to one point or the next.
          if (
            far > 48 &&
            (around.every((by) => apart(at, at + by) > 48) ||
              around.every((by) => apart(at + by, at) > 48))
          ) {
            count += 1;
            const x = (at / 4) % width;
            const y = Math.floor(at / 4 / width);
            const square = Math.floor(y / side) * width + Math.floor(x / side);
            squares.set(square, (squares.get(square) ?? 0) + 1);
          }
          difference.data.set([255, 255 - far, 255 - far, 255], at);
        }
        const [
          there = new Map<number, number>(),
          here = new Map<number, number>(),
        ] = [one, two].map((each) => areasOf(each, room * scale));
        const lost = [...there]
          // White is mostly the page seen past the corners.
          .filter(
            ([color, size]) =>
              size > (width * height) / (color === 0xffffff ? 8 : 33),
          )
          .filter(([color, size]) => {
            let found = 0;
            for (const [other, much] of here)
              if (isNear(color, other)) found += much;
            return found < size * 0.8;
          })
          .map(([color]) => `#${color.toString(16).padStart(6, "0")}`);
        return {
          name,
          share: count / (width * height),
          worst: Math.max(0, ...squares.values()) / side ** 2,
          lost,
          one,
          two,
          difference,
        };
      });
      const worst = results
        .toSorted((a, b) => b.lost.length - a.lost.length || b.share - a.share)
        .slice(0, given.most);
      const columns = [0, 1, 2].map((_, index) =>
        Math.max(...worst.map(({ one }) => index * (one.width + 24))),
      );
      const line = 26;
      const sheet = new OffscreenCanvas(
        Math.max(...worst.map(({ one }) => one.width * 3)) + 96,
        worst.reduce((all, { one }) => all + one.height + line + 16, 16),
      );
      const context = sheet.getContext("2d");
      if (context === null) throw new Error("No sheet");
      context.fillStyle = "#fff";
      context.fillRect(0, 0, sheet.width, sheet.height);
      context.font = "20px sans-serif";
      let top = 16;
      for (const { name, share, one, two, difference } of worst) {
        context.fillStyle = "#555";
        context.fillText(
          `${name} · ${(share * 100).toFixed(1)} %`,
          8,
          top + 18,
        );
        for (const [index, each] of [one, two, difference].entries())
          context.putImageData(each, 8 + (columns[index] ?? 0), top + line);
        top += one.height + line + 16;
      }
      const bytes = new Uint8Array(
        await (await sheet.convertToBlob()).arrayBuffer(),
      );
      let text = "";
      for (let at = 0; at < bytes.length; at += 32768)
        text += String.fromCharCode(...bytes.subarray(at, at + 32768));
      return {
        faults: results.map(({ name, share, worst, lost }) => ({
          name,
          share,
          worst,
          lost,
        })),
        sheet: btoa(text),
      };
    },
    { pictures, pairs, most },
  ) as Promise<{
    readonly faults: readonly PictureFault[];
    readonly sheet: string;
  }>;
