export interface Shown {
  readonly name: string;
  readonly word: string;
  readonly alone: string;
  readonly spoken: string;
  // Of those that move, first alone and then with the word.
  readonly frames: readonly string[];
  // What it was taken for in the blind test.
  readonly guess: { readonly alone: string; readonly spoken: string };
}

const image = (source: string, size: number) =>
  `<img src="${source}" alt="" width="${size}" height="${size}">`;

const styles = `
  * { box-sizing: border-box; margin: 0 }
  body { font: 15px/22px "Hiragino Sans", sans-serif; width: 1200px; background: #fff; color: #1d1c1d }
  img { display: block }
  .table { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; padding: 20px 16px }
  .cell { display: grid; gap: 8px; align-content: start; justify-items: center }
  .cell p { font-size: 12px; line-height: 17px; text-align: center; min-height: 51px }
  .cell b { font-size: 13px }
  .small { display: grid; grid-template-columns: 1fr 1fr; width: 200px }
  .small > div { display: flex; gap: 10px; align-items: center; justify-content: center; height: 60px }
  .frames { display: flex; gap: 8px; padding: 8px 32px; align-items: center; font-size: 12px }
  .light { background: #fff; color: #1d1c1d }
  .dark { background: #1a1d21; color: #d1d2d3 }
  .both { display: grid; grid-template-columns: 1fr 1fr }
  section { padding: 20px 24px }
  .message { display: grid; grid-template-columns: 36px 1fr; gap: 0 8px; padding: 8px 0 }
  .face { width: 36px; height: 36px; border-radius: 8px }
  .message p { margin-bottom: 4px }
  .pills { display: flex; gap: 4px }
  .pill { display: inline-flex; align-items: center; gap: 4px; height: 28px; padding: 0 8px; border-radius: 14px; font-size: 12px; background: #1d1c1d0f }
  .dark .pill { background: #ffffff14 }
`;

const page = (content: string) =>
  `<!doctype html><meta charset="utf-8"><style>${styles}</style>${content}`;

const cell = (title: string, source: string, guess: string) => {
  const small = image(source, 44) + image(source, 22);
  return `<div class="cell"><b>${title}</b>${image(source, 128)}<div class="small"><div class="light">${small}</div><div class="dark">${small}</div></div><p>${guess}</p></div>`;
};

export const table = (all: readonly Shown[]) =>
  page(
    `<div class="table">${all.map(({ word, alone, guess }) => cell(word, alone, guess.alone)).join("")}${all.map(({ name, spoken, guess }) => cell(`:${name}-word:`, spoken, guess.spoken)).join("")}</div>${all
      .filter(({ frames }) => frames.length > 0)
      .map(
        ({ frames }) =>
          `<div class="frames">${frames.map((source) => image(source, 128)).join("")}</div>`,
      )
      .join("")}`,
  );

const messages = [
  [
    "佐藤",
    "#c2d27a",
    "来週の社内勉強会、開始を15時に変更しました。会議室は同じです。",
    [
      ["mochi-ryoukai", 6],
      ["mochi-kansha", 2],
    ],
  ],
  [
    "高橋",
    "#8dcff6",
    "案内文の下書きを作成しました。お手すきのときに見ていただけますか。",
    [["mochi-kakunin", 3]],
  ],
  [
    "鈴木",
    "#fdadb3",
    "確認しました。日付だけ直せば大丈夫そうです。",
    [
      ["mochi-kansha", 1],
      ["mochi-taiouchuu", 1],
    ],
  ],
  [
    "田中",
    "#ffd257",
    "資料の差し替えと全員への案内、終わりました！",
    [
      ["mochi-saikou", 4],
      ["mochi-kakunin", 2],
      ["mochi-kansha", 7],
    ],
  ],
] as const;

export function conversation(all: readonly Shown[]) {
  const named = new Map(all.map((one) => [one.name, one]));
  const drawn = (form: "alone" | "spoken") =>
    messages
      .map(
        ([from, colour, text, under]) =>
          `<div class="message"><div class="face" style="background:${colour}"></div><div><b>${from}</b><p>${text}</p><div class="pills">${under
            .map(
              ([name, count]) =>
                `<span class="pill">${image(named.get(name)?.[form] ?? "", 22)}${count}</span>`,
            )
            .join("")}</div></div></div>`,
      )
      .join("");
  return page(
    (["alone", "spoken"] as const)
      .map(
        (form) =>
          `<div class="both"><section class="light">${drawn(form)}</section><section class="dark">${drawn(form)}</section></div>`,
      )
      .join(""),
  );
}
