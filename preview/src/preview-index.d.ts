declare module "virtual:preview-index" {
  export interface DemoEntry {
    readonly name: string;
    readonly title: {
      readonly ja: string;
      readonly zh: string;
      readonly en: string;
    };
    readonly group: string;
    // What an example screen is about.
    readonly topic?: string;
    // Its samples are examples in frames, each with its code.
    readonly inFrames: boolean;
    // The files of the library a whole screen imports.
    readonly parts: readonly string[];
  }
  export interface ItemEntry {
    readonly name: string;
    readonly title: string;
    readonly packages: readonly string[];
    readonly items: readonly string[];
    readonly files: readonly string[];
  }
  export const demos: readonly DemoEntry[];
  export const items: readonly ItemEntry[];
  export const componentCount: number;
}

declare module "virtual:preview-parts/*" {
  export const parts: Readonly<
    Record<string, import("./part-entry").PartProps>
  >;
}
