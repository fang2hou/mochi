import { SortableList } from "../../../registry/ui/sortable-list";
import { describePart, yesOrNo } from "../description";

const ignore = () => undefined;
const same = (name: string) => name;

const list = (items: readonly string[], isFixed: boolean) => (
  <SortableList
    label="Agenda"
    items={items}
    itemKey={same}
    itemName={same}
    isFixed={() => isFixed}
    onItemsChange={ignore}
  >
    {(name) => <span style={{ flex: 1 }}>{name}</span>}
  </SortableList>
);

const points = ["Budget for next quarter", "Hiring update", "Office move"];

export default describePart(
  {
    component: "SortableListItem",
    page: "sortable-list",
    code: "{({ title }) => title}",
    root: ".ui-sortable-list__row",
    variants: { fixed: yesOrNo },
    width: 360,
    recognise: (element) => ({
      fixed: String(element.querySelector(".ui-sortable-list__pin") !== null),
    }),
    render: ({ fixed }) => list(points.slice(0, 2), fixed === "true"),
    layers: {
      ".ui-sortable-list__row": { width: "fixed" },
      ".ui-sortable-list__content > span": { text: "title" },
    },
  },
  {
    component: "SortableList",
    code: "<SortableList label={label} items={items} itemKey={keyOf} itemName={nameOf} onItemsChange={setItems}>{row}</SortableList>",
    root: ".ui-sortable-list__rows",
    variants: {},
    width: 360,
    render: () => list(points, false),
    layers: {
      ".ui-sortable-list__rows": { width: "fixed", slot: "children" },
    },
  },
);
