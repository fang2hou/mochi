import type { ComponentType } from "react";

export interface Turn {
  // Goes up by one with each update and changes one prop.
  readonly turn: number;
}

export interface Case {
  readonly mochi: ComponentType<Turn>;
  // The same thing without us: the parts of Base UI, or plain HTML where it has none.
  readonly bare: ComponentType<Turn>;
  // What one does with it. A press is followed by Escape, which closes what has opened.
  readonly act?: "press" | "type" | "hover" | "menu" | "none";
  // What is pressed or typed into; without it the first control.
  readonly target?: string;
}

export type Cases = Readonly<Record<string, Case>>;

export type Side = "mochi" | "bare";

export interface Look {
  readonly renders: number;
  readonly commits: number;
  readonly observers: number;
  readonly listeners: number;
  readonly nodes: number;
  // Animations that go on for ever.
  readonly endless: number;
}

// What the page has for the script that measures it, as `window.bench`.
export interface Bench {
  readonly names: readonly string[];
  readonly actOf: (name: string) => NonNullable<Case["act"]>;
  readonly countCommits: (on: boolean) => void;
  readonly settle: () => Promise<void>;
  readonly nextFrame: () => Promise<unknown>;
  readonly mount: (name: string, side: Side, count: number) => void;
  readonly update: () => void;
  readonly unmount: () => void;
  readonly target: () => { readonly x: number; readonly y: number } | null;
  readonly look: () => Look;
}
