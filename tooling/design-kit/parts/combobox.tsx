import { Building2 } from "lucide-react";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
} from "../../../registry/ui/combobox";
import { type FieldSize, fieldIconSize } from "../../../registry/ui/field-box";
import { Icon } from "../../../registry/ui/icon";
import { describePart, yesOrNo } from "../description";

const teams = ["Sales", "Support", "Finance"];

const inPlace = `
  [data-alone] .ui-combobox-chips {
    --line-color: transparent !important; box-shadow: none !important; background: none !important;
  }
  /* The room of the words, outside the field, which has none of its own in a layer. */
  [data-cell] .ui-combobox-chips__input.ui-combobox-chips__input {
    padding-inline: 0 !important; margin-inline: var(--space-3) !important;
  }
  [data-cell] .ui-option-positioner {
    position: static !important; transform: none !important; opacity: 1 !important;
    --anchor-width: 240px !important;
    --available-width: 900px !important; --available-height: 900px !important;
  }`;

export default describePart(
  {
    component: "ComboboxInput",
    code: '<ComboboxInput size="{size}" placeholder={placeholder} />',
    root: ".ui-combobox",
    variants: {
      size: [
        "regular",
        "large",
        "small",
        "compact",
      ] satisfies readonly FieldSize[],
      filled: yesOrNo,
      state: ["rest", "hover", "focus", "invalid", "disabled"],
    },
    omit: ({ size, state }) => size !== "regular" && state !== "rest",
    rows: ["size", "filled"],
    width: 240,
    target: ({ state }) =>
      state === "focus" ? ".ui-field-box__control" : ".ui-field-box",
    marks: ({ state }): Record<string, string> =>
      state === "invalid" ? { "aria-invalid": "true" } : {},
    render: ({ size, filled, state }) => (
      <Combobox
        items={teams}
        value={filled === "true" ? "Sales" : null}
        disabled={state === "disabled"}
      >
        <ComboboxInput
          size={size as FieldSize}
          placeholder="Find a team"
          aria-invalid={state === "invalid" || undefined}
          leading={
            <Icon icon={Building2} size={fieldIconSize[size as FieldSize]} />
          }
        />
      </Combobox>
    ),
    layers: {
      ".ui-combobox": { inPlace: true },
      ".ui-field-box__control:placeholder-shown": { text: "placeholder" },
      ".ui-field-box__control:not(:placeholder-shown)": { text: "value" },
      ".ui-field-box__side:first-child": { name: "leading", shown: "leading" },
      ".ui-field-box__side:first-child .ui-icon": { swap: "leading icon" },
      // It keeps its room while there is nothing to clear.
      ".ui-combobox__clear": { name: "clear", unseen: true },
    },
  },
  {
    component: "ComboboxChip",
    code: "<ComboboxChip>{children}</ComboboxChip>",
    root: ".ui-combobox-chip",
    variants: { state: ["rest", "focus"] },
    target: ".ui-combobox-chip",
    sheet: inPlace,
    render: () => (
      <div data-alone="">
        <Combobox items={teams} multiple value={["Sales"]}>
          <ComboboxChips>
            {(values: readonly string[]) =>
              values.map((value) => (
                <ComboboxChip key={value}>{value}</ComboboxChip>
              ))
            }
          </ComboboxChips>
        </Combobox>
      </div>
    ),
    layers: {
      ".ui-combobox-chip__text": { text: "children" },
      ".ui-combobox-chip__remove": { name: "remove" },
    },
  },
  {
    component: "ComboboxChips",
    sheet: inPlace,
    code: "<ComboboxChips placeholder={placeholder}>{(values) => …}</ComboboxChips>",
    root: ".ui-combobox-chips",
    variants: {
      filled: yesOrNo,
      state: ["rest", "invalid", "disabled"],
    },
    width: 320,
    marks: ({ state }): Record<string, string> =>
      state === "invalid" ? { "data-invalid": "" } : {},
    target: ".ui-combobox-chips__input",
    render: ({ filled, state }) => (
      <Combobox
        items={teams}
        multiple
        value={filled === "true" ? ["Sales", "Support"] : []}
        disabled={state === "disabled"}
      >
        <ComboboxChips placeholder="Add teams">
          {(values: readonly string[]) =>
            values.map((value) => (
              <ComboboxChip key={value}>{value}</ComboboxChip>
            ))
          }
        </ComboboxChips>
      </Combobox>
    ),
    layers: {
      ".ui-combobox-chips": { width: "fixed" },
      ".ui-combobox-chips__row": { height: "fixed" },
      ".ui-combobox-chips__input:not([placeholder])": { skip: true },
      ".ui-combobox-chips__input:placeholder-shown": { text: "placeholder" },
    },
  },
  {
    component: "ComboboxItem",
    code: "<ComboboxItem value={value}>{children}</ComboboxItem>",
    root: ".ui-option",
    variants: { selected: yesOrNo, state: ["rest", "hover", "disabled"] },
    sheet: inPlace,
    target: ".ui-option:first-child",
    marks: ({ state }): Record<string, string> =>
      state === "hover" ? { "data-highlighted": "" } : {},
    recognise: (element) => ({
      selected: String(element.matches("[data-selected]")),
    }),
    render: ({ selected, state }, cell) => (
      <Combobox
        items={teams}
        open
        value={selected === "true" ? "Sales" : null}
        autoHighlight={false}
      >
        <ComboboxContent container={cell} initialFocus={false}>
          {(team: string) => (
            <ComboboxItem
              key={team}
              value={team}
              disabled={state === "disabled"}
            >
              {team}
            </ComboboxItem>
          )}
        </ComboboxContent>
      </Combobox>
    ),
    layers: {
      ".ui-option": { width: "fixed" },
      ".ui-option__label": { text: "children" },
      ".ui-option__check": { name: "check", unseen: true },
    },
  },
  {
    component: "ComboboxContent",
    code: "<ComboboxContent search={search}>…</ComboboxContent>",
    root: ".ui-option-popup",
    variants: { search: ["false", "true"], empty: yesOrNo },
    omit: ({ search, empty }) => search === "false" && empty === "true",
    sheet: inPlace,
    about:
      "The options that open under the field, with a search field in the panel where the trigger is a button.",
    recognise: (element) => ({
      search: String(element.querySelector(".ui-combobox-search") !== null),
      empty: String(element.querySelector(".ui-option") === null),
    }),
    render: ({ search, empty }, cell) => (
      <Combobox items={empty === "true" ? [] : teams} open value="Sales">
        <ComboboxContent
          container={cell}
          initialFocus={false}
          search={search === "true" ? "Find a team" : undefined}
        >
          {(team: string) => (
            <ComboboxItem key={team} value={team}>
              {team}
            </ComboboxItem>
          )}
        </ComboboxContent>
      </Combobox>
    ),
    layers: {
      ".ui-option-popup": { width: "fixed" },
      ".ui-field-box": { inPlace: true },
      ".ui-combobox-empty": { text: "empty text" },
      ".ui-option-list": { name: "options", slot: "children" },
    },
  },
);
