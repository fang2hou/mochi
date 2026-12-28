import { CodeInput } from "../../../registry/ui/code-input";
import { describePart, yesOrNo } from "../description";

const codes = { empty: "", part: "482", full: "482913" } as const;
type Filled = keyof typeof codes;

export default describePart({
  component: "CodeInput",
  code: "<CodeInput length={6} onValueComplete={check} />",
  root: ".ui-code-input",
  variants: {
    filled: ["empty", "part", "full"],
    split: yesOrNo,
    state: ["rest", "hover", "focus", "invalid", "working", "done", "disabled"],
  },
  omit: ({ filled, split, state }) =>
    (split === "true" && !(filled === "part" && state === "rest")) ||
    (["working", "done", "invalid"].includes(state ?? "") &&
      filled !== "full") ||
    (state === "focus" && filled !== "empty") ||
    ((state === "hover" || state === "disabled") && filled !== "part"),
  rows: ["split", "filled"],
  restsAfter: 1400,
  target: ({ state }) =>
    state === "focus" ? ".ui-code-input__field" : ".ui-code-input",
  // The same pixels as the margin of the check, said as room that a row can hold.
  sheet: `
    [data-cell] .ui-code-input__seal { padding-inline-end: 3.5px !important; }
    [data-cell] .ui-code-input__seal > .ui-drawn-check { margin-inline-start: 0 !important; }
    /* The same green lies over them, and a layer has one corner for all four. */
    [data-cell] .ui-code-input[data-sealed] .ui-code-input__back { visibility: hidden !important; }`,
  about:
    "A short code, one character to a box. It turns green with a check once the code is right.",
  render: ({ filled, split, state }) => (
    <CodeInput
      value={codes[filled as Filled]}
      groups={split === "true" ? [3, 3] : undefined}
      autoFocus={state === "focus"}
      invalid={state === "invalid"}
      disabled={state === "disabled"}
      feedback={
        state === "working" ? "working" : state === "done" ? "done" : undefined
      }
    />
  ),
  layers: {
    ".ui-code-input__field": { skip: true },
    ".ui-code-input__place:nth-child(1) .ui-code-input__letter": {
      text: "first",
    },
    ".ui-code-input__place:nth-child(2) .ui-code-input__letter": {
      text: "second",
    },
    ".ui-code-input__place:nth-child(3) .ui-code-input__letter": {
      text: "third",
    },
    ".ui-code-input__word": { text: "done text" },
  },
});
