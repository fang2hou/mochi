import { Building2 } from "lucide-react";
import { type FieldSize, fieldIconSize } from "../../../registry/ui/field-box";
import { Icon } from "../../../registry/ui/icon";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../registry/ui/select";
import { describePart, yesOrNo } from "../description";

const teams = { sales: "Sales", support: "Support", finance: "Finance" };

const inPlace = `
  [data-cell] .ui-option-positioner {
    position: static !important; transform: none !important; opacity: 1 !important;
    --anchor-width: 240px !important;
    --available-width: 900px !important; --available-height: 900px !important;
  }`;

export default describePart(
  {
    component: "SelectTrigger",
    code: "<SelectTrigger size={size}><SelectValue placeholder={placeholder} /></SelectTrigger>",
    root: ".ui-field-trigger",
    variants: {
      size: [
        "regular",
        "large",
        "small",
        "compact",
      ] satisfies readonly FieldSize[],
      filled: yesOrNo,
      state: ["rest", "hover", "open", "focus", "invalid", "disabled"],
    },
    rows: ["size", "filled"],
    width: 240,
    marks: ({ state }): Record<string, string> =>
      state === "open"
        ? { "data-popup-open": "" }
        : state === "invalid"
          ? { "data-invalid": "" }
          : {},
    render: ({ size, filled, state }) => (
      <Select
        items={teams}
        value={filled === "true" ? "sales" : null}
        disabled={state === "disabled"}
      >
        <SelectTrigger
          size={size as FieldSize}
          leading={
            <Icon icon={Building2} size={fieldIconSize[size as FieldSize]} />
          }
        >
          <SelectValue placeholder="Choose a team" />
        </SelectTrigger>
      </Select>
    ),
    layers: {
      "[data-placeholder] > .ui-field-trigger__value": { text: "placeholder" },
      ":not([data-placeholder]) > .ui-field-trigger__value": { text: "value" },
      ".ui-field-trigger > .ui-icon": { name: "icon", shown: "leading" },
    },
  },
  {
    component: "SelectItem",
    code: '<SelectItem value="…">{children}</SelectItem>',
    root: ".ui-option",
    variants: {
      selected: yesOrNo,
      state: ["rest", "hover", "disabled"],
    },
    sheet: inPlace,
    target: ".ui-option:first-child",
    marks: ({ state }): Record<string, string> =>
      state === "hover" ? { "data-highlighted": "" } : {},
    recognise: (element) => ({
      selected: String(element.matches("[data-selected]")),
    }),
    render: ({ selected, state }, cell) => (
      <Select items={teams} open value={selected === "true" ? "sales" : null}>
        <SelectContent container={cell}>
          <SelectItem
            value="sales"
            icon={Building2}
            description="Quotes and renewals"
            disabled={state === "disabled"}
          >
            Sales
          </SelectItem>
          <SelectItem value="support">Support</SelectItem>
        </SelectContent>
      </Select>
    ),
    layers: {
      ".ui-option": { width: "fixed" },
      ".ui-option__label": { text: "children" },
      ".ui-option__description": { text: "description", shown: "description" },
      ".ui-icon:first-child": { name: "icon", shown: "icon" },
      ".ui-option__check": { name: "check", unseen: true },
    },
  },
  {
    component: "SelectContent",
    code: "<SelectContent>…</SelectContent>",
    root: ".ui-option-popup",
    variants: {},
    sheet: inPlace,
    render: (_, cell) => (
      <Select items={teams} open value="sales">
        <SelectContent container={cell}>
          {Object.entries(teams).map(([value, name]) => (
            <SelectItem key={value} value={value}>
              {name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    ),
    layers: { ".ui-option-list": { name: "options", slot: "children" } },
  },
);
