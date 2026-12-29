import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { still } from "../../registry/ui/glide";
import { tokenMs } from "../../registry/ui/presence";
import { parseColour } from "./colour";
import { afterPaint } from "./loading";

// How the whole page passes from one look to another, by its side or by its theme.
interface Look {
  readonly isShown: () => boolean;
  readonly show: () => void;
}

const root = document.documentElement;
const looks: Look[] = [];
const listeners = new Set<() => void>();
let version = 0;

const isShown = () => looks.every((look) => look.isShown());

export function addLook(look: Look) {
  looks.push(look);
  look.show();
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const useShownLook = <Value>(read: () => Value): Value =>
  useSyncExternalStore(subscribe, read);

// For what reads the colours itself: another number for every look the page has had.
export const useLookVersion = (): number => useShownLook(() => version);

// Works out the colours of the whole page anew. What stands in one of `fading` keeps its own fade.
export function showLooks(fading: readonly Element[] = []) {
  // Without motion every element has a transition of next to nothing, and an ink would go down the page from parent to
  // child, one after the other: Safari takes seconds for it.
  root.toggleAttribute("data-turning", still());
  for (const look of looks) look.show();
  version += 1;
  // Every ink of the page would fade, each frame on a thread that is busy, and be pale until it is done.
  for (const animation of document.getAnimations()) {
    if (!(animation instanceof CSSTransition) || animation.currentTime)
      continue;
    const { effect } = animation;
    const target = effect instanceof KeyframeEffect ? effect.target : null;
    if (!fading.some((element) => element.contains(target))) animation.finish();
  }
  root.removeAttribute("data-turning");
  flushSync(() => {
    for (const listener of listeners) listener();
  });
}

const groundOf = (element: Element) =>
  getComputedStyle(element).backgroundColor;

interface MovingControl {
  readonly box: HTMLElement;
  // What has a colour in it, and the one it had.
  readonly grounds: readonly (readonly [HTMLElement, string])[];
}

// The control that was pressed, while its ground is on its way: the box one sees around the two.
function movingControls(): readonly MovingControl[] {
  const thumbs = document.querySelectorAll<HTMLElement>(
    ".ui-selection-indicator",
  );
  return [...thumbs]
    .filter((thumb) => thumb.getAnimations().length > 0)
    .map((thumb) => {
      const track = thumb.parentElement ?? thumb;
      const hasGround = parseColour(groundOf(track))[3] > 0;
      const box = hasGround ? track : (track.parentElement ?? track);
      const grounds = [box, thumb].map((it) => [it, groundOf(it)] as const);
      return { box, grounds };
    });
}

const cornerSteps = 8;

// Along the very edge of the box as it is drawn: further out the picture would lack a piece of the page, and further in
// it would lie over a ground that fades already.
function outlineOf(box: HTMLElement): string {
  const { left, top, right, bottom, width, height } =
    box.getBoundingClientRect();
  const drawn = Number.parseFloat(getComputedStyle(box).borderTopLeftRadius);
  const radius = Math.min(drawn || 0, height / 2, width / 2);
  // A squircle is x⁴ + y⁴ = 1, a circle x² + y² = 1.
  const bend = CSS.supports("corner-shape", "squircle") ? 1 / 2 : 1;
  const along = (share: number) =>
    radius * Math.sign(share) * Math.abs(share) ** bend;
  const points = [0, 1, 2, 3].flatMap((quarter) => {
    const x = quarter === 0 || quarter === 3 ? right - radius : left + radius;
    const y = quarter < 2 ? bottom - radius : top + radius;
    return Array.from({ length: cornerSteps + 1 }, (_, step) => {
      const angle = ((quarter + step / cornerSteps) * Math.PI) / 2;
      return `${x + along(Math.cos(angle))} ${y + along(Math.sin(angle))}`;
    });
  });
  return `M${points.join("L")}z`;
}

const oldPicture = "::view-transition-old(root)";

// The picture leaves out the control that moves, or it would show its ground a second time, where it was.
function cutOut(controls: readonly MovingControl[]) {
  const { width, height } = getComputedStyle(root, oldPicture);
  const isWindow =
    Math.abs(Number.parseFloat(width) - innerWidth) < 1 &&
    Math.abs(Number.parseFloat(height) - innerHeight) < 1;
  // With the bars of a phone the picture is larger than the page, and by how much on which side nobody can ask.
  if (!isWindow || controls.length === 0) return;
  const whole = `M0 0H${innerWidth}V${innerHeight}H0z`;
  const holes = controls.map(({ box }) => outlineOf(box)).join("");
  root.animate(
    { clipPath: `path(evenodd, "${whole}${holes}")` },
    { fill: "forwards", pseudoElement: oldPicture },
  );
}

let passing = false;

// The old picture of the page fades over the living one, which has the new colours from the start. To work the colours
// out for every frame would take a long page far longer than a frame.
export function passOver() {
  if (passing) return;
  if (isShown() || still() || !document.startViewTransition) {
    showLooks();
    return;
  }
  passing = true;
  let controls: readonly MovingControl[] = [];
  const passage = document.startViewTransition(() => {
    // Only the old picture is taken: a page that is shown as a picture itself answers no press.
    root.style.viewTransitionName = "none";
    controls = movingControls();
    showLooks(controls.map(({ box }) => box));
  });
  passage.ready.then(
    () => {
      cutOut(controls);
      const timing: KeyframeAnimationOptions = {
        duration: tokenMs("--duration-fade-in", document),
        easing: getComputedStyle(root).getPropertyValue("--ease").trim(),
      };
      const fades = [
        root.animate(
          { opacity: [1, 0] },
          { ...timing, fill: "both", pseudoElement: oldPicture },
        ),
        ...controls.flatMap(({ grounds }) =>
          grounds.map(([element, before]) =>
            element.animate(
              { backgroundColor: [before, groundOf(element)] },
              timing,
            ),
          ),
        ),
      ];
      // The page behind the picture has its new colours painted first, however long it is.
      for (const fade of fades) fade.pause();
      requestAnimationFrame(() => {
        // From the same moment, whether the page moves it or the browser beside the page.
        for (const fade of fades)
          fade.startTime = document.timeline.currentTime;
      });
    },
    // A page that is not seen has turned without a passage.
    () => undefined,
  );
  void passage.finished.finally(() => {
    passing = false;
    root.style.viewTransitionName = "";
    // Pressed again meanwhile.
    if (!isShown()) passOver();
  });
}

// The page itself moves the ground of the control, so one painted frame is all it waits for.
export const passOverAfterPress = () => afterPaint(passOver, 2);
