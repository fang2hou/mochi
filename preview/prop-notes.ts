import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { CommonProp } from "../tooling/base-ui";
import type { PartEntry, PropEntry } from "./src/part-entry";

// What a prop of Base UI does, by its name.
const commonNotes: Readonly<Record<CommonProp | "itemValue", string>> = {
  open: "The controlled open state. Pair it with `onOpenChange`.",
  defaultOpen: "Opens the component initially, when uncontrolled.",
  onOpenChange: "Called when the component opens or closes.",
  modal: "Blocks interaction with the page behind it while open.",
  checked: "The controlled checked state. Pair it with `onCheckedChange`.",
  defaultChecked: "Checks the control initially, when uncontrolled.",
  onCheckedChange: "Called when the checked state changes.",
  pressed: "The controlled pressed state. Pair it with `onPressedChange`.",
  defaultPressed: "Presses the button initially, when uncontrolled.",
  onPressedChange: "Called when the pressed state changes.",
  value: "The controlled value.",
  defaultValue: "The initial value, when uncontrolled.",
  onValueChange: "Called with the new value when it changes.",
  itemValue: "Unique value identifying this item.",
  multiple: "Allows multiple items to be selected or expanded at once.",
  min: "The minimum allowed value.",
  max: "The maximum allowed value.",
  step: "The increment or decrement per step.",
  disabled: "Disables user interaction.",
};

// A `value` nobody is told about is that of an item among others.
export function commonNote(
  { name, type }: PropEntry,
  isToldOfChanges: boolean,
): string {
  const isItem =
    name === "value" && !type.startsWith("number") && !isToldOfChanges;
  return commonNotes[isItem ? "itemValue" : (name as CommonProp)];
}

// The words for every English sentence on a prop, in the other languages.
export const propNotesFile = (language: string) =>
  join(import.meta.dirname, `prop-notes/${language}.json`);

export type PropNotes = Readonly<Record<string, string>>;

export const propNotesIn = (language: string): PropNotes =>
  existsSync(propNotesFile(language))
    ? (JSON.parse(readFileSync(propNotesFile(language), "utf8")) as PropNotes)
    : {};

export const inWordsOf = (
  parts: readonly PartEntry[],
  notes: PropNotes,
): readonly PartEntry[] =>
  parts.map((part) => ({
    ...part,
    props: part.props.map(({ note, ...prop }) =>
      note === undefined ? prop : { ...prop, note: notes[note] ?? note },
    ),
  }));
