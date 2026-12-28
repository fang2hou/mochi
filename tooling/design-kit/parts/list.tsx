import { Archive, Building2 } from "lucide-react";
import { IconButton } from "../../../registry/ui/button";
import { Icon } from "../../../registry/ui/icon";
import {
  List,
  ListItem,
  ListCell,
  ListRow,
  ListRowActions,
  ListText,
} from "../../../registry/ui/list";
import { describePart, pressStates, yesOrNo } from "../description";

const sizes = ["regular", "compact"] as const;
type Size = (typeof sizes)[number];

const listOf = (element: Element) => element.closest(".ui-list");

const vendors = [
  ["Northwind Trading", "Due Mar 12", "$1,240.00"],
  ["Alder Office Supply", "Due Mar 14", "$318.50"],
  ["Harbor Logistics", "Due Mar 20", "$2,075.00"],
] as const;

export default describePart(
  {
    component: "ListItem",
    code: '<ListItem><ListRow{selected ? " selected" : ""}><ListText title={title} /></ListRow></ListItem>',
    root: ".ui-list__item:not(:empty)",
    variants: {
      size: sizes,
      divided: yesOrNo,
      selected: yesOrNo,
      actions: yesOrNo,
      unread: yesOrNo,
      state: pressStates,
    },
    omit: ({ size, divided, selected, actions, unread, state }) =>
      (unread === "true" &&
        (size !== "regular" ||
          [divided, selected, actions].includes("true") ||
          (state !== "rest" && state !== "hover"))) ||
      (actions === "true" && state !== "rest" && state !== "hover"),
    rows: ["size", "divided", "selected", "actions", "unread"],
    width: 360,
    // The arrow moves under the pointer, and the kit draws what is at rest.
    sheet: "[data-cell] .ui-list__arrow { translate: none !important; }",
    target: ({ state }) =>
      state === "focus" ? ".ui-list__row" : ".ui-list__item, .ui-list__row",
    recognise: (element) => ({
      size: listOf(element)?.getAttribute("data-size") ?? "regular",
      divided: String(listOf(element)?.hasAttribute("data-divided")),
      selected: String(element.querySelector("[data-selected]") !== null),
      unread: String(element.querySelector("[data-unread='true']") !== null),
      actions: String(element.querySelector(".ui-list__actions") !== null),
    }),
    render: ({ size, divided, selected, actions, unread, state }) => (
      <List
        size={size as Size}
        divided={divided === "true"}
        arrow
        actions={actions === "true" ? 1 : 0}
      >
        <ListItem />
        <ListItem>
          <ListRow
            selected={selected === "true"}
            unread={unread === "true" || undefined}
            disabled={state === "disabled"}
          >
            <Icon icon={Building2} sign={size === "regular"} />
            <ListText title="Northwind Trading" description="Due Mar 12" />
            <ListCell className="ui-tabular">$1,240.00</ListCell>
          </ListRow>
          {actions === "true" && (
            <ListRowActions always>
              <IconButton label="Archive" size="compact" tooltip={false}>
                <Icon icon={Archive} />
              </IconButton>
            </ListRowActions>
          )}
        </ListItem>
      </List>
    ),
    layers: {
      ".ui-list__item": { height: "hug" },
      ".ui-list__title": { text: "title" },
      ".ui-list__description": { text: "description", shown: "description" },
      ".ui-list__cells > .ui-icon": { name: "sign", shown: "icon" },
      ".ui-list__cell": { text: "cell", shown: "cell" },
      ".ui-list__arrow": { name: "arrow", shown: "arrow" },
    },
  },
  {
    component: "List",
    code: '<List size={size}{divided ? " divided" : ""}>…</List>',
    root: ".ui-list",
    variants: { size: sizes, divided: yesOrNo },
    width: 360,
    render: ({ size, divided }) => (
      <List size={size as Size} divided={divided === "true"}>
        {vendors.map(([name, due, amount], index) => (
          <ListItem key={name}>
            <ListRow selected={index === 1}>
              <ListText
                title={name}
                description={size === "regular" ? due : undefined}
              />
              <ListCell className="ui-tabular">{amount}</ListCell>
            </ListRow>
          </ListItem>
        ))}
      </List>
    ),
    layers: { ".ui-list": { slot: "children" } },
  },
);
