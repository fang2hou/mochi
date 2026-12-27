import type { Question } from "../../registry/ui/questionnaire-state";

// The same shape as `Source` of the part, whose file brings styles the tests know nothing of.
export interface Evidence {
  readonly title: string;
  readonly place: string;
  readonly excerpt?: string;
}

export interface WorkStep {
  readonly plan: string;
  readonly result: string;
  readonly detail?: string;
  readonly ms: number;
  // It comes to an end, but not to a good one; the next step goes on all the same.
  readonly failed?: boolean;
}

export interface SentFile {
  readonly name: string;
  readonly bytes: number;
}

export interface Request {
  readonly request: string;
  readonly facts: readonly (readonly [name: string, value: string])[];
  readonly allow: string;
  readonly refuse: string;
  readonly allowed: string;
  readonly refused: string;
  readonly then: Script;
  readonly instead: Script;
}

// What it has to know before it can go on.
export interface Inquiry {
  readonly questions: readonly Question[];
  readonly then: Script;
}

// What the agent has prepared and the user goes through: a claim, a form. `chat-works.tsx` has the parts.
export interface Work {
  readonly kind:
    | "expenses"
    | "supplier"
    | "trip"
    | "bookings"
    | "meeting"
    | "answers"
    | "shopping"
    | "order"
    | "parcel"
    | "redirect"
    | "material"
    | "recording"
    | "proposal";
  // What the user has said is not to be in it.
  readonly without?: readonly string[];
  // What was decided in an earlier work, as `{hotel}`.
  readonly given?: Figures;
  // It shows what has been done, and nothing in it waits for the user.
  readonly isResult?: boolean;
  // It goes on by itself at first. Its part says so with `waits` in what it keeps, once the user is needed.
  readonly goesOn?: boolean;
}

// What the agent does and says to one question; `answer-text.ts` tells how `text` is written.
export interface Script {
  readonly text: string;
  // What went through its mind before it began.
  readonly thoughts?: string;
  readonly steps?: readonly WorkStep[];
  readonly sources?: readonly Evidence[];
  readonly file?: SentFile;
  readonly approval?: Request;
  readonly inquiry?: Inquiry;
  readonly work?: Work;
  // What the user sends along with the question.
  readonly sends?: readonly SentFile[];
  readonly next?: readonly string[];
}

// What a work came to, such as its sum, stands in the scripts after it as `{sum}`.
export type Figures = Readonly<Record<string, string>>;

// What it leads to is filled as far as it is known, for its own values may still be to come. Where one is
// lacking now, there is nothing to show.
export function withFigures<Part>(
  part: Part,
  figures: Figures,
): Part | undefined {
  let isWhole = true;
  const filled = (value: unknown, isLater: boolean): unknown => {
    if (typeof value === "string")
      return value.replace(/\{(\w+)\}/g, (all, name: string) => {
        const figure = figures[name];
        if (figure === undefined && !isLater) isWhole = false;
        return figure ?? all;
      });
    if (Array.isArray(value)) return value.map((each) => filled(each, isLater));
    return typeof value === "object" && value !== null
      ? Object.fromEntries(
          Object.entries(value).map(([key, each]) => [
            key,
            filled(each, isLater || key === "then" || key === "instead"),
          ]),
        )
      : value;
  };
  const whole = filled(part, false) as Part;
  return isWhole ? whole : undefined;
}

// What the user can say after it.
export function questionsAfter(script: Script): readonly string[] {
  const { next = [], approval, inquiry } = script;
  return [
    ...next,
    ...(inquiry === undefined ? [] : questionsAfter(inquiry.then)),
    ...(approval === undefined
      ? []
      : [approval.then, approval.instead].flatMap(questionsAfter)),
  ];
}
