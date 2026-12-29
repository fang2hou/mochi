import { expect, test } from "bun:test";
import { openIn, toggled } from "./open-groups";

test("what is remembered is read back, and anything else is nothing", () => {
  expect(openIn('["fields","voice"]')).toEqual(["fields", "voice"]);
  expect(openIn("[]")).toEqual([]);
  expect(openIn('["fields",3]')).toEqual(["fields"]);
  expect(openIn(undefined)).toBeUndefined();
  expect(openIn('{"fields":true}')).toBeUndefined();
  expect(openIn("[")).toBeUndefined();
});

test("a press opens a group and another folds it", () => {
  expect(toggled(["fields"], "voice")).toEqual(["fields", "voice"]);
  expect(toggled(["fields", "voice"], "fields")).toEqual(["voice"]);
});
