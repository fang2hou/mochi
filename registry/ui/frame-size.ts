import { caught, followed } from "./frame-handle";
import { type LineHand, lineHand, type LineOwner } from "./line-hand";
import { sayPlace } from "./panel-line";
import type { LineLimits } from "./panel-sizes";
import { type Step, watchSize } from "./together";

// In pixels.
export interface FrameSize {
  readonly width?: number;
  readonly height?: number;
}

export type FrameSide = keyof FrameSize;

export interface FrameOptions {
  /**
   * The initial size, which double-clicking the handle also restores. Any omitted dimension sizes to the container or
   * content.
   */
  readonly defaultSize?: FrameSize;
  /** The minimum size when dragging, in pixels. */
  readonly minSize?: FrameSize;
  /** The maximum size when dragging, in pixels, clamped to the available space. */
  readonly maxSize?: FrameSize;
  /** The controlled size, in pixels. */
  readonly size?: FrameSize;
  /** Called continuously with the current size while dragging the handle. */
  readonly onSizeChange?: (size: FrameSize) => void;
  /** Called once with the final size when dragging ends or after a keyboard resize. */
  readonly onSizeCommitted?: (size: FrameSize) => void;
  /** Pixel widths and heights where the handle gently snaps, in addition to the initial size. */
  readonly snaps?: FrameSnaps;
}

export interface FrameSnaps {
  readonly width?: readonly number[];
  readonly height?: readonly number[];
}

// Widths of phones, tablets and windows for which pages are commonly drawn.
export const commonWidths = [320, 390, 480, 640, 768, 1024, 1280] as const;

export const leastSide = 120;
const farAway = 100_000;

interface FrameParts {
  readonly root: HTMLElement;
  readonly box: HTMLElement;
  readonly handle: HTMLElement;
  readonly label: HTMLElement;
}

interface FrameHold {
  readonly draw: (x: number, y: number) => void;
  readonly drop: () => void;
}

// Writes the size itself, so nothing renders while the handle is drawn.
export class FrameDrawing {
  readonly #parts: FrameParts;
  readonly #sides: readonly FrameSide[];
  readonly #options: () => FrameOptions;
  readonly #hands: ReadonlyMap<FrameSide, LineHand>;
  readonly #now = new Map<FrameSide, number>();
  readonly #goal = new Map<FrameSide, number>();
  readonly #room = new Map<FrameSide, number>();
  #isCommitting = false;
  #isHeld = false;

  constructor(
    parts: FrameParts,
    sides: readonly FrameSide[],
    options: () => FrameOptions,
  ) {
    this.#parts = parts;
    this.#sides = sides;
    this.#options = options;
    this.#hands = new Map(
      sides.map((side) => [side, lineHand(this.#ownerOf(side))]),
    );
  }

  watch(): () => void {
    const resize = watchSize(this.#read);
    resize.observe(this.#parts.box);
    return () => {
      resize.disconnect();
      for (const hand of this.#hands.values()) hand.stop();
    };
  }

  take(): FrameHold {
    this.#isHeld = true;
    const holds = [...this.#hands].map(([side, hand]) => {
      const share = this.#measure(side);
      const start = this.#measured(side);
      return { side, share, start, hold: hand.take() };
    });
    this.#say();
    return {
      draw: (x, y) => {
        for (const { side, share, start, hold } of holds) {
          const wanted = start + (side === "width" ? x : y) / share;
          hold.draw(caught(wanted, this.#snapsOf(side)) - start);
        }
      },
      drop: () => {
        this.#isHeld = false;
        for (const { hold } of holds) hold.drop();
        this.#heedSoon();
      },
    };
  }

  step(side: FrameSide, by: number): boolean {
    return this.#move([side], (hand) => hand.step(by));
  }

  toEnd(end: "least" | "most") {
    this.#move(this.#sides, (hand) => hand.toEnd(end));
  }

  toNormal() {
    this.#move(this.#sides, (hand) => hand.toNormal());
  }

  // What the page says of the size. While the handle is held the hand decides.
  heed() {
    const { size } = this.#options();
    if (this.#isHeld || size === undefined) return;
    for (const [side, hand] of this.#hands) {
      const wanted = size[side];
      const now = this.#goal.get(side) ?? this.#measured(side);
      if (wanted === undefined || Math.abs(wanted - now) < 1) continue;
      hand.go({ size: wanted, folded: undefined });
    }
  }

  // Which sizes it can reach is only asked when somebody is about to change them.
  look() {
    for (const side of this.#sides) this.#measure(side);
    this.#say();
  }

  #move(sides: readonly FrameSide[], how: (hand: LineHand) => void): boolean {
    let isMoved = false;
    for (const side of sides) {
      const hand = this.#hands.get(side);
      if (hand === undefined) continue;
      if (!hand.isMoving()) this.#measure(side);
      how(hand);
      isMoved = true;
    }
    if (isMoved) this.#heedSoon();
    return isMoved;
  }

  // A page that keeps its own size gets it back.
  #heedSoon() {
    if (this.#options().size !== undefined)
      window.setTimeout(() => this.heed(), 0);
  }

  #ownerOf(side: FrameSide): LineOwner {
    return {
      place: () => ({
        size: this.#goal.get(side) ?? this.#measured(side),
        folded: undefined,
      }),
      limits: () => this.#limitsOf(side),
      normal: () =>
        this.#options().defaultSize?.[side] ?? this.#limitsOf(side).most,
      opened: () => this.#measured(side),
      show: (size, place) => {
        const { root } = this.#parts;
        root.style.setProperty(`--frame-${side}`, `${size}px`);
        if (Math.abs(size - place.size) < 0.01) {
          this.#goal.delete(side);
          if (!this.#isHeld && this.#asksForMore(side, size))
            root.style.removeProperty(`--frame-${side}`);
        }
        this.#tell(side, place.size);
      },
      settle: ({ size }) => {
        if (this.#hands.get(side)?.isMoving() === true)
          this.#goal.set(side, size);
        this.#tell(side, size);
        this.#commit();
      },
    };
  }

  // A page that asks for more than there is gets all the room, also when that changes.
  #asksForMore(side: FrameSide, size: number): boolean {
    const { most } = this.#limitsOf(side);
    return size >= most && (this.#options().size?.[side] ?? 0) > most;
  }

  #snapsOf(side: FrameSide): readonly number[] {
    const { snaps, defaultSize } = this.#options();
    const own = defaultSize?.[side];
    const common =
      snaps?.[side] ?? (side === "width" ? commonWidths : undefined) ?? [];
    return own === undefined ? common : [own, ...common];
  }

  #measured(side: FrameSide): number {
    const { box } = this.#parts;
    return side === "width" ? box.offsetWidth : box.offsetHeight;
  }

  #limitsOf(side: FrameSide): LineLimits {
    const { minSize, maxSize } = this.#options();
    const room = this.#room.get(side) ?? this.#measured(side);
    const most = Math.min(maxSize?.[side] ?? farAway, room);
    return { least: Math.min(minSize?.[side] ?? leastSide, most), most };
  }

  // Lets the page say how much room there is and which way the edge goes when the frame grows. The other side is held
  // meanwhile, for a page that became shorter would scroll.
  #measure(side: FrameSide): number {
    const { root } = this.#parts;
    const name = `--frame-${side}`;
    const other = side === "width" ? "height" : "width";
    const before = root.style.getPropertyValue(name);
    const held = root.style[other];
    const isTurned = getComputedStyle(root).direction === "rtl";
    const edge = () => {
      const { left, right, bottom } = root.getBoundingClientRect();
      return side === "height" ? bottom : isTurned ? left : right;
    };
    const size = this.#measured(side);
    const from = edge();
    root.style[other] =
      `${other === "height" ? root.offsetHeight : root.offsetWidth}px`;
    root.style.setProperty(name, `${farAway}px`);
    const room = this.#measured(side);
    // Nothing holds a height back but the window.
    this.#room.set(
      side,
      room > farAway / 2 ? Math.max(window.innerHeight, size) : room,
    );
    const next = room - size > 40 ? size + 40 : size - 40;
    root.style.setProperty(name, `${next}px`);
    const share = followed(edge() - from, this.#measured(side) - size);
    if (before === "") root.style.removeProperty(name);
    else root.style.setProperty(name, before);
    root.style[other] = held;
    return share;
  }

  #tell(side: FrameSide, size: number) {
    const now = Math.round(size);
    if (this.#now.get(side) === now) return;
    this.#now.set(side, now);
    this.#say();
    this.#options().onSizeChange?.(this.#size());
  }

  #commit() {
    if (this.#isCommitting) return;
    this.#isCommitting = true;
    queueMicrotask(() => {
      this.#isCommitting = false;
      this.#options().onSizeCommitted?.(this.#size());
    });
  }

  #size(): FrameSize {
    return Object.fromEntries(
      this.#sides.map((side) => [
        side,
        this.#now.get(side) ?? this.#measured(side),
      ]),
    );
  }

  // The room around it has changed, or its content.
  readonly #read: Step = () => {
    const sizes = this.#sides.map((side) => this.#measured(side));
    return () => {
      if (this.#isHeld || this.#goal.size > 0) return undefined;
      for (const [index, side] of this.#sides.entries())
        this.#now.set(side, sizes[index] ?? 0);
      this.#say();
      return undefined;
    };
  };

  #say() {
    const { handle, label } = this.#parts;
    const size = this.#size();
    const [side = "width"] = this.#sides;
    sayPlace(handle, this.#limitsOf(side), {
      size: size[side] ?? 0,
      folded: undefined,
    });
    const text = this.#sides.map((each) => size[each]).join(" × ");
    handle.setAttribute("aria-valuetext", `${text} px`);
    label.textContent = `${text} px`;
  }
}
