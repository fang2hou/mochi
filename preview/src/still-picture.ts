const quietMs = 300;
const lookMs = 100;
const longestMs = 3000;

const isMoving = (element: Element) =>
  element
    .getAnimations({ subtree: true })
    .some(
      ({ effect, playState }) =>
        playState === "running" && effect?.getTiming().iterations !== Infinity,
    );

// Calls once nothing in it has changed or moved for a moment, at the latest after three seconds.
export function whenStill(element: Element, done: () => void): () => void {
  const begun = performance.now();
  let changed = begun;
  const changes = new MutationObserver(() => {
    changed = performance.now();
  });
  changes.observe(element, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
  });
  const stop = () => {
    window.clearInterval(timer);
    changes.disconnect();
  };
  const timer = window.setInterval(() => {
    const now = performance.now();
    const isStill = now - changed > quietMs && !isMoving(element);
    if (!isStill && now - begun < longestMs) return;
    stop();
    done();
  }, lookMs);
  return stop;
}

export interface StillPicture {
  readonly content: DocumentFragment;
  // How far each of its elements was scrolled, by its number.
  readonly scrolled: readonly (readonly [at: number, top: number])[];
}

const elementsIn = (root: ParentNode) => [...root.querySelectorAll("*")];

// What an element looks like, without anything that runs, listens or takes the focus.
export function stillPictureOf(element: Element): StillPicture {
  const shown = elementsIn(element);
  const content = document.createDocumentFragment();
  for (const child of element.childNodes) content.append(child.cloneNode(true));
  const copies = elementsIn(content);
  for (const [at, own] of shown.entries()) {
    const copy = copies[at];
    if (own instanceof HTMLInputElement && copy instanceof HTMLInputElement)
      copy.setAttribute("value", own.value);
    if (own instanceof HTMLTextAreaElement && copy !== undefined)
      copy.textContent = own.value;
    if (own instanceof HTMLCanvasElement && copy instanceof HTMLCanvasElement)
      copy.getContext("2d")?.drawImage(own, 0, 0);
  }
  // It offers a way on, and a picture has none.
  const latest = content.querySelector<HTMLElement>(".ui-chat-thread__latest");
  if (latest !== null) latest.style.display = "none";
  return {
    content,
    scrolled: shown.flatMap((each, at) =>
      each.scrollTop > 0 ? [[at, each.scrollTop] as const] : [],
    ),
  };
}

export function showPicture(
  place: Element,
  { content, scrolled }: StillPicture,
) {
  place.replaceChildren(content.cloneNode(true));
  if (scrolled.length === 0) return;
  const shown = elementsIn(place);
  for (const [at, top] of scrolled) {
    const each = shown[at];
    if (each !== undefined) each.scrollTop = top;
  }
}
