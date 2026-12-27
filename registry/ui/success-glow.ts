import {
  type Box,
  glowBounds,
  glowMask,
  glowStrength,
  type Rim,
} from "./glow-bounds";
import "./success-glow.css";

export interface SuccessGlowOptions {
  // How long the check takes to be drawn; the light starts after it.
  readonly after?: number;
  // A selector the control matches for as long as it is confirmed, such as `[data-checked]`. Without it the light goes.
  readonly holds?: string;
}

const milliseconds = (time: string) =>
  Number.parseFloat(time) * (time.trim().endsWith("ms") ? 1 : 1000);

const shadow = (blur: number, spread: number, strength: number) =>
  `0 0 calc(var(--glow-spread) * ${blur}) calc(var(--glow-spread) * ${spread}) color-mix(in srgb, var(--glow-color) ${strength}%, transparent)`;

const framesOf = (strength: number): Keyframe[] => [
  { boxShadow: shadow(0, 0, 0) },
  { boxShadow: shadow(0.5, 0.2, strength), offset: 0.18 },
  { boxShadow: shadow(1.4, 1, 0) },
];

const stillFramesOf = (strength: number): Keyframe[] =>
  [0, strength, 0].map((each) => ({ boxShadow: shadow(0, 0.2, each) }));

// The furthest the light reaches, in spreads: the blur of the last frame lies half outside its edge.
const reachInSpreads = 1.7;
// Over how many spreads it runs out where its space ends.
const softInSpreads = 1;

const boxOf = ({ left, top, right, bottom }: DOMRect): Box => ({
  left,
  top,
  right,
  bottom,
});

const scrolls = (overflow: string) =>
  overflow === "auto" || overflow === "scroll";

function* around(control: HTMLElement): Generator<HTMLElement> {
  const { body } = control.ownerDocument;
  for (
    let part = control.parentElement;
    part !== null && part !== body;
    part = part.parentElement
  )
    yield part;
}

// What cuts off its content around the control, and the window.
function rimsOf(control: HTMLElement, view: Window): readonly Rim[] {
  const { clientWidth, clientHeight } = control.ownerDocument.documentElement;
  const rims: Rim[] = [
    {
      box: { left: 0, top: 0, right: clientWidth, bottom: clientHeight },
      cutsX: true,
      cutsY: true,
      endsX: true,
      endsY: true,
      radius: 0,
    },
  ];
  for (const part of around(control)) {
    const style = view.getComputedStyle(part);
    const cutsAll =
      /paint|strict|content/.test(style.contain) || style.clipPath !== "none";
    const cutsX = cutsAll || style.overflowX !== "visible";
    const cutsY = cutsAll || style.overflowY !== "visible";
    if (!cutsX && !cutsY) continue;
    // What it cuts begins inside its border.
    const outer = part.getBoundingClientRect();
    const left = outer.left + part.clientLeft;
    const top = outer.top + part.clientTop;
    rims.push({
      box: {
        left,
        top,
        right: outer.right - part.clientLeft,
        bottom: outer.bottom - part.clientTop,
      },
      cutsX,
      cutsY,
      // A box that only clips also reports content beyond its edge, but nothing in it ever scrolls away.
      endsX:
        part.scrollLeft !== 0 ||
        (scrolls(style.overflowX) && part.scrollWidth > part.clientWidth),
      endsY:
        part.scrollTop !== 0 ||
        (scrolls(style.overflowY) && part.scrollHeight > part.clientHeight),
      radius: Number.parseFloat(style.borderTopLeftRadius) || 0,
    });
  }
  return rims;
}

const areApart = (one: Box, other: Box) =>
  one.right <= other.left ||
  other.right <= one.left ||
  one.bottom <= other.top ||
  other.bottom <= one.top;

// The part of the page that may lie over the control's own: a bar that stays while the rest scrolls, a popup, or what is
// raised. A raised neighbour beside the control, such as a scrollbar, takes no light away.
function coverOf(
  found: Element,
  control: HTMLElement,
  view: Window,
  isOver: boolean,
): Box | undefined {
  let stays: Element | undefined;
  let raised: Element | undefined;
  let part: Element | null = found;
  for (; part !== null && !part.contains(control); part = part.parentElement) {
    const { position, zIndex } = view.getComputedStyle(part);
    if (position === "fixed" || position === "sticky") stays = part;
    else if (Number(zIndex) > 0) raised = part;
  }
  const isPopup = part === control.ownerDocument.body;
  const layer = stays ?? (isPopup || isOver ? raised : undefined);
  if (layer === undefined) return undefined;
  const box = boxOf(layer.getBoundingClientRect());
  // What shares its place with the control and is not found there lies under it.
  return isOver || areApart(box, boxOf(control.getBoundingClientRect()))
    ? box
    : undefined;
}

// What lies near the control and is painted after it: layers over it, and neighbours that would only hide its light.
function overlapsOf(control: HTMLElement, view: Window, reach: number) {
  const { left, top, right, bottom } = control.getBoundingClientRect();
  const along = (from: number, to: number) => [
    from - reach,
    from - reach / 2,
    from + 2,
    (from + to) / 2,
    to - 2,
    to + reach / 2,
    to + reach,
  ];
  // Of the control itself only the middle of each edge counts: through a round corner one finds what lies under it.
  const middle = { x: (left + right) / 2, y: (top + bottom) / 2 };
  const near = new Map<Element, boolean>();
  for (const x of along(left, right))
    for (const y of along(top, bottom)) {
      const found = control.ownerDocument.elementFromPoint(x, y);
      if (found === null || found.contains(control) || control.contains(found))
        continue;
      const isWithin = x > left && x < right && y > top && y < bottom;
      const isOver = isWithin && (x === middle.x || y === middle.y);
      if (isWithin && !isOver) continue;
      near.set(found, isOver || near.get(found) === true);
    }
  const covers: Box[] = [];
  let hasNeighbour = false;
  for (const [found, isOver] of near) {
    const cover = coverOf(found, control, view, isOver);
    if (cover !== undefined) covers.push(cover);
    else if (
      control.compareDocumentPosition(found) & Node.DOCUMENT_POSITION_FOLLOWING
    )
      hasNeighbour = true;
  }
  return { covers, hasNeighbour };
}

// The place of the control's layer among those of the page.
function layerIndexOf(control: HTMLElement, view: Window): string {
  let index = "auto";
  for (const part of [control, ...around(control)]) {
    const { zIndex, isolation } = view.getComputedStyle(part);
    if (zIndex !== "auto" || isolation === "isolate") index = zIndex;
  }
  return index;
}

const lights = new WeakMap<HTMLElement, () => void>();

// One soft light from the edge of a control the user has just confirmed something with. Call it from the handler of
// that action, never from a value that changed by itself.
export function successGlow(
  control: HTMLElement,
  { after = 0, holds = "*" }: SuccessGlowOptions = {},
): void {
  const page = control.ownerDocument;
  const view = page.defaultView;
  if (view === null) return;
  lights.get(control)?.();
  const style = view.getComputedStyle(control);
  const spread = Number.parseFloat(style.getPropertyValue("--glow-spread"));
  const still = view.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const strength = glowStrength(control.offsetWidth) * 100;
  const shine = (part: HTMLElement) =>
    part.animate(still ? stillFramesOf(strength) : framesOf(strength), {
      delay: after,
      duration: milliseconds(style.getPropertyValue("--glow-duration")) || 700,
      easing: "cubic-bezier(0.25, 0.1, 0.25, 1)",
      // Beside the shadows the control has already.
      composite: "add",
    });

  let animation = shine(control);
  let stand: HTMLElement | undefined;
  const end = () => {
    animation.cancel();
    stand?.remove();
    lights.delete(control);
  };
  lights.set(control, end);

  // The light goes on where it was, on an element of its own.
  const carryLight = () => {
    const made = page.createElement("div");
    const light = page.createElement("div");
    made.className = "ui-success-glow";
    made.ariaHidden = "true";
    made.style.colorScheme = style.colorScheme;
    made.style.zIndex = layerIndexOf(control, view);
    light.style.setProperty(
      "--glow-color",
      style.getPropertyValue("--glow-color"),
    );
    light.style.setProperty(
      "corner-shape",
      style.getPropertyValue("corner-shape"),
    );
    made.append(light);
    (control.closest("dialog, [popover]") ?? page.body).append(made);
    const { currentTime } = animation;
    animation.cancel();
    animation = shine(light);
    animation.currentTime = currentTime;
    return made;
  };

  const place = () => {
    const at = control.getBoundingClientRect();
    // A part of the page may be shown smaller or larger.
    const scale = at.width / (control.offsetWidth || at.width) || 1;
    const reach = spread * reachInSpreads * scale;
    const soft = spread * softInSpreads * scale;
    const size = Math.ceil(reach + soft);
    const { covers, hasNeighbour } = overlapsOf(control, view, reach);
    const room = glowBounds(boxOf(at), rimsOf(control, view), covers, size);
    if (stand === undefined && room.free && !hasNeighbour) return;
    stand ??= carryLight();
    const light = stand.firstElementChild as HTMLElement;
    stand.style.width = `${at.width + size * 2}px`;
    stand.style.height = `${at.height + size * 2}px`;
    stand.style.translate = `${at.left - size}px ${at.top - size}px`;
    stand.style.maskImage = glowMask(room, size, soft);
    light.style.inset = `${size}px`;
    light.style.setProperty("--glow-spread", `${spread * scale}px`);
    const radius = style.borderTopLeftRadius;
    light.style.borderRadius = radius.endsWith("%")
      ? radius
      : `${Number.parseFloat(radius) * scale}px`;
  };
  const follow = () => {
    if (lights.get(control) !== end) return;
    if (
      animation.playState === "finished" ||
      !control.isConnected ||
      !control.matches(holds)
    ) {
      end();
      return;
    }
    if (Number(animation.currentTime) >= after - 50) place();
    view.requestAnimationFrame(follow);
  };
  // The state the light waits for is drawn by the next frame.
  view.requestAnimationFrame(follow);
}
