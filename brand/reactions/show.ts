import { cp, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { $ } from "bun";
import type { Picture, Reaction } from "./film";
import { canvas } from "./shapes";

export type Shown = Reaction & { readonly pictures: readonly Picture[] };

const sizes = [128, 44, 22] as const;
const seenAtOnce = 8;

const table = (list: readonly Shown[]) =>
  `<div class="table">${(["light", "dark"] as const)
    .map(
      (side) =>
        `<div class="${side}">${sizes
          .map(
            (size) =>
              `<div class="row">${list.map(({ name, meaning }) => `<figure><img src="emoji/${name}.gif" width="${size}" height="${size}" alt="${meaning}">${size === 128 ? `<figcaption>${meaning}</figcaption>` : ""}</figure>`).join("")}</div>`,
          )
          .join("")}</div>`,
    )
    .join("")}</div>`;

const messages = [
  ["佐藤", "#e8c07a", "10:02", "定例は14時からに変更です。", 3, 4],
  ["高橋", "#9db8d6", "10:15", "申込画面で日付が選べません。", 1, 2],
  ["伊藤", "#a9cba4", "10:48", "見積書を共有しました。", 2, 3],
  ["中村", "#e3a79f", "11:30", "新しいサイト、公開しました！", 4, 5],
  ["渡辺", "#c3b2da", "11:34", "資料、直しておきました。", 0, 2],
] as const;

const chat = (side: string, list: readonly Shown[]) =>
  `<div class="chat ${side}">${messages
    .map(
      ([who, colour, when, text, index, count]) =>
        `<div class="message"><b class="face" style="background:${colour}">${who.slice(0, 1)}</b><div><p><b>${who}</b> <small>${when}</small></p><p>${text}</p><span class="pill"><img src="emoji/${list[index]?.name}.gif" width="22" height="22" alt="${list[index]?.meaning}">${count}</span></div></div>`,
    )
    .join("")}</div>`;

const page = (
  acts: readonly Shown[],
  words: readonly Shown[],
) => `<!doctype html>
<html lang="ja">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Reactions</title>
<style>
body{margin:0;padding:40px 24px 64px;background:#f5f2eb;color:#2a241d;font:15px/22px "Hiragino Sans","Noto Sans JP",system-ui,sans-serif}
main{max-width:1480px;margin:auto}
h1{margin:0 0 4px;font-size:24px;line-height:32px}
h2{margin:40px 0 4px;font-size:18px;line-height:28px}
h1+p,h2+p{margin:0 0 16px;color:#6b6256}
.table{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,700px),1fr));gap:16px}
.light{background:#fff;color:#1d1c1d}
.dark{background:#1a1d21;color:#d1d2d3}
.table>div,.chat{border-radius:16px}
.table>div{padding:24px 12px}
.row{display:grid;grid-template-columns:repeat(5,1fr);margin-top:16px}
.row:first-child{margin-top:0}
figure{margin:0;display:grid;justify-items:center;align-content:center;gap:8px;min-width:0}
figure img{max-width:100%;height:auto}
.chats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:16px;margin-top:16px}
.chat{padding:12px 20px}
.message{display:grid;grid-template-columns:36px 1fr;gap:10px;padding:10px 0}
.message p{margin:0}
.message small{opacity:.65;font-size:12px}
.face{display:grid;place-items:center;height:36px;border-radius:8px;color:#1d1c1d}
.pill{display:inline-flex;align-items:center;gap:6px;height:28px;margin-top:6px;padding:0 10px 0 6px;border-radius:14px;box-sizing:border-box;border:1px solid #1d9bd166;background:#1d9bd11a;font-size:13px;line-height:1;font-weight:600}
</style>
<main>
<h1>リアクション</h1>
<p>128、44、22 ピクセル。白と黒の背景で。</p>
<h2>A. 演じてから、言葉になる</h2>
<p>餅がひとつの動きを見せ、両目がそのまま文字になる。</p>
${table(acts)}
<h2>B. 言葉そのものが餅</h2>
<p>文字が餅のように曲がり、つぶれ、跳ねる。</p>
${table(words)}
<h2>実際の大きさで</h2>
<p>左の二つが A、右の二つが B。</p>
<div class="chats">${[acts, words].flatMap((list) => ["light", "dark"].map((side) => chat(side, list))).join("")}</div>
</main>
</html>
`;

// Eight pictures of each, evenly over what moves.
async function sheet(list: readonly Shown[], to: string) {
  const room = canvas + 12;
  const cells = await Promise.all(
    list.flatMap(({ pictures }, row) =>
      Array.from({ length: seenAtOnce }, async (_, column) => {
        const index = Math.round((column * (pictures.length - 1)) / seenAtOnce);
        const png =
          await $`ffmpeg -v error -f rawvideo -pix_fmt rgba -s ${canvas}x${canvas} -i - -c:v png -f image2pipe - < ${Buffer.from(pictures[index] ?? new Uint8Array())}`.arrayBuffer();
        return `<image x="${column * room + 6}" y="${row * room + 6}" width="${canvas}" height="${canvas}" href="data:image/png;base64,${Buffer.from(png).toString("base64")}"/>`;
      }),
    ),
  );
  const [wide, tall] = [seenAtOnce * room, list.length * room];
  await $`resvg --resources-dir . - ${to} < ${Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${wide}" height="${tall}"><rect width="100%" height="100%" fill="#fff"/>${cells.join("")}</svg>`)}`;
}

// A page that works by itself, for judging them at the size they are used in, and a still sheet.
export async function show(
  folder: string,
  emoji: string,
  acts: readonly Shown[],
  words: readonly Shown[],
) {
  await mkdir(folder, { recursive: true });
  await cp(emoji, join(folder, "emoji"), { recursive: true });
  await Bun.write(join(folder, "index.html"), page(acts, words));
  await sheet([...acts, ...words], join(folder, "sheet.png"));
}
