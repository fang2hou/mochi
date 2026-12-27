import { expect, test } from "bun:test";
import {
  chooseRows,
  type DataTableColumn,
  nextSort,
  searchRows,
  sortRows,
} from "./data-rows";

interface Bill {
  readonly name: string;
  readonly amount: number | null;
}

const bills: readonly Bill[] = [
  { name: "Room 10", amount: 40 },
  { name: "Room 2", amount: null },
  { name: "Élan", amount: 900 },
];
const name: DataTableColumn<Bill> = { id: "name", header: "Name" };
const amount: DataTableColumn<Bill> = {
  id: "amount",
  header: "Amount",
  numeric: true,
};
const columns = [name, amount];
const names = (rows: readonly Bill[]) => rows.map((row) => row.name);
const sorted = (id: string, desc: boolean) =>
  names(sortRows(bills, columns, { id, desc }, "en"));

test("texts are sorted as a reader does, and what is empty stays last", () => {
  expect(sorted("name", false)).toEqual(["Élan", "Room 2", "Room 10"]);
  expect(sorted("amount", false)).toEqual(["Room 10", "Élan", "Room 2"]);
  expect(sorted("amount", true)).toEqual(["Élan", "Room 10", "Room 2"]);
});

test("a third press gives back the first order", () => {
  const first = nextSort(amount, undefined);
  expect(first).toEqual({ id: "amount", desc: true });
  expect(nextSort(amount, first)).toEqual({ id: "amount", desc: false });
  expect(nextSort(amount, nextSort(amount, first))).toBeUndefined();
  expect(nextSort(name, first)).toEqual({ id: "name", desc: false });
});

test("every column is searched", () => {
  expect(names(searchRows(bills, columns, "elan"))).toEqual(["Élan"]);
  expect(names(searchRows(bills, columns, "room 40"))).toEqual(["Room 10"]);
});

test("with Shift the rows between are chosen as well", () => {
  const ids = ["a", "b", "c", "d"];
  expect([...chooseRows(new Set(), ids, "c", true, "a")]).toEqual([
    "a",
    "b",
    "c",
  ]);
  expect([...chooseRows(new Set(ids), ids, "b", false, "d")]).toEqual(["a"]);
  expect([...chooseRows(new Set(), ids, "b", true, "gone")]).toEqual(["b"]);
});
