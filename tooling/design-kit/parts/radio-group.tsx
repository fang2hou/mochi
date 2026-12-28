import { Radio, RadioGroup, RadioTile } from "../../../registry/ui/radio-group";
import { describePart, pressStates, yesOrNo } from "../description";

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
    root: ".ui-radio-tile",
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
);
