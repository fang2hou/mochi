import type { Page } from "playwright-core";

// Lets every kind of control on a page glow once and compares its light, pixel by pixel, with that of the same control
// in free space.
// A picture of parts comes later than the rest and would change their number.
const controls =
  ":is(.ui-feedback-button, .ui-checkbox):not(.pv-tile *, [inert] *)";
const margin = 22;
// Of the light on one side of the control; soft edges and rounding stay well below it.
const mayMiss = 0.12;

interface Held {
  readonly animation: Animation;
  readonly light: Element;
}
declare global {
  interface Window {
    heldLights: Held[];
  }
}

// Every light stops at the same moment of its life. To be run before the page loads.
export function holdLights() {
  window.heldLights = [];
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText: () => Promise.resolve() },
  });
  const animate = Reflect.get(Element.prototype, "animate");
  Element.prototype.animate = function (this: Element, frames, timing) {
    const animation = animate.call(this, frames, timing);
    if (
      Array.isArray(frames) &&
      frames.length === 3 &&
      frames.every((frame) => "boxShadow" in frame) &&
      typeof timing === "object"
    ) {
      const at = Number(timing.delay) + Number(timing.duration) * 0.4;
      const hold = () => {
        if (animation.playState !== "running") return;
        if (Number(animation.currentTime) < at) {
          requestAnimationFrame(hold);
          return;
        }
        animation.pause();
        animation.currentTime = at;
        window.heldLights.push({ animation, light: this });
      };
      requestAnimationFrame(hold);
    }
    return animation;
  };
}

// One control of each kind and place: the same row a hundred times over says nothing new.
function kindsOf(selector: string): number[] {
  const seen = new Set<string>();
  return [...document.querySelectorAll<HTMLElement>(selector)].flatMap(
    (control, index) => {
      if (
        !control.checkVisibility() ||
        control.matches(":disabled, [data-disabled], [data-readonly]")
      )
        return [];
      const names = [`${Math.round(control.offsetWidth / 60)}`];
      for (
        let part: Element | null = control;
        part !== null && names.length < 8;
        part = part.parentElement
      )
        names.push(part.getAttribute("class") ?? "");
      const kind = names.join("<");
      if (seen.has(kind)) return [];
      seen.add(kind);
      return [index];
    },
  );
}

function press({ selector, index }: { selector: string; index: number }) {
  const control = document.querySelectorAll<HTMLElement>(selector)[index];
  window.heldLights = [];
  control?.scrollIntoView({ block: "center", behavior: "instant" });
  if (control?.ariaChecked === "true") control.click();
  requestAnimationFrame(() => control?.click());
}

const shapeOfLight = () => {
  const light = window.heldLights.at(-1)?.light;
  if (light === undefined) throw new Error("There is no light");
  const { left, top, width, height } = light.getBoundingClientRect();
  return { left, top, width, height };
};

const darken = () => {
  const animation = window.heldLights.at(-1)?.animation;
  if (animation !== undefined) animation.currentTime = 0;
};

interface Shots {
  readonly lit: string;
  readonly dark: string;
  readonly clip: { readonly x: number; readonly y: number };
}

// Which sides lack how much of the light.
async function lacking({
  lit,
  dark,
  clip,
}: Shots): Promise<(readonly [string, number])[]> {
  const held = window.heldLights.at(-1);
  if (held === undefined) return [];
  held.animation.currentTime =
    Number(held.animation.effect?.getTiming().delay) +
    Number(held.animation.effect?.getTiming().duration) * 0.4;
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (context === null) return [];
  const pixels = async (shot: string) => {
    const image = new Image();
    image.src = `data:image/png;base64,${shot}`;
    await image.decode();
    canvas.width = image.width;
    canvas.height = image.height;
    context.drawImage(image, 0, 0);
    return context.getImageData(0, 0, image.width, image.height);
  };
  const [on, off] = [await pixels(lit), await pixels(dark)];

  // The browser gives the shadow of this moment as a colour and four lengths; the light is the last one.
  const shadow = getComputedStyle(held.light)
    .boxShadow.split(/,(?![^(]*\))/)
    .at(-1);
  const colour = shadow?.match(/[a-z]+\(.*\)/)?.[0] ?? "";
  const [, , blur = 0, spread = 0] = [
    ...(shadow?.replace(colour, "").matchAll(/-?[\d.]+(?=px)/g) ?? []),
  ].map(Number);
  // Mixed over black and over white, it gives its colour and how much it covers.
  const over = (ground: string) => {
    context.fillStyle = ground;
    context.fillRect(0, 0, 1, 1);
    context.fillStyle = colour;
    context.fillRect(0, 0, 1, 1);
    return [...context.getImageData(0, 0, 1, 1).data];
  };
  const [black, white] = [over("#000"), over("#fff")];
  const alpha = 1 - ((white[1] ?? 0) - (black[1] ?? 0)) / 255;
  const tint = black.map((value) => value / alpha);

  const box = held.light.getBoundingClientRect();
  const sigma = blur / 2;
  const below = (place: number) => 1 / (1 + Math.exp((-1.702 * place) / sigma));
  const within = (place: number, from: number, to: number) =>
    below(place - from + spread) - below(place - to - spread);
  const sums = new Map<string, { wanted: number; there: number }>();
  for (let row = 0; row < on.height; row++)
    for (let column = 0; column < on.width; column++) {
      const x = clip.x + column + 0.5;
      const y = clip.y + row + 0.5;
      const isBeside = y > box.top + 4 && y < box.bottom - 4;
      const isAbove = x > box.left + 4 && x < box.right - 4;
      const side =
        isAbove && y < box.top - 1
          ? "top"
          : isAbove && y > box.bottom + 1
            ? "bottom"
            : isBeside && x < box.left - 1
              ? "left"
              : isBeside && x > box.right + 1
                ? "right"
                : undefined;
      const wanted =
        alpha * within(x, box.left, box.right) * within(y, box.top, box.bottom);
      if (side === undefined || wanted < 0.03) continue;
      let step = 0;
      let way = 0;
      for (let channel = 0; channel < 3; channel++) {
        const at = (row * on.width + column) * 4 + channel;
        const ground = off.data[at] ?? 0;
        const towards = (tint[channel] ?? 0) - ground;
        step += ((on.data[at] ?? 0) - ground) * towards;
        way += towards * towards;
      }
      // On a ground of nearly its own colour no light is seen.
      if (way < 300) continue;
      const sum = sums.get(side) ?? { wanted: 0, there: 0 };
      sum.wanted += wanted;
      sum.there += Math.min(Math.max(step / way, 0), wanted);
      sums.set(side, sum);
    }
  return [...sums].map(([side, sum]) => [side, 1 - sum.there / sum.wanted]);
}

async function lookAt(page: Page, index: number): Promise<string | undefined> {
  await page.evaluate(press, { selector: controls, index });
  const shines = await page
    .waitForFunction(() => window.heldLights.length > 0, undefined, {
      timeout: 3000,
    })
    .then(
      () => true,
      () => false,
    );
  // Some only work, or fail, to show how that looks.
  if (!shines) return undefined;
  const { left, top, width, height } = await page.evaluate(shapeOfLight);
  const x = Math.max(0, Math.floor(left - margin));
  const y = Math.max(0, Math.floor(top - margin));
  const clip = {
    x,
    y,
    width: Math.ceil(left + width + margin) - x,
    height: Math.ceil(top + height + margin) - y,
  };
  const lit = (await page.screenshot({ clip })).toString("base64");
  await page.evaluate(darken);
  const dark = (await page.screenshot({ clip })).toString("base64");
  const sides = await page.evaluate(lacking, { lit, dark, clip });
  await page.evaluate(() => {
    for (const { animation } of window.heldLights) animation.finish();
  });
  const cut = sides.filter(([, share]) => share > mayMiss);
  if (cut.length === 0) return undefined;
  const lost = cut.map(
    ([side, share]) => `${Math.round(share * 100)} % at the ${side}`,
  );
  return `The light of control ${index} (${Math.round(width)} x ${Math.round(height)} px) lacks ${lost.join(", ")}`;
}

export async function cutLights(page: Page): Promise<readonly string[]> {
  const problems: string[] = [];
  for (const index of await page.evaluate(kindsOf, controls)) {
    if ((await lookAt(page, index)) === undefined) continue;
    // What moved between the two pictures does not do so twice.
    await page.waitForTimeout(1700);
    const again = await lookAt(page, index);
    if (again !== undefined) problems.push(again);
  }
  return problems;
}
