import { expect, test } from "bun:test";
import { baseUiAddress, baseUiPage, commonProps } from "./base-ui";

const docs = "https://base-ui.com/react/components";

test("a part leads to its section, one of a single piece to the whole reference", () => {
  expect(baseUiAddress("Dialog.Popup")).toBe(`${docs}/dialog#popup`);
  expect(baseUiAddress("Radio.Root")).toBe(`${docs}/radio-group#root`);
  expect(baseUiAddress("Button")).toBe(`${docs}/button#api-reference`);
  expect(baseUiAddress("IconButton")).toBeUndefined();
  expect(baseUiPage("AlertDialog")?.name).toBe("Alert Dialog");
});

test("the common props leave out our own, and a state we tell of ourselves", () => {
  const names = (ours: readonly string[]) =>
    commonProps("Select.Root", (prop) => ours.includes(prop)).map(
      ({ name }) => name,
    );
  expect(names([])).toEqual([
    "value",
    "defaultValue",
    "onValueChange",
    "multiple",
    "disabled",
  ]);
  expect(names(["value", "defaultValue", "onValueChange"])).toEqual([
    "open",
    "defaultOpen",
    "modal",
    "onOpenChange",
    "multiple",
    "disabled",
  ]);
});

test("a type worked out from a type parameter is read as what it may be", () => {
  const value = commonProps("Combobox.Root", () => false)[0];
  expect(value?.type).toBe("readonly Value[] | Value | null");
});
