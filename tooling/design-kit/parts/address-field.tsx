import type { AddressValue } from "../../../registry/ui/address";
import { AddressField } from "../../../registry/ui/address-field";
import { japan } from "../../../registry/ui/address-japan";
import { addressList } from "../../../registry/ui/address-list";
import { describePart, yesOrNo } from "../description";

const source = addressList(japan, () => Promise.resolve([]));

const filledIn: AddressValue = {
  postalCode: "150-0001",
  path: [{ name: "Tokyo" }, { name: "Shibuya" }],
  street: "1-2-3",
  building: "Harbor Building 4F",
};

export default describePart({
  component: "AddressField",
  code: "<AddressField country={japan} source={source} value={value} onValueChange={setValue} />",
  root: ".ui-address",
  variants: {
    postalCode: ["true", "false"],
    filled: yesOrNo,
    state: ["rest", "invalid", "disabled"],
  },
  omit: ({ state, postalCode }) => postalCode === "false" && state !== "rest",
  rows: ["postalCode", "filled"],
  width: 400,
  restsAfter: 500,
  about:
    "A postal address as on an envelope: the code, the places with the number in one line, and the building.",
  recognise: (element) => ({
    postalCode: String(element.querySelector(".ui-postal-code") !== null),
  }),
  render: ({ postalCode, filled, state }) => (
    <AddressField
      country={japan}
      source={source}
      postalCode={postalCode === "true"}
      defaultValue={filled === "true" ? filledIn : undefined}
      disabled={state === "disabled"}
      error={state === "invalid" ? "Enter an address" : undefined}
    />
  ),
  // The words of the field stand at the same place, said by a margin and a line as high as the input.
  sheet: `
    [data-cell] .ui-address-places__names:not([data-resting]) {
      margin-inline: var(--space-2) !important;
      padding-inline: 0 !important;
      line-height: calc(var(--field-height) - var(--holder-inset) * 2) !important;
    }
    [data-cell] .ui-address-places .ui-address-places__number {
      margin-inline: var(--space-2) !important;
      padding-inline: 0 !important;
    }
    [data-cell] .ui-address-places .ui-address-path__piece,
    [data-cell] .ui-address-places .ui-address-places__number {
      line-height: calc(var(--field-height) - var(--holder-inset) * 2) !important;
    }`,
  layers: {
    ".ui-address": { width: "fixed" },
    // Each field says other words than the one an instance would show.
    ".ui-field, .ui-field__message, .ui-field-box, .ui-postal-code__box, .ui-address-places":
      { inPlace: true },
    ".ui-field-box__plate": { width: "fixed", height: "fixed" },
    ".ui-address-places__row": { height: "fixed" },
  },
});
