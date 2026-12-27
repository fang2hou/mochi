import { expect, test } from "bun:test";
import { clampPage, pageSlots } from "./page-slots";

test("few pages are all there", () => {
  expect(pageSlots(2, 5)).toEqual([1, 2, 3, 4, 5]);
  expect(pageSlots(7, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
});

test("a gap stands where pages are left out", () => {
  expect(pageSlots(1, 20)).toEqual([1, 2, 3, 4, 5, "forward", 20]);
  expect(pageSlots(9, 20)).toEqual([1, "back", 8, 9, 10, "forward", 20]);
  expect(pageSlots(20, 20)).toEqual([1, "back", 16, 17, 18, 19, 20]);
});

test("every page has as many slots, and its own number among them", () => {
  for (const siblings of [0, 1, 2])
    for (const count of [8, 9, 12, 40])
      for (let page = 1; page <= count; page += 1) {
        const slots = pageSlots(page, count, siblings);
        expect(slots).toHaveLength(Math.min(count, 2 * siblings + 5));
        expect(slots).toContain(page);
      }
});

test("a page outside of the row comes back into it", () => {
  expect(clampPage(0, 4)).toBe(1);
  expect(clampPage(9, 4)).toBe(4);
  expect(clampPage(3, 0)).toBe(1);
});
