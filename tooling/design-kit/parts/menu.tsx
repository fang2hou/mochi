import { Archive, Copy, Pencil, Trash2 } from "lucide-react";
import type { ReactNode } from "react";
import { Icon } from "../../../registry/ui/icon";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  type MenuItemTone,
  MenuGroupLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubTrigger,
} from "../../../registry/ui/menu";
import { describePart, type Variant, yesOrNo } from "../description";

const around = (cell: HTMLElement, children: ReactNode) => (
  <Menu open>
    <MenuContent container={cell}>
      {children}
      <MenuItem>Rename</MenuItem>
    </MenuContent>
  </Menu>
);

const states = ["rest", "hover", "pressed", "disabled"] as const;
const marks = ({ state }: Variant): Record<string, string> =>
  state === "hover" || state === "pressed"
    ? {
        "data-highlighted": "",
        ...(state === "pressed" && { "data-held": "" }),
      }
    : {};
const first = ".ui-menu__item:first-of-type";
const unmoved = ".ui-menu__check { scale: none !important; }";
const row = {
  width: "fixed",
  text: "children",
} as const;

export default describePart(
  {
    component: "MenuItem",
    code: '<MenuItem tone="{tone}">{children}</MenuItem>',
    root: ".ui-menu__item:not([role$='radio'], [role$='checkbox'])",
    variants: { tone: ["default", "danger"], state: states },
    target: first,
    marks,
    recognise: (element) => ({
      tone: element.matches(".ui-menu__item--danger") ? "danger" : "default",
    }),
    render: ({ tone, state }, cell) =>
      around(
        cell,
        <MenuItem tone={tone as MenuItemTone} disabled={state === "disabled"}>
          <Icon icon={tone === "danger" ? Trash2 : Copy} />
          {tone === "danger" ? "Delete" : "Duplicate"}
          <MenuShortcut>⌘D</MenuShortcut>
        </MenuItem>,
      ),
    layers: {
      ".ui-menu__item": row,
      ".ui-menu__item > .ui-icon": { name: "icon", shown: "icon" },
      ".ui-menu__shortcut": { text: "shortcut", shown: "shortcut" },
    },
  },
  {
    component: "MenuSubTrigger",
    code: "<MenuSubTrigger>{children}</MenuSubTrigger>",
    root: ".ui-menu__item[aria-haspopup]",
    variants: { state: states },
    target: first,
    marks,
    render: ({ state }, cell) =>
      around(
        cell,
        <MenuSub>
          <MenuSubTrigger disabled={state === "disabled"}>
            <Icon icon={Copy} />
            Export
          </MenuSubTrigger>
        </MenuSub>,
      ),
    layers: {
      ".ui-menu__item": row,
      ".ui-menu__item > .ui-icon": { name: "icon", shown: "icon" },
      ".ui-menu__more": { name: "arrow" },
    },
  },
  {
    component: "MenuRadioItem",
    code: '<MenuRadioItem value="…">{children}</MenuRadioItem>',
    root: ".ui-menu__item[role$='radio']",
    variants: { checked: yesOrNo, state: states },
    target: ".ui-menu__item[role$='radio']",
    marks,
    sheet: unmoved,
    recognise: (element) => ({
      checked: String(element.matches("[data-checked]")),
    }),
    render: ({ checked, state }, cell) =>
      around(
        cell,
        <MenuRadioGroup value={checked === "true" ? "new" : ""}>
          <MenuRadioItem value="new" disabled={state === "disabled"}>
            Newest first
          </MenuRadioItem>
        </MenuRadioGroup>,
      ),
    layers: {
      ".ui-menu__item": row,
      ".ui-menu__check": { name: "check", unseen: true },
    },
  },
  {
    component: "MenuCheckboxItem",
    code: "<MenuCheckboxItem>{children}</MenuCheckboxItem>",
    root: ".ui-menu__item[role$='checkbox']",
    variants: { checked: yesOrNo, state: states },
    target: ".ui-menu__item[role$='checkbox']",
    marks,
    sheet: unmoved,
    recognise: (element) => ({
      checked: String(element.matches("[data-checked]")),
    }),
    render: ({ checked, state }, cell) =>
      around(
        cell,
        <MenuCheckboxItem
          checked={checked === "true"}
          disabled={state === "disabled"}
        >
          Owner
        </MenuCheckboxItem>,
      ),
    layers: {
      ".ui-menu__item": row,
      ".ui-menu__check": { name: "check", unseen: true },
    },
  },
  {
    component: "MenuGroupLabel",
    code: "<MenuGroupLabel>{children}</MenuGroupLabel>",
    root: ".ui-menu__label",
    variants: {},
    render: (_, cell) =>
      around(
        cell,
        <MenuGroup>
          <MenuGroupLabel>Sort by</MenuGroupLabel>
        </MenuGroup>,
      ),
    layers: { ".ui-menu__label": { width: "fixed", text: "children" } },
  },
  {
    component: "MenuContent",
    code: "<MenuContent>…</MenuContent>",
    root: ".ui-menu",
    variants: {},
    render: (_, cell) => (
      <Menu open>
        <MenuContent container={cell}>
          <MenuItem>
            <Icon icon={Pencil} />
            Edit
          </MenuItem>
          <MenuItem>
            <Icon icon={Copy} />
            Duplicate
            <MenuShortcut>⌘D</MenuShortcut>
          </MenuItem>
          <MenuItem>
            <Icon icon={Archive} />
            Archive
          </MenuItem>
          <MenuSeparator />
          <MenuItem tone="danger">
            <Icon icon={Trash2} />
            Delete
          </MenuItem>
        </MenuContent>
      </Menu>
    ),
    layers: { ".ui-menu": { width: "fixed", slot: "children" } },
  },
);
