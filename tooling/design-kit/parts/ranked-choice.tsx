import { RankedChoice } from "../../../registry/ui/ranked-choice";
import { describePart, yesOrNo } from "../description";

const criteria = [
  { id: "quiet", label: "Quiet" },
  { id: "price", label: "Price" },
  { id: "speed", label: "Speed" },
];

const printers = [
  {
    value: "desk",
    label: "Desk printer",
    price: "$240",
    scores: { quiet: 0.9, price: 0.5, speed: 0.4 },
    facts: { quiet: "48 dB", price: "$240", speed: "22 pages" },
    reason: "Quiet enough to stand beside your desk.",
    drawback: "Prints one side at a time.",
  },
  {
    value: "wall",
    label: "Wall printer",
    price: "$310",
    // The same strand as above: an instance takes the words of an option, not the lengths of its pieces.
    scores: { quiet: 0.9, price: 0.5, speed: 0.4 },
    facts: { quiet: "49 dB", price: "$310", speed: "24 pages" },
    reason: "Hangs beside the door and saves a table.",
    drawback: "Holds less paper.",
  },
];

// The same pixels as the margins above the signs, said as a layer can hold them.
const inLine = `
  [data-cell] .ui-ranked-choice__check { margin-top: 0 !important; padding-top: calc((1lh - 16px) / 2) !important; }
  [data-cell] .ui-ranked-choice__because > .ui-icon { margin-top: 0 !important; align-self: center !important; }`;

export default describePart(
  {
    component: "RankedChoiceItem",
    code: "<RankedChoice items={items} criteria={criteria} />",
    root: ".ui-ranked-choice__item",
    variants: {
      checked: yesOrNo,
      state: ["rest", "hover", "focus", "disabled"],
    },
    omit: ({ checked, state }) => checked === "true" && state === "hover",
    width: 420,
    sheet: inLine,
    recognise: (element) => ({
      checked: String(element.matches("[data-checked]")),
    }),
    render: ({ checked, state }) => (
      <RankedChoice
        label="Printer"
        items={printers}
        criteria={criteria}
        defaultCounting={["quiet"]}
        value={checked === "true" ? "desk" : "wall"}
        disabled={state === "disabled"}
      />
    ),
    layers: {
      ".ui-ranked-choice__item": { width: "fixed" },
      ".ui-ranked-choice__body": { height: "hug" },
      ".ui-ranked-choice__label": { text: "name" },
      ".ui-ranked-choice__price": { text: "price", shown: "price" },
      ".ui-ranked-choice__name > .ui-badge": { shown: "badge" },
      ".ui-ranked-choice__strand > span": { width: "fixed" },
      ".ui-ranked-choice__facts > span:nth-child(1)": { text: "first fact" },
      ".ui-ranked-choice__facts > span:nth-child(2)": { text: "second fact" },
      ".ui-ranked-choice__facts > span:nth-child(3)": { text: "third fact" },
      ".ui-ranked-choice__more > span:not([class])": { text: "reason" },
      ".ui-ranked-choice__drawback": {
        text: "drawback",
        shown: "show drawback",
      },
      ".ui-ranked-choice__check": { height: "fixed" },
    },
  },
  {
    component: "RankedChoice",
    code: '<RankedChoice label="{label}" items={items} criteria={criteria} because={because} />',
    root: ".ui-ranked-choice",
    variants: {},
    width: 420,
    sheet: inLine,
    about:
      "A few options put in order by what counts to somebody. Press what matters more and watch one overtake another.",
    render: () => (
      <RankedChoice
        label="Printer"
        items={printers}
        criteria={criteria}
        defaultCounting={["quiet"]}
        because="Quiet counts most for you, so the desk printer leads."
      />
    ),
    layers: {
      ".ui-ranked-choice": { width: "fixed" },
      // The names of the criteria, which an instance would not show.
      ".ui-toggle-group": { inPlace: true },
      ".ui-ranked-choice__list": { name: "options", slot: "children" },
      ".ui-ranked-choice__because": { name: "because", shown: "because" },
    },
  },
);
