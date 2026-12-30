// The pages of the proposal in the example `document-making`, as they go from the browser to the files.
type Block =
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
    };

export interface Sheet {
  readonly id: string;
  readonly title: string;
  readonly blocks: readonly Block[];
}

export interface Proposal {
  readonly file: string;
  readonly sheets: readonly Sheet[];
}
