import { expect, test } from "bun:test";
import { formerNamesIn, formerUses } from "./former-names";

const thin = `/** @deprecated \`Bar\` stands in \`foo\`. */
export { Bar, type BarProps } from "./foo";
`;

test("a file is a former name when all it exports is marked", () => {
  expect(formerNamesIn(thin)).toEqual([
    { name: "Bar", instead: "`Bar` stands in `foo`." },
  ]);
  expect(
    formerNamesIn(`${thin}
export function Foo() {}
`),
  ).toEqual([]);
  expect(formerNamesIn("export function Foo() {}")).toEqual([]);
});

test("a use of a former file is named with the way out", () => {
  const former = new Map([["bar", formerNamesIn(thin)]]);
  const uses = new Map([
    ["registry/ui/baz.tsx", 'import { Bar } from "./bar";'],
    ["preview/demos/foo.tsx", 'import { Bar } from "../../registry/ui/foo";'],
  ]);
  expect(formerUses(uses, former)).toEqual([
    "registry/ui/baz.tsx: ./bar is a former name. `Bar` stands in `foo`.",
  ]);
});
