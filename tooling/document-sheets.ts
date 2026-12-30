// The pages of the proposal in the example `document-making`, as they go from the browser to the files.
export type Block = { readonly id: string } & (
  | { readonly kind: "text"; readonly text: string }
  | {
      readonly kind: "figures";
      readonly items: readonly {
        readonly value: string;
        readonly unit: string;
        readonly label: string;
      }[];
    }
  | {
      readonly kind: "list";
      readonly look: "points" | "columns";
      readonly items: readonly {
        readonly head: string;
        readonly body?: string;
        readonly mark?: string;
      }[];
    }
  | { readonly kind: "table"; readonly rows: readonly (readonly string[])[] }
  | {
      readonly kind: "chart";
      readonly name: string;
      readonly unit: string;
      readonly labels: readonly string[];
      readonly values: readonly number[];
    }
);

export interface Sheet {
  readonly id: string;
  readonly title: string;
  readonly blocks: readonly Block[];
}

export interface Box {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

// How the pages look, in pixels of a page of `width`; the corners are what the tokens of the kit say.
export interface Look {
  readonly width: number;
  readonly corners: { readonly [name in "inside" | "tag"]: number };
  readonly sizes: {
    readonly [
      name in "label" | "note" | "body" | "title" | "figure" | "cover"
    ]: number;
  };
  readonly ink: {
    readonly [
      name in
        | "ground"
        | "panel"
        | "strong"
        | "text"
        | "quiet"
        | "line"
        | "bar"
        | "gold"
        | "tint"
        | "deep"
    ]: string;
  };
}

export interface Proposal {
  readonly file: string;
  readonly sheets: readonly Sheet[];
  readonly look: Look;
  // Where a block stands, by the names of its page and itself.
  readonly boxes: Readonly<Record<string, Box>>;
}
