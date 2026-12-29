import { expect, test } from "bun:test";
import {
  beginningOf,
  changesSince,
  isCopyOf,
  merged,
  packagesToAdd,
  type Place,
  planOf,
} from "../registry/setup/update";

const button = `"use client";

// The button.
import { Icon } from "./icon";
import "./button.css";

export function Button() {
  return <button className="ui-button">Save</button>;
}
`;

const kindsOf = (
  places: Readonly<Record<string, Place>>,
  asked: readonly string[] = [],
  project: readonly string[] = [],
) =>
  Object.fromEntries(
    [
      ...planOf({ places: new Map(Object.entries(places)), asked, project }),
    ].map(([name, step]) => [
      name,
      step.kind === "keep" ? step.why : step.kind,
    ]),
  );

test("a copy nobody has changed is known without what the CLI or a formatter took from it", () => {
  expect(isCopyOf(button.replace('"use client";\n\n', ""), button)).toBe(true);
  expect(isCopyOf(button.slice(button.indexOf("import")), button)).toBe(true);
  expect(
    isCopyOf(
      button.replaceAll('";', "'").replaceAll('"', "'").replaceAll("  ", "\t"),
      button,
    ),
  ).toBe(true);
  expect(isCopyOf(button.replace("Save", "Sa ve"), button)).toBe(false);
  expect(isCopyOf(`// Ours.\n${button}`, button)).toBe(false);
  expect(isCopyOf('const a = "b  c";', 'const a = "b c";')).toBe(false);
});

test("a changed copy began as the version it differs from least, and a stranger as none", () => {
  const versions = ["a\nb\nc\nd\ne\nf", "a\nb\nc\nd\nx\ny", "a\nq\nr\nd\nx\ny"];
  expect(beginningOf("a\nb\nmine\nd\nx\ny", versions)).toBe(1);
  expect(beginningOf("one\ntwo\nthree\nfour", versions)).toBeUndefined();
});

test("both changes are in a merge, and what meets in one place is marked with both", () => {
  const base = "one\ntwo\nthree\nfour\nfive\n";
  expect(
    merged(base.replace("one", "mine"), base, base.replace("five", "theirs")),
  ).toEqual({ text: "mine\ntwo\nthree\nfour\ntheirs\n", conflicts: 0 });
  const met = merged(
    base.replace("two", "mine"),
    base,
    base.replace("two", "theirs"),
  );
  expect(met.conflicts).toBe(1);
  expect(met.text).toContain("<<<<<<< yours\nmine\n");
  expect(met.text).toContain("\ntheirs\n>>>>>>> mochi");
});

test("a merge gives back the directive that the CLI has left out", () => {
  const mine = button
    .slice(button.indexOf("import"))
    .replace("Save", "Keep this");
  const { text, conflicts } = merged(
    mine,
    button,
    button.replace("./icon", "./icons"),
  );
  expect(conflicts).toBe(0);
  expect(text).toStartWith('"use client";');
  expect(text).toContain("Keep this");
  expect(text).toContain("./icons");
});

test("what is unchanged gives way, what is changed is merged, and what is not ours stays", () => {
  expect(
    kindsOf({
      "a.css": { mine: "a", base: "a", theirs: "b" },
      "b.css": {
        mine: "x\na\nb\nc\nd",
        base: "a\nb\nc\nd",
        theirs: "a\nb\nc\ny",
      },
      "c.css": { mine: "mine", base: "a", theirs: "a" },
      "d.css": { mine: "stranger", theirs: "a" },
      "e.css": { mine: "a", base: "z", theirs: "a" },
      "f.css": { theirs: "not asked for" },
    }),
  ).toEqual({
    "a.css": "replace",
    "b.css": "merge",
    "c.css": "changed",
    "d.css": "foreign",
    "e.css": "current",
  });
});

const uses = (...names: readonly string[]) =>
  names.map((name) => `import "./${name}";`).join("\n");

test("shared files come and go with the parts that need them", () => {
  const places = {
    "card.tsx": { mine: uses("old"), base: uses("old"), theirs: uses("next") },
    "old.ts": { mine: "1", base: "1", theirs: "1" },
    "next.ts": { theirs: uses("deep") },
    "deep.ts": { theirs: "2" },
    "table.tsx": { theirs: uses("deep") },
  };
  expect(kindsOf(places)).toEqual({
    "card.tsx": "replace",
    "old.ts": "remove",
    "next.ts": "add",
    "deep.ts": "add",
  });
  expect(kindsOf(places, ["table.tsx", "old.ts"])).toMatchObject({
    "table.tsx": "add",
    "old.ts": "current",
  });
  expect(kindsOf(places, [], ['import { a } from "@/ui/old";'])["old.ts"]).toBe(
    "current",
  );
  const own = { ...places, "old.ts": { mine: "3", base: "1", theirs: "1" } };
  expect(kindsOf(own)["old.ts"]).toBe("changed");
});

test("a part that mochi has no more goes only where nobody uses or has changed it", () => {
  const gone = { "a.tsx": { mine: "1", base: "1" } };
  expect(kindsOf(gone)).toEqual({ "a.tsx": "remove" });
  expect(kindsOf(gone, [], ['import "./ui/a";'])).toEqual({ "a.tsx": "gone" });
  expect(kindsOf({ "a.tsx": { mine: "2", base: "1" } })).toEqual({
    "a.tsx": "gone",
  });
});

test("only changes that are new and concern a part that is there are told", async () => {
  const page =
    "- 2026-12-28 `card`: New.\n- 2026-12-27 `card`, `list`: Known.\n- 2026-12-28 `menu`: Not here.\n- 2026-12-20 `card`: Old.\n";
  const parts = new Set(["card"]);
  const told = (earlier: { date: string; page?: string }) =>
    changesSince(page, earlier, parts).map(({ text }) => text);
  expect(told({ date: "2026-12-26" })).toEqual(["New.", "Known."]);
  expect(told({ date: "2026-12-26", page: page.split("\n")[1] ?? "" })).toEqual(
    ["New."],
  );
  expect(
    changesSince(
      "- 2026-12-28 `card`: One. (#4)\n- 2026-12-28 `card`: Two. (#5)",
      { date: "2026-12-28", subjects: "feat: one (#4)\nfix: more (#3)" },
      parts,
    ).map(({ text }) => text),
  ).toEqual(["Two."]);
  const kept = await Bun.file(
    new URL("../skill/references/changes.md", import.meta.url),
  ).text();
  const lines = kept.split("\n").filter((line) => line.startsWith("- "));
  const all = new Set(lines.flatMap((line) => line.match(/[\w-]+/g) ?? []));
  expect(changesSince(kept, { date: "" }, all)).toHaveLength(lines.length);
});

test("packages are added where they are missing or older", () => {
  const versions: Readonly<Record<string, string>> = {
    motion: "14.0.0",
    "@base-ui/react": "^1.10.0",
    uqr: "workspace:*",
  };
  expect(
    packagesToAdd(
      ["motion@^14.14.0", "@base-ui/react@^1.10.0", "uqr@^0.1.3", "new@^1.0.0"],
      (name) => versions[name],
    ),
  ).toEqual(["motion@^14.14.0", "new@^1.0.0"]);
});
