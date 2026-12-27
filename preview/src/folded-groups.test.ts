import { expect, test } from "bun:test";
import { foldedIn, toggled } from "./folded-groups";

test("what is remembered is read back, and anything else is nothing", () => {
  expect(foldedIn('["forms","voice"]')).toEqual(["forms", "voice"]);
  expect(foldedIn(undefined)).toEqual([]);
  expect(foldedIn("null")).toEqual([]);
  expect(foldedIn('{"forms":true}')).toEqual([]);
  expect(foldedIn('["forms",3]')).toEqual(["forms"]);
  expect(foldedIn("[")).toEqual([]);
});

test("a press folds a group and another opens it", () => {
  expect(toggled(["forms"], "voice")).toEqual(["forms", "voice"]);
  expect(toggled(["forms", "voice"], "forms")).toEqual(["voice"]);
});
