import type { Reaction } from "../film";
import { answers } from "./answers";
import { asking } from "./asking";
import { people } from "./people";
import { work } from "./work";

export const groups: readonly {
  readonly title: string;
  readonly reactions: readonly Reaction[];
}[] = [
  { title: "回应", reactions: answers },
  { title: "工作状态", reactions: work },
  { title: "提问", reactions: asking },
  { title: "同事之间", reactions: people },
];
