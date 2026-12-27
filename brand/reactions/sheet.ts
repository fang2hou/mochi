import type { Reaction } from "./reactions";

export interface Shown extends Reaction {
  readonly source: string;
}

const image = ({ source, name }: Shown, size: number) =>
  `<img src="${source}" alt="${name}" width="${size}" height="${size}">`;

const styles = `
  * { box-sizing: border-box; margin: 0 }
  body { font: 15px/22px "Hiragino Sans", sans-serif; width: 1200px }
  section { padding: 20px 24px }
  .light { background: #fff; color: #1d1c1d }
  .dark { background: #1a1d21; color: #d1d2d3 }
  .large { display: grid; grid-template-columns: repeat(6, 1fr); gap: 16px 0 }
  figure { display: grid; justify-items: center; gap: 4px }
  figcaption { font-size: 12px; line-height: 16px; text-align: center }
  .small { display: flex; gap: 20px; align-items: center }
  .small + .small { padding-top: 0 }
  .pills { display: flex; flex-wrap: wrap; gap: 4px }
  .pill { display: inline-flex; align-items: center; gap: 4px; height: 28px; padding: 0 8px; border-radius: 14px; font-size: 12px; background: #1d1c1d0f }
  .dark .pill { background: #ffffff14 }
  .own { background: #1d9bd11a; box-shadow: inset 0 0 0 1px #1d9bd1 }
  .dark .own { background: #1d9bd133 }
  img { display: block }
  .both { display: grid; grid-template-columns: 1fr 1fr }
  .message { display: grid; grid-template-columns: 36px 1fr; gap: 0 8px; padding: 8px 0 }
  .face { width: 36px; height: 36px; border-radius: 8px }
  .message p { margin-bottom: 4px }
  time { font-size: 12px; opacity: 0.7; margin-left: 6px }
`;

const pill = (one: Shown, count: number, own = false) =>
  `<span class="pill${own ? " own" : ""}">${image(one, 22)}<span>${count}</span></span>`;

const page = (content: string) =>
  `<!doctype html><meta charset="utf-8"><style>${styles}</style>${content}`;

export const grounds = (all: readonly Shown[]) =>
  page(
    ["light", "dark"]
      .map(
        (ground) => `<div class="${ground}">
    <section class="small">${all.map((one) => image(one, 22)).join("")}</section>
    <section class="small pills">${all.map((one, index) => pill(one, (index % 4) + 1)).join("")}</section>
    <section class="large">${all.map((one) => `<figure>${image(one, 128)}<figcaption>:${one.name}:<br>${one.word}</figcaption></figure>`).join("")}</section></div>`,
      )
      .join(""),
  );

interface Message {
  readonly from: string;
  readonly colour: string;
  readonly at: string;
  readonly text: string;
  readonly under: readonly (readonly [
    name: string,
    count: number,
    own?: true,
  ])[];
}

const messages: readonly Message[] = [
  {
    from: "佐藤",
    colour: "#7c9a5e",
    at: "9:12",
    text: "来週の社内勉強会、開始を15時に変更しました。会議室は同じです。",
    under: [
      ["mochi-ryoukai", 6, true],
      ["mochi-arigatou", 2],
    ],
  },
  {
    from: "高橋",
    colour: "#c98a4b",
    at: "9:40",
    text: "案内文の下書きを作成しました。お手すきのときに見ていただけますか。",
    under: [
      ["mochi-mitemasu", 1],
      ["mochi-onegai", 1, true],
    ],
  },
  {
    from: "鈴木",
    colour: "#6f8fb8",
    at: "10:05",
    text: "確認しました。日付だけ直せば大丈夫そうです。",
    under: [
      ["mochi-ok", 3],
      ["mochi-taiouchuu", 1, true],
    ],
  },
  {
    from: "高橋",
    colour: "#c98a4b",
    at: "10:21",
    text: "すみません、日付が一か所古いままでした。いま直しています。",
    under: [
      ["mochi-sumimasen", 1],
      ["mochi-omachi", 1],
    ],
  },
  {
    from: "田中",
    colour: "#a5708f",
    at: "17:48",
    text: "資料の差し替えと全員への案内、終わりました！",
    under: [
      ["mochi-kanryou", 2],
      ["mochi-sugoi", 4, true],
      ["mochi-otsukare", 7],
    ],
  },
  {
    from: "佐藤",
    colour: "#7c9a5e",
    at: "18:02",
    text: "田中さん、今日で入社して3年だそうです。",
    under: [["mochi-omedetou", 9, true]],
  },
];

export function conversation(all: readonly Shown[]) {
  const named = new Map(all.map((one) => [one.name, one]));
  const drawn = messages
    .map(
      ({ from, colour, at, text, under }) =>
        `<div class="message"><div class="face" style="background:${colour}"></div><div><b>${from}</b><time>${at}</time><p>${text}</p><div class="pills">${under
          .map(([name, count, own]) => {
            const one = named.get(name);
            return one === undefined ? "" : pill(one, count, own);
          })
          .join("")}</div></div></div>`,
    )
    .join("");
  return page(
    `<div class="both"><section class="light">${drawn}</section><section class="dark">${drawn}</section></div>`,
  );
}
