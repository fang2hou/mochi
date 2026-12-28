import { expect, test } from "bun:test";
import { takeEntries } from "./typed-entries";

const address = (entry: string) => (entry.includes("@") ? entry : undefined);
const isSame = (one: string, other: string) => one === other;

test("takes each pasted address once and leaves the rest in the field", () => {
  expect(
    takeEntries(
      "a@x.com, b@x.com\nmaya; a@x.com",
      ["b@x.com"],
      address,
      isSame,
    ),
  ).toEqual({ values: ["b@x.com", "a@x.com"], left: "maya" });
});
