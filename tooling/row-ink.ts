import type { Page } from "playwright-core";

const inRows = ".ui-badge, .ui-button";
// Where rows with a badge stand, and which they are.
export const rowsOf = {
  "agent-field": `:is(.ui-agent-field__line, ${inRows})`,
  chat: `:is(.ui-sidebar__item, ${inRows})`,
  "ranked-choice": `:is(.ui-ranked-choice__head, ${inRows})`,
  alternatives: ".ui-alternatives__item[data-lone]",
  "price-offers": ":is(.ui-price-offers__item, .ui-price-offers__end)",
  "parcel-track": `:is(.ui-description-list__item, ${inRows})`,
};
// With what the rounding of the numbers adds.
const allowed = 0.51;

interface Place {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

interface Lettered {
  readonly name: string;
  readonly box: Place;
  readonly texts: readonly Place[];
}

// In the page: every text that is seen becomes one letter as high and as deep as most of its script, after a figure where
// it has one.
async function spell([sample, selector]: readonly [string, string]) {
  const seen = { opacityProperty: true, visibilityProperty: true };
  // The ground of a marked letter is no ink.
  for (const mark of document.querySelectorAll("mark"))
    mark.style.background = "none";
  for (const row of document.querySelectorAll(selector)) {
    const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const text = node.nodeValue ?? "";
      const parent = node.parentElement;
      if (text.trim() === "" || !parent?.checkVisibility(seen)) continue;
      if (parent.closest(".ui-spoken") !== null) continue;
      node.nodeValue = /\d/.test(text) ? `3${sample}` : sample;
      parent.closest(selector)?.setAttribute("data-spelt", "");
      parent.setAttribute("data-letters", "");
    }
  }
  await new Promise((done) => setTimeout(done, 300));
}

// In the page: the boxes in a row that have letters of their own, itself among them.
function lettersOf(row: Element): Lettered[] {
  // Clear of the fades at both ends and of what stays in view.
  row.scrollIntoView({ block: "center", behavior: "instant" });
  const placeOf = ({ x, y, width, height }: DOMRect) => ({
    x,
    y,
    width,
    height,
  });
  return [row, ...row.querySelectorAll("[data-spelt]")].map((box) => ({
    name: `.${box.classList[0]}`,
    box: placeOf(box.getBoundingClientRect()),
    texts: [box, ...box.querySelectorAll("[data-letters]")]
      .filter(
        (each) =>
          each.hasAttribute("data-letters") &&
          each.closest("[data-spelt]") === box,
      )
      .map((each) => {
        // Without a button or an icon in the same element.
        const words = [...each.childNodes].filter(
          (node) =>
            node.nodeType === Node.TEXT_NODE && node.nodeValue?.trim() !== "",
        );
        const range = document.createRange();
        range.setStartBefore(words[0] ?? each);
        range.setEndAfter(words.at(-1) ?? each);
        return placeOf(range.getBoundingClientRect());
      }),
  }));
}

// In the page: the first and the last line of a picture in which the letters at a place have half of their ink.
async function inkOf([picture, places, scale]: readonly [
  string,
  readonly Place[],
  number,
]): Promise<(readonly [first: number, last: number])[]> {
  const image = new Image();
  image.src = `data:image/png;base64,${picture}`;
  await image.decode();
  const pen = new OffscreenCanvas(image.width, image.height).getContext("2d");
  pen?.drawImage(image, 0, 0);
  return places.flatMap((place) => {
    const top = Math.floor(place.y * scale);
    const width = Math.ceil(place.width * scale);
    const height = Math.ceil(place.height * scale);
    const data = pen?.getImageData(
      Math.floor(place.x * scale),
      top,
      width,
      height,
    ).data;
    if (data === undefined) return [];
    const lines = Array.from({ length: height }, (_, line) => {
      const from = line * width * 4;
      return data
        .subarray(from, from + width * 4)
        .reduce(
          (most, value, at) =>
            Math.max(most, Math.abs(value - (data[at % 4] ?? 0))),
          0,
        );
    });
    const half = Math.max(...lines) / 2;
    const has = (ink: number) => half > 0 && ink >= half;
    return lines.some(has)
      ? [
          [
            (top + lines.findIndex(has)) / scale,
            (top + lines.findLastIndex(has) + 1) / scale,
          ] as const,
        ]
      : [];
  });
}

export interface RowInk {
  readonly name: string;
  // How far the letters stand below the middle of their box, and the box below the middle of its row.
  readonly letters: number;
  readonly box: number;
}

// Measures the letters as they are painted, for fonts leave unequal room above and below them. The texts of the rows are
// gone afterwards.
export async function inkOfRows(
  page: Page,
  sample: string,
  selector: string,
): Promise<RowInk[]> {
  const scale = await page.evaluate(() => devicePixelRatio);
  const found: RowInk[] = [];
  await page.evaluate(spell, [sample, selector] as const);
  for (const row of await page.locator("[data-spelt]").all()) {
    if (!(await row.isVisible())) continue;
    const lettered = await row.evaluate(lettersOf);
    const around = lettered[0]?.box;
    if (around === undefined) continue;
    const [x, y] = [Math.floor(around.x), Math.floor(around.y)];
    const picture = await page.screenshot({
      clip: {
        x,
        y,
        width: Math.ceil(around.width) + 1,
        height: Math.ceil(around.height) + 1,
      },
    });
    const middle = around.y + around.height / 2;
    for (const { name, box, texts } of lettered) {
      const places = texts.map((each) => ({
        ...each,
        x: each.x - x,
        y: each.y - y,
      }));
      const lines = await page.evaluate(inkOf, [
        picture.toString("base64"),
        places,
        scale,
      ] as const);
      if (lines.length === 0) continue;
      const first = Math.min(...lines.map(([line]) => line));
      const last = Math.max(...lines.map(([, line]) => line));
      const centre = box.y + box.height / 2;
      found.push({
        name,
        letters: y + (first + last) / 2 - centre,
        box: centre - middle,
      });
    }
  }
  return found;
}

export const unevenRows = (rows: readonly RowInk[]): string[] => [
  ...new Set(
    rows.flatMap(({ name, letters, box }) => [
      ...(Math.abs(letters) > allowed
        ? [`${name}: letters ${letters.toFixed(2)} px off its middle`]
        : []),
      ...(Math.abs(box) > allowed
        ? [`${name}: ${box.toFixed(2)} px off the middle of its row`]
        : []),
    ]),
  ),
];
