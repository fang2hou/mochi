export interface PropEntry {
  readonly name: string;
  readonly type: string;
  readonly required: boolean;
  // What is in the objects its type names, by their names.
  readonly shapes?: Readonly<Record<string, string>>;
  // What it does, from the comment beside it.
  readonly note?: string;
  readonly fallback?: string;
  // The part of Base UI that brings it, where it is not ours.
  readonly from?: string;
}

export interface PassedOn {
  readonly name: string;
  // Its section in the docs of Base UI.
  readonly address?: string;
}

export interface PartEntry {
  readonly name: string;
  readonly props: readonly PropEntry[];
  // The element or the part of Base UI whose props it passes on.
  readonly also: readonly PassedOn[];
}

export interface PartProps {
  // The page of Base UI on which the whole part rests.
  readonly basis?: PassedOn;
  readonly parts: readonly PartEntry[];
}
