export const segmentItemClass = "ui-segmented__item";

// Which item of a row the pointer is on, and which has the focus of the keyboard. A pointer that rests while the keys
// are used, and under which the page has only moved another item, asks for nothing until it is moved.
export class SegmentPointer {
  // The last pointer was a finger, which cannot hover.
  isFinger = false;
  #under: HTMLElement | undefined;
  #focused: HTMLElement | undefined;
  #rests = false;
  #at = "";
  readonly #row: HTMLElement;
  readonly #changed: () => void;
  readonly #listening = new AbortController();

  constructor(row: HTMLElement, changed: () => void) {
    this.#row = row;
    this.#changed = changed;
    this.#on("pointerover", this.#point);
    this.#on("pointermove", this.#point);
    this.#on("pointerdown", ({ pointerType }) => {
      this.isFinger = pointerType === "touch";
    });
    this.#on("pointerleave", () =>
      this.#answer(() => {
        this.#under = undefined;
      }),
    );
    this.#on("keydown", () =>
      this.#answer(() => {
        this.#rests = true;
      }),
    );
    this.#on("focusin", ({ target }) =>
      this.#answer(() => {
        const item = this.#itemAt(target);
        this.#focused = item?.matches(":focus-visible") ? item : undefined;
      }),
    );
    this.#on("focusout", () =>
      this.#answer(() => {
        this.#focused = undefined;
      }),
    );
  }

  get hovered(): HTMLElement | undefined {
    return this.#rests ? undefined : this.#under;
  }

  get item(): HTMLElement | undefined {
    return this.hovered ?? this.#focused;
  }

  stop() {
    this.#listening.abort();
  }

  #on<Type extends keyof HTMLElementEventMap>(
    type: Type,
    listener: (event: HTMLElementEventMap[Type]) => void,
  ) {
    const { signal } = this.#listening;
    this.#row.addEventListener(type, listener, { signal, passive: true });
  }

  #answer(change: () => void) {
    const before = this.item;
    change();
    if (this.item !== before) this.#changed();
  }

  #itemAt(target: EventTarget | null): HTMLElement | undefined {
    const item =
      target instanceof Element
        ? target.closest<HTMLElement>(`.${segmentItemClass}`)
        : null;
    return item?.parentElement === this.#row ? item : undefined;
  }

  // Between two items it is still on the one it has left.
  readonly #point = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    const at = `${event.screenX} ${event.screenY}`;
    const hasMoved = at !== this.#at;
    this.#at = at;
    this.#answer(() => {
      if (hasMoved) this.#rests = false;
      this.#under = this.#itemAt(event.target) ?? this.#under;
    });
  };
}
