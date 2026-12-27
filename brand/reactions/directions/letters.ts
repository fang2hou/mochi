import {
  dough,
  type Flavour,
  flavours,
  glinting,
  painted,
  type Place,
  shape,
  type Sign,
  sign,
  string,
  through,
} from "../parts";
import type { Direction } from "./direction";

const { blue, gold, matcha, sesame, strawberry } = flavours;

type Letter = readonly [name: Sign, place: Place];

const box = shape(
  through(
    [64, 1],
    [104, 3],
    [123, 16],
    [127, 64],
    [123, 112],
    [104, 125],
    [64, 127],
    [24, 125],
    [5, 112],
    [1, 64],
    [5, 16],
    [24, 3],
  ),
);

// Puffy signs, squeezed into a box in the deep tone of their own flavour until they touch its walls.
function word(flavour: Flavour, ...letters: readonly Letter[]): string {
  const form = letters.map(([name, place]) => sign(name, place)).join("");
  return painted(flavour.ink, box) + dough(form, flavour, 3) + glinting(form);
}

const eyes = (flavour: Flavour, x: number, y: number, apart: number) =>
  painted(
    flavour.ink,
    [x - apart, x + apart]
      .map((at) => `<ellipse cx="${at}" cy="${y}" rx="2.8" ry="4"/>`)
      .join(""),
  );

const left = { x: 7, y: 9, wide: 55, tall: 110 };
const right = { x: 66, y: 9, wide: 55, tall: 110 };

export const letters: Direction = {
  kansha: word(strawberry, ["感", left], ["謝", right]),
  taiouchuu: word(sesame, ["対", left], ["応", right]),
  mimashita:
    word(blue, ["見", left], ["た", right]) + eyes(blue, 34.5, 17.5, 9),
  ryoukai: word(matcha, ["了", left], ["解", right]) + eyes(matcha, 33, 19, 9),
  sugoi:
    word(gold, ["神", { x: 9, y: 9, wide: 110, tall: 110 }]) +
    string("M80 61Q87.5 67 95 61", 3.5, gold.ink),
};
