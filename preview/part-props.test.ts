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

test("a prop brings its words, and a type that points elsewhere what it stands for", () => {
  const { partsOf } = partsReader(
    new Map([
      [
        "kbd.tsx",
        "interface Props {\n  /**\n   * The keys,\n   * in order.\n   * @default []\n   */\n  readonly keys: string;\n  // Kept small.\n  readonly size: 12 | 14;\n}\nexport const Shortcut = ({ keys }: Props) => keys;",
      ],
      [
        "command.tsx",
        'import { Shortcut } from "./kbd";\nimport { type Props } from "./kbd";\nexport const Keys = Shortcut;\nexport const Ready = createContext(false);\nexport function Other(props: { readonly size?: Props["size"] }) {}',
      ],
    ]),
  );
  expect(partsOf("command.tsx")).toEqual([
    {
      name: "Keys",
      props: [
        {
          name: "keys",
          type: "string",
          required: true,
          note: "The keys, in order.",
        },
        { name: "size", type: "12 | 14", required: true },
      ],
      also: [],
    },
    {
      name: "Other",
      props: [{ name: "size", type: "12 | 14", required: false }],
      also: [],
    },
  ]);
});

test("a name stands for its few values, and one of an object keeps its name beside what is in it", () => {
  const { partsOf } = partsReader(
    new Map([
      [
        "chart-days.ts",
        'const marks = { dot: 1, line: 2 };\nexport type Lines = number | "free";\nexport type Mark = keyof typeof marks;\nexport type Turn = Exclude<"up" | "down", "up">;\nexport type Config = Readonly<Record<string, { readonly label: string }>>;\nexport interface Day { readonly id: string; readonly turn?: Turn }',
      ],
      [
        "chart.tsx",
        'import type { Config, Day, Lines, Mark, Turn } from "./chart-days";\nexport function Chart(props: { readonly lines: Lines; readonly marks: readonly Mark[]; readonly onTurn: (turn: Turn) => void; readonly config: Config; readonly days: readonly Day[] }) {}',
      ],
    ]),
  );
  expect(
    partsOf("chart.tsx")[0]?.props.map(({ type, shapes }) => [type, shapes]),
  ).toEqual([
    ['number | "free"', undefined],
    ['readonly ("dot" | "line")[]', undefined],
    ['(turn: "down") => void', undefined],
    ["Config", { Config: "Record<string, {label: string}>" }],
    ["readonly Day[]", { Day: '{id: string; turn?: "down"}' }],
  ]);
});
