import { expect, test } from "bun:test";
import { differencesOf, groupsOf } from "../registry/ui/number-groups";

test("a long number stands in groups and everything else in one piece", () => {
  expect(groupsOf("913304026971413275")).toEqual([
    "9133",
    "0402",
    "6971",
    "4132",
    "75",
  ]);
  expect(groupsOf("DE89370400440532013000")[0]).toBe("DE89");
  expect(groupsOf("T3180001062418")).toEqual(["T3", "1800", "0106", "2418"]);
  expect(groupsOf("3304 4471 0926 58")).toEqual(["3304", "4471", "0926", "58"]);
  for (const text of ["0573-85550143", "¥12,400", "2150 Mill Street", ""])
    expect(groupsOf(text)).toEqual([text]);
});

test("only a digit or two in a long text are a difference to point at", () => {
  expect([...differencesOf(["9133 04", "9138 04"])]).toEqual([3]);
  expect([...differencesOf(["$42.80", "$42.30"])]).toEqual([4]);
  expect(differencesOf(["30 天", "45 天"]).size).toBe(0);
  expect(differencesOf(["Client meal", "Travel meal"]).size).toBe(0);
  expect(differencesOf(["12000"]).size).toBe(0);
});
