import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { $ } from "bun";
import type { Picture, Reaction } from "./film";
import { canvas } from "./shapes";

export type Shown = Reaction & { readonly pictures: readonly Picture[] };
export interface Group {
  readonly title: string;
  readonly reactions: readonly Shown[];
}

const sides = ["light", "dark"] as const;
const image = (name: string, size: number) =>
  `<img src="emoji/${name}.gif" width="${size}" height="${size}" alt="${name}">`;

const section = ({ title, reactions }: Group) =>
  `<h2>${title}</h2><div class="pair">${sides
    .map(
      (side) =>
        `<div class="${side}"><div class="large">${reactions
          .map(
            ({ name, meaning }) =>
              `<figure>${image(name, 128)}<figcaption>${meaning}<code>:${name}:</code></figcaption></figure>`,
          )
          .join("")}</div>${[44, 22]
          .map(
            (size) =>
              `<div class="small">${reactions.map(({ name }) => image(name, size)).join("")}</div>`,
          )
          .join("")}</div>`,
    )
    .join("")}</div>`;

const messages = [
  [
    "佐藤",
    "#e8c07a",
    "10:02",
    "定例は14時からに変更です。",
    "ryoukai 4 shouchi 2",
  ],
  [
    "高橋",
    "#9db8d6",
    "10:15",
    "申込画面で日付が選べません。",
    "kakuninchuu 2 taiouchuu 1",
  ],
  [
    "伊藤",
    "#a9cba4",
    "10:48",
    "見積書を共有しました。",
    "kakunin 3 tasukaru 2",
  ],
  [
    "中村",
    "#e3a79f",
    "11:30",
    "新しいサイト、公開しました！",
    "saikou 5 iwai 4 sasuga 2",
  ],
  [
    "渡辺",
    "#c3b2da",
    "11:34",
    "明日は通院のため、お休みをいただきます。",
    "shouchi 1 odaijini 6",
  ],
] as const;

const chat = (side: string) =>
  `<div class="chat ${side}">${messages
    .map(
      ([who, colour, when, text, given]) =>
        `<div class="message"><b class="face" style="background:${colour}">${who.slice(0, 1)}</b><div><p><b>${who}</b> <small>${when}</small></p><p>${text}</p>${[
          ...given.matchAll(/(\w+) (\d+)/g),
        ]
          .map(
            ([, name = "", count]) =>
              `<span class="pill">${image(`mochi-${name}`, 22)}${count}</span>`,
          )
          .join("")}</div></div>`,
    )
    .join("")}</div>`;

const page = (groups: readonly Group[]) => `<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>麻糬表情</title>
<style>
body{margin:0;padding:32px 16px 64px;background:#f5f2eb;color:#2a241d;font:15px/22px "PingFang SC","Hiragino Sans",system-ui,sans-serif}
main{max-width:1480px;margin:auto}
h1{margin:0;font-size:24px;line-height:32px}
h2{margin:40px 0 12px;font-size:18px;line-height:28px}
.pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,600px),1fr));gap:16px}
.pair>div{padding:20px 12px;border-radius:16px;min-width:0}
.light{background:#fff;color:#1d1c1d}
.dark{background:#1a1d21;color:#d1d2d3}
.large{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:20px 4px}
.small{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:20px}
figure{margin:0;display:grid;justify-items:center;gap:6px;min-width:0}
figcaption{display:grid;justify-items:center;text-align:center;font-size:13px;line-height:18px}
code{font:11px/16px ui-monospace,Menlo,monospace;opacity:.7}
.chat{padding:12px 20px!important}
.message{display:grid;grid-template-columns:36px 1fr;gap:10px;padding:10px 0}
.message p{margin:0}
.message small{opacity:.65;font-size:12px}
.face{display:grid;place-items:center;height:36px;border-radius:8px;color:#1d1c1d}
.pill{display:inline-flex;align-items:center;gap:6px;height:28px;margin:6px 6px 0 0;padding:0 10px 0 6px;border-radius:14px;box-sizing:border-box;border:1px solid #1d9bd166;background:#1d9bd11a;font-size:13px;line-height:1;font-weight:600}
</style>
<main>
<h1>麻糬表情</h1>
${groups.map(section).join("\n")}
<h2>聊天里的实际大小</h2>
<div class="pair" lang="ja">${sides.map(chat).join("")}</div>
</main>
</html>
`;

// The word and five moments of the act, for all in two columns.
async function sheet(list: readonly Shown[], to: string) {
  const [room, named, rows] = [
    canvas + 8,
    190,
    Math.ceil(list.length / 2),
  ] as const;
  const wide = named + 6 * room + 24;
  const cells = await Promise.all(
    list.map(async ({ name, word, pictures }, index) => {
      const [x, y] = [Math.floor(index / rows) * wide, (index % rows) * room];
      const seen = [0, 0.14, 0.3, 0.45, 0.6, 0.76].map(
        (share) => pictures[Math.round(share * (pictures.length - 1))],
      );
      const images = await Promise.all(
        seen.map(async (picture = new Uint8Array(), column) => {
          const png =
            await $`ffmpeg -v error -f rawvideo -pix_fmt rgba -s ${canvas}x${canvas} -i - -c:v png -f image2pipe - < ${Buffer.from(picture)}`.arrayBuffer();
          return `<image x="${x + named + column * room}" y="${y + 4}" width="${canvas}" height="${canvas}" href="data:image/png;base64,${Buffer.from(png).toString("base64")}"/>`;
        }),
      );
      return `<text x="${x + 16}" y="${y + 66}" font-family="Hiragino Sans" font-weight="600" font-size="24">${word.join("")}</text><text x="${x + 16}" y="${y + 90}" font-family="Menlo" font-size="13" fill="#6b6256">${name}</text>${images.join("")}`;
    }),
  );
  await $`resvg --resources-dir . - ${to} < ${Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${wide * 2}" height="${rows * room}"><rect width="100%" height="100%" fill="#fff"/>${cells.join("")}</svg>`)}`;
}

// A page that works by itself, for judging them at the size they are used in, a still sheet, and all files in one.
export async function show(
  folder: string,
  emoji: string,
  groups: readonly Group[],
) {
  await mkdir(folder, { recursive: true });
  const [copies, packed] = [
    join(folder, "emoji"),
    join(folder, "mochi-reactions.zip"),
  ];
  await Promise.all(
    [copies, packed].map((old) => rm(old, { recursive: true, force: true })),
  );
  await cp(emoji, copies, { recursive: true });
  const files = (await readdir(copies)).map((file) => join(copies, file));
  await Promise.all([
    Bun.write(join(folder, "index.html"), page(groups)),
    sheet(
      groups.flatMap(({ reactions }) => reactions),
      join(folder, "sheet.png"),
    ),
    $`zip -qjX ${packed} ${files}`,
  ]);
}
