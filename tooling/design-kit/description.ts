import type { ReactNode } from "react";

export type Variant = Readonly<Record<string, string>>;

export type Sizing = "hug" | "fill" | "fixed";

/** What the reader cannot know about a layer. The keys of `layers` are selectors inside the part. */
export interface LayerNote {
  readonly name?: string;
  /** The text property its words come from. */
  readonly text?: string;
  /** The boolean property that shows it. An icon also gets `<property> icon`, which exchanges it. */
  readonly shown?: string;
  /** The property that exchanges an icon that is always there. */
  readonly swap?: string;
  /** The property under which it takes any content. */
  readonly slot?: string;
  readonly skip?: boolean;
  readonly width?: Sizing;
  readonly height?: Sizing;
  /** The least width of an instance, where a grid of the code gives it. */
  readonly minWidth?: number;
  /** It keeps this layer although it is not seen, such as a tick that only a chosen row shows. */
  readonly unseen?: boolean;
  /** An element elsewhere in the part whose ground it takes, such as a thumb that slides below the items. */
  readonly groundOf?: string;
  /** Children that share a column in a grid, as selectors: they get a frame of their own. */
  readonly column?: { readonly name: string; readonly of: readonly string[] };
}

export interface SetDescription {
  /** Its name in the code, which is also its name in the file. */
  readonly component: string;
  /** What in the rendered tree is the component. */
  readonly root: string;
  /** Each property with its values, the default first. `state` is not a prop of the code. */
  readonly variants: Readonly<Record<string, readonly string[]>>;
  readonly omit?: (variant: Variant) => boolean;
  readonly render: (variant: Variant, cell: HTMLElement) => ReactNode;
  /** Styles for the stage alone, such as those that keep a popup in its cell. */
  readonly sheet?: string;
  /** Where a state is applied when it is not the root. */
  readonly target?: string | ((variant: Variant) => string);
  /** Attributes a library sets by itself in a state, such as the row an arrow key has reached. */
  readonly marks?: (variant: Variant) => Readonly<Record<string, string>>;
  /** Which properties make the rows; the others make the columns. */
  readonly rows?: readonly string[];
  /** The width of the box the part is drawn in, where it fills one. */
  readonly width?: number;
  readonly layers?: Readonly<Record<string, LayerNote>>;
  /** The variant of an element inside another part, where the classes do not say it. */
  readonly recognise?: (element: Element) => Partial<Record<string, string>>;
  /** What is white itself stands on the ground of the page. */
  readonly isOnDesk?: (variant: Variant) => boolean;
  /** It is a drawing more than a box, such as a switch, and has one size in every density. */
  readonly keepsSize?: true;
  readonly about?: string;
  /** What a developer writes for it. `tone={tone}` takes the property of that name; other braces stay. */
  readonly code: string;
}

/** The sets of one file of `registry/ui`, the smaller ones first. */
export const describePart = (
  ...sets: readonly SetDescription[]
): readonly SetDescription[] => sets;

export const yesOrNo = ["false", "true"] as const;

/** The states of what is pressed, as the browser has them. */
export const pressStates = [
  "rest",
  "hover",
  "pressed",
  "focus",
  "disabled",
] as const;
