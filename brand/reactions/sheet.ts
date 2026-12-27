import { join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { VoiceAvatar } from "../../registry/ui/voice-avatar";
import { themeClass } from "../../skill/scripts/theme-colours";
import { presetNames } from "../../tooling/theme-presets";
import { type Meaning, meanings } from "./directions/direction";

export interface Row {
  readonly name: string;
  // In the order of the meanings.
  readonly sources: readonly string[];
}

const library = join(import.meta.dir, "../../registry/ui");
const sheets = await Promise.all(
  ["tokens", "voice-avatar", ...presetNames.map((name) => `theme-${name}`)].map(
    (name) => Bun.file(join(library, `${name}.css`)).text(),
  ),
);

// The dumplings of the theme choice, as the library itself draws them.
const dumplings = (size: number, ground: string) =>
  presetNames
    .map(
      (name) =>
        `<span class="${themeClass(name)}">${renderToStaticMarkup(
          createElement(VoiceAvatar, { state: "speaking", paused: true, size }),
          { identifierPrefix: `${ground}-${name}-${size}-` },
        )}</span>`,
    )
    .join("");

const image = (source: string, size: number) =>
  `<img src="${source}" alt="" width="${size}" height="${size}">`;

const styles = `
  * { box-sizing: border-box; margin: 0 }
  body { font: 15px/22px "Hiragino Sans", sans-serif; width: 1200px; background: #fff; color: #2a241d }
  img { display: block }
  .light { color-scheme: light; background: #fff; color: #1d1c1d }
  .dark { color-scheme: dark; background: #1a1d21; color: #d1d2d3 }
  .row { display: grid; grid-template-columns: 90px 760px 175px 175px; height: 152px }
  .row > * { display: grid; align-items: center }
  .row > :first-child { padding-left: 16px; font-size: 13px }
  .large { grid-template-columns: repeat(5, 152px); justify-items: center }
  .small { grid-template-columns: repeat(5, 22px); justify-content: center; column-gap: 9px }
  .head { height: 40px; font-size: 13px }
  .both { display: grid; grid-template-columns: 1fr 1fr }
  section { padding: 20px 24px }
  .message { display: grid; grid-template-columns: 36px 1fr; gap: 0 8px; padding: 8px 0 }
  .face { width: 36px; height: 36px; border-radius: 8px }
  .message p { margin-bottom: 4px }
  time { font-size: 12px; opacity: 0.7; margin-left: 6px }
  .pills { display: flex; gap: 4px }
  .pill { display: inline-flex; align-items: center; gap: 4px; height: 28px; padding: 0 8px; border-radius: 14px; font-size: 12px; background: #1d1c1d0f }
  .dark .pill { background: #ffffff14 }
`;

const page = (content: string) =>
  `<!doctype html><meta charset="utf-8"><style>${sheets.join("\n")}${styles}</style>${content}`;

const line = (name: string, large: string, small: (ground: string) => string) =>
  `<div class="row"><div>${name}</div><div class="large">${large}</div><div class="small light">${small("light")}</div><div class="small dark">${small("dark")}</div></div>`;

const words: Readonly<Record<Meaning, string>> = {
  kansha: "感謝",
  taiouchuu: "対応中",
  mimashita: "見ました",
  ryoukai: "了解",
  sugoi: "すごい",
};

export const table = (rows: readonly Row[]) =>
  page(
    line("site", dumplings(128, "large"), (ground) => dumplings(22, ground)) +
      `<div class="row head"><div></div><div class="large">${meanings.map((meaning) => `<span>${words[meaning]}</span>`).join("")}</div></div>` +
      rows
        .map(({ name, sources }, index) =>
          line(
            `${index + 1} ${name}`,
            sources.map((source) => image(source, 128)).join(""),
            () => sources.map((source) => image(source, 22)).join(""),
          ),
        )
        .join(""),
  );

const messages: Readonly<
  Record<Meaning, readonly [from: string, colour: string, text: string]>
> = {
  ryoukai: [
    "佐藤",
    "#c2d27a",
    "来週の社内勉強会、開始を15時に変更しました。会議室は同じです。",
  ],
  mimashita: [
    "高橋",
    "#8dcff6",
    "案内文の下書きを作成しました。お手すきのときに見ていただけますか。",
  ],
  taiouchuu: [
    "鈴木",
    "#cbc5bc",
    "確認しました。日付だけ直せば大丈夫そうです。",
  ],
  sugoi: ["田中", "#ffd257", "資料の差し替えと全員への案内、終わりました！"],
  kansha: [
    "高橋",
    "#8dcff6",
    "すみません、日付が一か所古いままでした。いま直しています。",
  ],
};

export function conversation(rows: readonly Row[]) {
  const drawn = Object.entries(messages)
    .map(
      ([meaning, [from, colour, text]]) =>
        `<div class="message"><div class="face" style="background:${colour}"></div><div><b>${from}</b><p>${text}</p><div class="pills">${rows
          .map(({ sources }, index) => {
            const at = meanings.findIndex((one) => one === meaning);
            return `<span class="pill">${image(sources[at] ?? "", 22)}${index + 1}</span>`;
          })
          .join("")}</div></div></div>`,
    )
    .join("");
  return page(
    `<div class="both"><section class="light">${drawn}</section><section class="dark">${drawn}</section></div>`,
  );
}
