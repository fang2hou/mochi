import type { Sizing, Variant } from "./description";

/** From one point of a box to another, both as shares of it. */
export interface SeenGradient {
  readonly from: readonly [x: number, y: number];
  readonly to: readonly [x: number, y: number];
  readonly stops: readonly { readonly color: string; readonly at: number }[];
}

/** What the browser says about one layer, in raw values. Colours are text, lengths are pixels. */
export interface SeenGround {
  readonly background: string | undefined;
  readonly shade: string | undefined;
  readonly gradient?: SeenGradient;
  readonly line:
    | {
        readonly color: string;
        readonly width: number;
        /** Top, right, bottom, left, where it is not all around. */
        readonly sides?: readonly boolean[];
      }
    | undefined;
  readonly outerLine:
    { readonly color: string; readonly width: number } | undefined;
  readonly shadow: string | undefined;
  readonly radius: number;
  /** Top left, top right, bottom right, bottom left, where they are not alike. */
  readonly corners?: readonly number[];
  readonly isSquircle: boolean;
}

export interface SeenDecoration {
  readonly line: "underline" | "strikethrough";
  readonly isBroken: boolean;
  /** In pixels, where the sheet says it. */
  readonly thickness: number | undefined;
  readonly offset: number | undefined;
  /** Where it is not that of the letters. */
  readonly color: string | undefined;
}

export interface SeenText {
  readonly hasOwnLine?: true;
  readonly isCode?: true;
  readonly decoration?: SeenDecoration;
  readonly characters: string;
  readonly size: number;
  readonly line: number;
  readonly weight: number;
  readonly color: string;
  readonly align: "left" | "center" | "right";
  readonly isCut: boolean;
  readonly isOneLine: boolean;
}

export interface SeenDrawing {
  readonly paths: readonly {
    readonly d: string;
    readonly stroke: string | undefined;
    readonly fill: string | undefined;
    readonly gradient?: SeenGradient;
    readonly width: number;
    /** What lies in it twice is a hole. */
    readonly hasHoles?: true;
    /** Its lines end where they end, and not in a half circle. */
    readonly isBlunt?: true;
    /** How long its dashes and gaps are. */
    readonly dashes?: readonly number[];
    /** Drawn out of focus inside another outline. */
    readonly soft?: { readonly blur: number; readonly within: string };
  }[];
  readonly grid: number;
}

export interface SeenLayout {
  readonly direction: "horizontal" | "vertical";
  readonly gap: number;
  /** Top, right, bottom, left. */
  readonly padding: readonly number[];
  readonly border: readonly number[];
  readonly main: "min" | "center" | "max" | "spaceBetween";
  readonly cross: "min" | "center" | "max" | "baseline";
}

export interface SeenIconSize {
  readonly size: number;
  readonly stroke: number;
}

export interface SeenUse {
  readonly component: string;
  readonly variant: Variant;
  readonly texts: Readonly<Record<string, string>>;
  readonly shown: Readonly<Record<string, boolean>>;
  readonly icons: Readonly<Record<string, string>>;
  readonly sizes: Readonly<Record<string, SeenIconSize>>;
  /** The colours of its drawing, where it takes those of the text around it. */
  readonly inks: SeenDrawing["paths"];
}

export interface SeenLayer {
  readonly name: string;
  readonly box: readonly [x: number, y: number, width: number, height: number];
  readonly width: Sizing;
  readonly height: Sizing;
  readonly minWidth?: number;
  readonly minHeight?: number;
  readonly maxWidth?: number;
  /** It is as wide as the place it was drawn in, and in the file as wide as somebody makes it. */
  readonly isSampleWidth?: boolean;
  readonly absolute?: {
    readonly horizontal: "left" | "right" | "stretch" | "center" | "share";
    readonly vertical: "top" | "bottom" | "stretch" | "center";
  };
  readonly opacity: number;
  readonly clips: boolean;
  /** It keeps the dark side of the colours in either appearance. */
  readonly isDark?: true;
  readonly ground?: SeenGround;
  readonly layout?: SeenLayout;
  readonly text?: SeenText;
  readonly icon?: {
    readonly name: string;
    readonly size: number;
    readonly color: string;
    readonly stroke: number;
  };
  readonly drawing?: SeenDrawing;
  /** A picture as a data address. */
  readonly picture?: string;
  readonly use?: SeenUse;
  readonly isExposed?: true;
  readonly textProperty?: string;
  readonly shownProperty?: string;
  readonly swapProperty?: string;
  readonly slotProperty?: string;
  readonly children: readonly SeenLayer[];
}

export interface SeenVariant {
  readonly variant: Variant;
  readonly isOnDesk: boolean;
  readonly layer: SeenLayer;
}

export interface SeenSet {
  readonly component: string;
  readonly variants: Readonly<Record<string, readonly string[]>>;
  readonly rows: readonly string[];
  readonly about: string | undefined;
  readonly page: string | undefined;
  readonly keepsSize: boolean;
  readonly code: string;
  readonly seen: readonly SeenVariant[];
}

export interface SeenToken {
  readonly name: string;
  readonly value: string;
}

export interface SeenTokens {
  readonly colors: readonly SeenToken[];
  readonly goldColors: readonly SeenToken[];
  readonly lengths: readonly SeenToken[];
  readonly shadows: readonly SeenToken[];
}

export interface SeenIcon {
  readonly name: string;
  readonly drawing: SeenDrawing;
}

/** What the page of the stage offers to the program that opened it. */
export interface Stage {
  readonly parts: readonly string[];
  /** The part each component belongs to. */
  readonly owners: () => Readonly<Record<string, string>>;
  readonly icons: () => readonly SeenIcon[];
  readonly tokens: () => SeenTokens;
  /** Draws every variant of a part, and names the states the browser has to be told. */
  readonly show: (part: string) => Promise<readonly string[]>;
  /** Values that say which token they come from. */
  readonly mark: (sheet: string) => void;
  readonly look: (theme: string, isDark: boolean) => void;
  readonly read: () => readonly SeenSet[];
  /** Where each variant stands on the page. */
  readonly places: () => readonly {
    readonly component: string;
    readonly variant: Variant;
    readonly box: readonly number[];
  }[];
}

declare global {
  interface Window {
    stage: Stage;
  }
}
