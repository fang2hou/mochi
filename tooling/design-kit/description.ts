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
  /**
   * It is drawn here with what is in it and is no instance: an instance shows in its slot what its main has there.
   */
  readonly inPlace?: true;
  readonly width?: Sizing;
  readonly height?: Sizing;
  /** Its words keep their own line where no text style has it, such as running text. */
  readonly ownLine?: true;
  /** The least width of an instance, where a grid of the code gives it. */
  readonly minWidth?: number;
  /** It keeps this layer although it is not seen, such as a tick that only a chosen row shows. */
  readonly unseen?: boolean;
  /** An instance whose own properties are offered beside those of the component, such as the initials of an avatar. */
  readonly exposed?: true;
  /** All that is drawn in it, one `svg` or several, is one drawing cut off at its edge. */
  readonly drawing?: true;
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
  /** Its drawing has the colour of the text around it, such as that of a spinner. */
  readonly takesInk?: true;
  /** The page of the site that shows it, for a file of `registry/ui` that has none of its own. */
  readonly page?: string;
  /** What is drawn by a script takes this long, in milliseconds, until it has come to rest. */
  readonly restsAfter?: number;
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
