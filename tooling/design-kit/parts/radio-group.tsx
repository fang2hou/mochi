import { Radio, RadioGroup, RadioTile } from "../../../registry/ui/radio-group";
import { describePart, pressStates, yesOrNo } from "../description";

// The same pixels in what a layer can hold: no row that wraps, no margin that reaches under the tick.
const inCorner = `
  [data-cell] .ui-radio-tile .ui-radio-tile__lines { display: grid; grid-template-columns: auto 1fr; align-items: start; margin-inline-end: 0; }
  [data-cell] .ui-radio-tile__lines > .ui-radio-tile__name { justify-self: start; max-width: none; }
  [data-cell] .ui-radio-tile__lines > .ui-radio-tile__badge { max-width: none; margin-inline-end: 0; padding-block-start: 1px; }
  [data-cell] .ui-radio-tile__lines > :not(.ui-radio-tile__name, .ui-radio-tile__badge) { grid-column: 1 / -1; }
  [data-cell] .ui-radio-tile > .ui-radio-tile__check { margin-block-start: 0 !important; padding-top: calc((1lh - 16px) / 2); }
`;

export default describePart(
  {
    component: "Radio",
    code: '<Radio value="…" />',
    root: ".ui-radio",
    variants: { checked: yesOrNo, state: [...pressStates, "invalid"] },
    omit: ({ checked, state }) => checked === "true" && state === "invalid",
    marks: ({ state }): Record<string, string> =>
      state === "invalid" ? { "data-invalid": "" } : {},
    recognise: (element) => ({
      checked: String(element.matches("[data-checked]")),
    }),
    render: ({ checked, state }) => (
      <RadioGroup value={checked === "true" ? "a" : ""}>
        <Radio value="a" label="Weekly" disabled={state === "disabled"} />
      </RadioGroup>
    ),
  },
  {
    component: "RadioTile",
    code: "<RadioTile value={value} note={note}>{children}</RadioTile>",
    root: ".ui-radio-tile:not([data-line], [data-other])",
    sheet: "[data-cell] .ui-radio-tile:not([data-lone]) { height: 56px; }",
    variants: {
      kind: ["name", "note", "swatch"],
      checked: yesOrNo,
      state: [...pressStates, "gone"],
    },
    omit: ({ checked, state }) => checked === "true" && state === "gone",
    rows: ["kind", "checked"],
    width: 128,
    recognise: (element) => ({
      kind: element.querySelector(".ui-radio-tile__swatch")
        ? "swatch"
        : element.matches("[data-lone]")
          ? "name"
          : "note",
      checked: String(element.matches("[data-checked]")),
    }),
    render: ({ kind, checked, state }) => (
      <RadioGroup value={checked === "true" ? "a" : ""}>
        <RadioTile
          value="a"
          disabled={state === "disabled"}
          gone={state === "gone"}
          note={kind === "note" ? "2 left" : undefined}
          swatch={kind === "swatch" ? "#a9b9a0" : undefined}
        >
          {kind === "swatch" ? "Sage" : "Medium"}
        </RadioTile>
      </RadioGroup>
    ),
    layers: {
      ".ui-radio-tile": { width: "fixed" },
      ".ui-radio-tile__name": { text: "children" },
      ".ui-radio-tile__note": { text: "note" },
      ".ui-radio-tile__swatch": { name: "swatch" },
      ".ui-radio-tile__check": { name: "check", unseen: true },
    },
  },
  {
    component: "RadioTileOther",
    code: "<RadioTile value={value} other>{children}</RadioTile>",
    root: ".ui-radio-tile[data-other]",
    variants: { checked: yesOrNo, state: [...pressStates] },
    about:
      "The way out of the list, and its last tile: as wide as the group where it is alone in its row, and as a column beside others.",
    width: 340,
    recognise: (element) => ({
      checked: String(element.matches("[data-checked]")),
    }),
    render: ({ checked, state }) => (
      <RadioGroup value={checked === "true" ? "a" : ""}>
        <RadioTile value="a" disabled={state === "disabled"} other>
          New address
        </RadioTile>
      </RadioGroup>
    ),
    layers: {
      ".ui-radio-tile": { width: "fixed" },
      ".ui-radio-tile__name": { text: "children" },
    },
  },
  {
    component: "RadioTileProposal",
    code: "<RadioTile value={value} note={note} differences={differences} reason={reason} recommended>{children}</RadioTile>",
    root: ".ui-radio-tile[data-line]",
    sheet: inCorner,
    variants: {
      checked: yesOrNo,
      state: ["rest", "hover", "pressed", "focus"],
    },
    about:
      "A tile that says how it differs from the chosen one, and why to take it.",
    width: 340,
    recognise: (element) => ({
      checked: String(element.matches("[data-checked]")),
    }),
    render: ({ checked }) => (
      <RadioGroup value={checked === "true" ? "a" : ""}>
        <RadioTile
          value="a"
          note="Arrives 10:52"
          differences={["+48 min"]}
          reason="Leaves room before the meeting"
          recommended
        >
          08:14 train
        </RadioTile>
      </RadioGroup>
    ),
    layers: {
      ".ui-radio-tile": { width: "fixed" },
      ".ui-radio-tile__name": { text: "children" },
      ".ui-radio-tile__note": { text: "note", shown: "show note" },
      ".ui-radio-tile__differences": { shown: "differences" },
      ".ui-radio-tile__apart > span": { text: "difference" },
      ".ui-radio-tile__reason > span > span": { text: "reason" },
      ".ui-radio-tile__reason": { shown: "show reason" },
      ".ui-radio-tile__badge": { shown: "recommended" },
      ".ui-radio-tile__check": { name: "check", unseen: true },
    },
  },
);
