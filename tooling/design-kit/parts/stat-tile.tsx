import { StatChange } from "../../../registry/ui/stat-change";
import { StatGroup, StatTile } from "../../../registry/ui/stat-tile";
import { describePart, yesOrNo } from "../description";

export default describePart(
  {
    component: "StatTile",
    code: '<StatTile label="{label}" value="{value}"{primary ? " primary" : ""} />',
    root: ".ui-stat-tile",
    variants: { primary: yesOrNo, loading: yesOrNo },
    width: 180,
    isOnDesk: () => true,
    // One line each, so this is where the last line stands too, under the name the reader knows.
    sheet:
      "[data-cell] .ui-stat-tile__figure { align-items: baseline !important; align-self: auto !important; }",
    recognise: (element) => ({
      primary: String(element.hasAttribute("data-primary")),
      loading: String(element.querySelector("[aria-busy='true']") !== null),
    }),
    render: ({ primary, loading }) => (
      <StatGroup>
        <StatTile
          label="Open requests"
          note="This week"
          value={loading === "true" ? undefined : "24"}
          unit="items"
          primary={primary === "true"}
          change={
            <StatChange value={-0.12} better="down" note="from last week" />
          }
        />
      </StatGroup>
    ),
    layers: {
      ".ui-stat-tile__label > span": { text: "label" },
      ".ui-stat-tile__note": { text: "note", shown: "note" },
      // As high as it is, so that its words get the box of one baseline.
      ".ui-stat-tile__figure": { height: "fixed" },
      ".ui-stat-tile__value": { text: "value" },
      ".ui-stat-tile__change": { name: "change", shown: "show change" },
      ".ui-stat-change__figure": { width: "hug" },
      ".ui-stat-change__figure > strong": { text: "change" },
      ".ui-stat-change > span:last-child": { text: "change note" },
      ".ui-stat-tile__unit": { text: "unit", shown: "unit" },
      // Its grounds are those of the tile.
      ".ui-skeleton": { inPlace: true, name: "skeleton" },
    },
  },
  {
    component: "StatGroup",
    code: '<StatGroup><StatTile label="…" value="…" /></StatGroup>',
    root: ".ui-stat-group",
    variants: {},
    width: 560,
    isOnDesk: () => true,
    about: "Figures side by side, in tiles of one width.",
    render: () => (
      <StatGroup>
        <StatTile label="Open requests" value="24" unit="items" />
        <StatTile label="Approved" value="18" unit="items" primary />
        <StatTile label="Waiting" value="6" unit="items" />
      </StatGroup>
    ),
    layers: { ".ui-stat-group": { slot: "children" } },
  },
);
