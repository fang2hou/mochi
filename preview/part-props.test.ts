import { expect, test } from "bun:test";
import { partsReader } from "./part-props";

test("a part that another file hands on stands behind its own, under its name there", () => {
  const { partsOf } = partsReader(
    new Map([
      [
        "menu.tsx",
        "export function MenuItem(props: { readonly size?: string }) {}",
      ],
      [
        "context-menu.tsx",
        'export { MenuItem as ContextMenuItem } from "./menu";\nexport function ContextMenu() {}',
      ],
    ]),
  );
  expect(partsOf("context-menu.tsx")).toEqual([
    { name: "ContextMenu", props: [], also: [] },
    {
      name: "ContextMenuItem",
      props: [{ name: "size", type: "string", required: false }],
      also: [],
    },
  ]);
});
