var e={texts:{example:`할인 계산을 고치고 커밋하기`,exampleReviewing:`변경을 하나씩 확인하기`,project:`게스트하우스 예약`,wish:`3박 회원 할인이 프런트 영수증보다 2원 많아요. 4,443원이 아니라 4,441원이 나오게 고쳐 주세요.`,plan:[`할인을 반올림하는 곳 찾기`,`숙박 전체 합계에서 한 번만 처리하기`,`영수증 금액으로 테스트하기`,`요금표와 설명 맞추기`],steps:{read:`price.ts를 읽었습니다`,find:`‘discount’를 검색해 파일 4개에서 찾았습니다`,round:`price.ts의 반올림을 고쳤습니다`,check:`테스트의 기댓값을 영수증 금액으로 바꿨습니다`,fail:`테스트를 실행했고 1개가 실패했습니다`,again:`price.ts를 버림으로 바꿨습니다`,cases:`1박부터 3박까지의 테스트를 추가했습니다`,pass:`테스트를 실행했고 모두 통과했습니다`,row:`요금표에 할인 행을 추가했습니다`,columns:`요금표를 다시 두 열로 바꿨습니다`,note:`README 설명을 고쳤습니다`},doing:{read:`price.ts를 읽는 중`,find:`‘discount’를 검색하는 중`,round:`price.ts를 고치는 중`,check:`테스트의 기댓값을 고치는 중`,fail:`테스트를 실행하는 중`,again:`price.ts를 다시 고치는 중`,cases:`테스트를 추가하는 중`,pass:`테스트를 실행하는 중`,row:`요금표를 고치는 중`,columns:`요금표의 열을 고치는 중`,note:`README를 고치는 중`},byHand:{fail:`직접 계산해 보니 아직 1원이 많습니다`,pass:`직접 계산해 보니 영수증 금액과 같습니다`},running:`작업하는 중`,ran:e=>`${e}단계를 마쳤습니다`,step:e=>`${e}단계`,changes:{round:{label:`한 번만 반올림`,reason:`1박마다 따로 반올림해서 3박이면 2원이 많아졌습니다. 이제 합계에서 한 번만, 영수증처럼 버림합니다.`,first:`합계를 한 번만 반올림합니다.`,outcome:`3박이 4,442원이 되어 테스트에 실패했습니다`,outcomeByHand:`3박이 4,442원이 되어 아직 1원이 많습니다`,redone:`함수를 따로 두지 않고 합계를 계산하는 곳에서 바로 버림합니다.`},check:{label:`테스트의 기댓값`,reason:`이 테스트는 잘못 계산된 결과를 맞는 금액으로 보고 있었습니다.`},cases:{label:`1박부터 3박까지의 테스트`,reason:`몇 박이든 영수증과 1원까지 맞는지 확인합니다.`,redone:`오래 묵어도 어긋나지 않는지 7박도 함께 확인합니다.`},row:{label:`할인 행`,reason:`1박마다 붙던 할인이 없어져서 합계 위에 한 줄로 보여 줍니다.`,redone:`행 이름에 할인율도 넣었습니다.`},columns:{label:`요금표의 열 너비`,reason:`할인 열이 없어져서 남은 두 열에 맞췄습니다.`},note:{label:`README 설명`,reason:`1박마다 반올림한다는 설명이 그대로 남아 있었습니다.`}},leave:`price.test.ts의 테스트를 실행해도 될까요?`,answer:`모두 6곳을 바꿨습니다. 3박 할인은 이제 4,441원으로 영수증과 같습니다.`,answerByHand:`모두 6곳을 바꿨습니다. 계산으로는 3박 할인이 4,441원이지만, 테스트는 실행하지 않았습니다.`,chat:`에이전트`,askAgent:`에이전트에게 부탁`,placeholder:`무엇을 고칠까요?`,onlyHere:`변경을 하나 골라 다른 안을 요청하면 그곳만 다시 고칩니다.`,asked:(e,t)=>`${e}: ${t}`,redone:`고쳤습니다. 코드에서 확인해 주세요.`,files:`파일`,changed:`변경됨`,all:`전체`,nothing:`아직 변경이 없습니다`,beside:`나란히 보기`,wrap:`긴 줄 줄바꿈`,takeFile:`이 파일 반영`,follow:`작업 중인 곳으로`,needsLeave:`테스트를 실행하려면 허락이 필요합니다`,open:e=>`제안 ${e}개`,leaveAll:`모두 그대로 두기`,toSummary:`요약 보기`,terminal:`테스트`,closeTerminal:`테스트 결과 닫기`,runs:(e,t)=>`${e}차 ${t?`실패`:`통과`}`,done:(e,t)=>t===0?`변경 ${e}개를 반영했습니다.`:`${e}개를 반영하고 ${t}개는 그대로 두었습니다.`,unchanged:`코드는 그대로입니다.`,filesName:`파일`,linesName:`줄`,testsName:`테스트`,untested:`실행 안 함`,testsBefore:e=>`확인 전에 ${e}개 모두 통과`,retest:{doing:`반영한 내용으로 테스트를 다시 실행하는 중`,done:e=>e===0?`반영한 내용으로 테스트를 다시 실행했고 모두 통과했습니다`:`반영한 내용으로 테스트를 다시 실행했고 ${e}개가 실패했습니다`},message:`커밋 메시지`,commitText:`회원 할인을 한 번만 반올림

1박마다 반올림하지 않고 숙박 합계에서 한 번만 버림한다.`,commit:`커밋`,mend:`고쳐 달라고 하기`,commitAnyway:`그대로 커밋`,wouldPass:e=>` 제안한 대로 ${e.map(e=>`‘${e}’`).join(`, `)} 항목을 바꾸면 테스트를 통과합니다.`,mending:{doing:e=>`${e.map(e=>`‘${e}’`).join(`, `)} 항목을 고치는 중`,done:e=>`${e.map(e=>`‘${e}’`).join(`, `)} 항목을 고쳤습니다`},committed:`커밋했습니다`,close:`닫기`},code:{coding:`import {
  ChevronDown,
  Columns2,
  FileSearch,
  MessagesSquare,
  PanelLeft,
  PanelRight,
  PencilLine,
  SquareTerminal,
  WrapText,
  X,
} from "lucide-react";
import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ActionBar } from "./ui/action-bar";
import { ActivityRow } from "./ui/activity-row";
import { AgentIcon } from "./ui/agent-icons";
import { AgentSteps } from "./ui/agent-steps";
import { Approval } from "./ui/approval";
import { Button, IconButton } from "./ui/button";
import { ChangeBar } from "./ui/change-bar";
import { changeKeys } from "./ui/change-in-text";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
} from "./ui/chat-thread";
import { CodeCommand } from "./ui/code-block";
import {
  CodeChanges,
  type CodeEdit,
  type CodeToken,
  codeWith,
  countLines,
  editOf,
} from "./ui/code-changes";
import { Collapsible, CollapsiblePanel } from "./ui/collapsible";
import { Composer } from "./ui/composer";
import { ContentTransition } from "./ui/content-transition";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "./ui/drawer";
import { FileChanges, LineCounts } from "./ui/file-changes";
import { Icon } from "./ui/icon";
import { Message, MessageContent } from "./ui/message";
import { DescriptionList } from "./ui/metadata";
import { Page } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { Plan } from "./ui/plan";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { ChangeList } from "./ui/proposed-change";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";
import { TerminalOutput } from "./ui/terminal";
import { Textarea } from "./ui/textarea";
import { Toggle } from "./ui/toggle";
import { Tooltip } from "./ui/tooltip";

const files: Readonly<Record<string, string>> = {
  "README.md": \`# Guesthouse booking

Rooms, dates and prices for the booking page.

## Prices

All amounts are whole numbers in the smallest unit of the currency.
Members get 15% off. The discount is rounded for every night.

## Tests

    bun test
\`,
  "package.json": \`{
  "name": "guesthouse-booking",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "test": "bun test"
  },
  "dependencies": {
    "react": "19.3.0",
    "react-dom": "19.3.0"
  }
}
\`,
  "src/booking-page.tsx": \`import { useState } from "react";
import { PriceSummary } from "./price-summary";
import { priceOf, type Stay } from "./price";

const firstStay: Stay = {
  room: "garden",
  from: "2027-03-08",
  to: "2027-03-11",
  isMember: false,
};

export function BookingPage() {
  const [stay, setStay] = useState(firstStay);
  return (
    <main>
      <h1>Your stay</h1>
      <label>
        <input
          type="checkbox"
          checked={stay.isMember}
          onChange={({ target }) =>
            setStay({ ...stay, isMember: target.checked })
          }
        />
        I am a member
      </label>
      <PriceSummary price={priceOf(stay)} />
    </main>
  );
}
\`,
  "src/dates.ts": \`const day = 24 * 60 * 60 * 1000;

export function eachNight(from: string, to: string): readonly string[] {
  const nights: string[] = [];
  for (let at = Date.parse(from); at < Date.parse(to); at += day)
    nights.push(new Date(at).toISOString().slice(0, 10));
  return nights;
}

export function isWeekend(date: string): boolean {
  const weekday = new Date(date).getUTCDay();
  return weekday === 5 || weekday === 6;
}
\`,
  "src/price-summary.css": \`.price-summary {
  margin: 0;
  padding: 1.5rem;
  border-radius: 1rem;
  background: var(--paper);
}

.price-summary__row {
  display: grid;
  grid-template-columns: 1fr 6rem 5rem;
  gap: 1rem;
  padding-block: 0.5rem;
}

.price-summary__row > dd {
  margin: 0;
  text-align: end;
  font-variant-numeric: tabular-nums;
}

.price-summary__total {
  border-top: 1px solid var(--line);
  font-weight: 700;
}
\`,
  "src/price-summary.tsx": \`import { formatDate, formatPrice } from "./format";
import type { Price } from "./price";
import "./price-summary.css";

interface PriceSummaryProps {
  readonly price: Price;
}

export function PriceSummary({ price }: PriceSummaryProps) {
  return (
    <dl className="price-summary">
      {price.nights.map(({ date, amount, discount }) => (
        <div key={date} className="price-summary__row">
          <dt>{formatDate(date)}</dt>
          <dd>{formatPrice(amount)}</dd>
          <dd>{discount > 0 && formatPrice(-discount)}</dd>
        </div>
      ))}
      <div className="price-summary__row price-summary__total">
        <dt>Total</dt>
        <dd>{formatPrice(price.total)}</dd>
      </div>
    </dl>
  );
}
\`,
  "src/price.test.ts": \`import { expect, test } from "bun:test";
import { priceOf, refundOf } from "./price";

const stay = { room: "garden", from: "2027-03-08", to: "2027-03-11" };
const member = { ...stay, isMember: true };

test("adds up the nights", () => {
  expect(priceOf({ ...stay, isMember: false }).total).toBe(29610);
});

test("gives members 15% off", () => {
  expect(priceOf(member).discount).toBe(4443);
});

test("keeps half of it in the last week", () => {
  const price = priceOf({ ...stay, isMember: false });
  expect(refundOf(price, 5)).toBe(14805);
});
\`,
  "src/price.ts": \`import { eachNight, isWeekend } from "./dates";
import { rates } from "./rates";

const memberPercent = 15;

export interface Stay {
  readonly room: string;
  readonly from: string;
  readonly to: string;
  readonly isMember: boolean;
}

export interface Night {
  readonly date: string;
  readonly amount: number;
  readonly discount: number;
}

export interface Price {
  readonly nights: readonly Night[];
  readonly subtotal: number;
  readonly discount: number;
  readonly total: number;
}

const sum = (amounts: readonly number[]) =>
  amounts.reduce((all, amount) => all + amount, 0);

function rateOn(date: string, room: string): number {
  const rate = rates[room];
  if (rate === undefined) throw new Error("No rate for " + room);
  return isWeekend(date) ? rate.weekend : rate.weekday;
}

export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => {
    const amount = rateOn(date, stay.room);
    const discount = stay.isMember
      ? Math.round((amount * memberPercent) / 100)
      : 0;
    return { date, amount, discount };
  });
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = sum(nights.map(({ discount }) => discount));
  return { nights, subtotal, discount, total: subtotal - discount };
}

const freeUntil = 14;
const halfUntil = 3;

export function refundOf({ total }: Price, daysLeft: number): number {
  if (daysLeft >= freeUntil) return total;
  return daysLeft >= halfUntil ? Math.floor(total / 2) : 0;
}
\`,
  "src/rates.ts": \`interface Rate {
  readonly weekday: number;
  readonly weekend: number;
}

export const rates: Readonly<Record<string, Rate>> = {
  garden: { weekday: 9870, weekend: 12400 },
  river: { weekday: 11200, weekend: 14300 },
  attic: { weekday: 7600, weekend: 9100 },
};
\`,
};

const codeOf = (path: string) => files[path] ?? "";

const oldPrice = \`export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => {
    const amount = rateOn(date, stay.room);
    const discount = stay.isMember
      ? Math.round((amount * memberPercent) / 100)
      : 0;
    return { date, amount, discount };
  });
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = sum(nights.map(({ discount }) => discount));
\`;

const priceWith = (
  helper: string,
  discount: string,
) => \`\${helper}export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => ({
    date,
    amount: rateOn(date, stay.room),
  }));
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = \${discount};
\`;

const discountWith = (round: string) => \`const discountOn = (amount: number) =>
  Math.\${round}((amount * memberPercent) / 100);

\`;

const casesWith = (
  last: string,
) => \`test("rounds the discount once, however long the stay", () => {
  const discountUntil = (to: string) => priceOf({ ...member, to }).discount;
  expect(discountUntil("2027-03-09")).toBe(1480);
  expect(discountUntil("2027-03-10")).toBe(2961);
  expect(discountUntil("2027-03-11")).toBe(4441);
\${last}});

\`;

const oldNight = \`          <dd>{discount > 0 && formatPrice(-discount)}</dd>
\`;

const rowWith = (name: string) => \`      {price.discount > 0 && (
        <div className="price-summary__row">
          <dt>\${name}</dt>
          <dd>{formatPrice(-price.discount)}</dd>
        </div>
      )}
      <div className="price-summary__row price-summary__total">
\`;

const edits = (
  path: string,
  ...replaced: readonly (readonly [old: string, next: string])[]
): readonly CodeEdit[] =>
  replaced.flatMap(([old, next]) => editOf(codeOf(path), old, next) ?? []);

const nightField = \`  readonly date: string;
  readonly amount: number;
  readonly discount: number;
\`;

const shorterField = \`  readonly date: string;
  readonly amount: number;
\`;

const roundTo = (round: string) =>
  edits(
    "src/price.ts",
    [
      oldPrice,
      priceWith(
        discountWith(round),
        "stay.isMember ? discountOn(subtotal) : 0",
      ),
    ],
    [nightField, shorterField],
  );

const lastTest = \`test("keeps half of it in the last week", () => {
\`;

const lastRow = \`      <div className="price-summary__row price-summary__total">
\`;

const nightsOf = (names: string) =>
  \`      {price.nights.map(({ \${names} }) => (\\n\`;

const oldNights = \`\${nightsOf("date, amount, discount")}        <div key={date} className="price-summary__row">
          <dt>{formatDate(date)}</dt>
          <dd>{formatPrice(amount)}</dd>
\${oldNight}\`;

const newNights = oldNights
  .replace(oldNight, "")
  .replace("date, amount, discount", "date, amount");

const sevenNights = \`  expect(discountUntil("2027-03-15")).toBe(11122);
\`;

type ChangeId = "round" | "check" | "cases" | "row" | "columns" | "note";

const planned: Readonly<
  Record<
    ChangeId,
    {
      readonly path: string;
      readonly edits: readonly CodeEdit[];
      readonly redone?: readonly CodeEdit[];
    }
  >
> = {
  round: {
    path: "src/price.ts",
    edits: roundTo("floor"),
    redone: edits(
      "src/price.ts",
      [
        oldPrice,
        priceWith(
          "",
          \`stay.isMember
    ? Math.floor((subtotal * memberPercent) / 100)
    : 0\`,
        ),
      ],
      [nightField, shorterField],
    ),
  },
  check: {
    path: "src/price.test.ts",
    edits: edits("src/price.test.ts", [
      "  expect(priceOf(member).discount).toBe(4443);\\n",
      "  expect(priceOf(member).discount).toBe(4441);\\n",
    ]),
  },
  cases: {
    path: "src/price.test.ts",
    edits: edits("src/price.test.ts", [lastTest, casesWith("") + lastTest]),
    redone: edits("src/price.test.ts", [
      lastTest,
      casesWith(sevenNights) + lastTest,
    ]),
  },
  row: {
    path: "src/price-summary.tsx",
    edits: edits(
      "src/price-summary.tsx",
      [lastRow, rowWith("Member discount")],
      [oldNights, newNights],
    ),
    redone: edits(
      "src/price-summary.tsx",
      [lastRow, rowWith("Member discount (15%)")],
      [oldNights, newNights],
    ),
  },
  columns: {
    path: "src/price-summary.css",
    edits: edits("src/price-summary.css", [
      "  grid-template-columns: 1fr 6rem 5rem;\\n",
      "  grid-template-columns: 1fr 6rem;\\n",
    ]),
  },
  note: {
    path: "README.md",
    edits: edits("README.md", [
      "Members get 15% off. The discount is rounded for every night.\\n",
      "Members get 15% off. The discount of a stay is rounded down once.\\n",
    ]),
  },
};

const order: readonly ChangeId[] = [
  "round",
  "check",
  "cases",
  "row",
  "columns",
  "note",
];

const mends: readonly (readonly ChangeId[])[] = [
  ["check"],
  ["round"],
  ["cases"],
  ["check", "round"],
  ["check", "cases"],
  ["round", "cases"],
  ["check", "round", "cases"],
];

type StepId =
  | "read"
  | "find"
  | "round"
  | "check"
  | "fail"
  | "again"
  | "cases"
  | "pass"
  | "row"
  | "columns"
  | "note";

interface RunStep {
  readonly id: StepId;
  readonly state: "waiting" | "running" | "done" | "failed";
}

const stages: readonly (readonly StepId[])[] = [
  ["read", "find"],
  ["round"],
  ["check", "fail", "again", "cases", "pass"],
  ["row", "columns", "note"],
];

const changeOfStep: Partial<Record<StepId, ChangeId>> = {
  round: "round",
  again: "round",
  check: "check",
  cases: "cases",
  row: "row",
  columns: "columns",
  note: "note",
};

const stepOfChange: Readonly<Record<ChangeId, StepId>> = {
  round: "again",
  check: "check",
  cases: "cases",
  row: "row",
  columns: "columns",
  note: "note",
};

const stepIcons = {
  read: FileSearch,
  find: FileSearch,
  fail: SquareTerminal,
  pass: SquareTerminal,
} as const;

type LineRange = readonly [from: number, to: number];

const linesOf = (path: string, text: string): LineRange | undefined => {
  const found = editOf(codeOf(path), text, "");
  return found && [found.line, found.line + found.remove - 1];
};

const command = "bun test price";

interface TestResult {
  readonly name: string;
  // The line it begins on, and the one that was not as expected.
  readonly begins: number;
  readonly failed?: { readonly at: number; readonly received: number };
}

const roundings: Readonly<Record<string, (amount: number) => number>> = {
  round: Math.round,
  floor: Math.floor,
  ceil: Math.ceil,
  trunc: Math.trunc,
};

const nightsUntil = (to: string) => {
  const nights: number[] = [];
  for (
    let at = Date.parse("2027-03-08");
    at < Date.parse(to);
    at += 24 * 60 * 60 * 1000
  )
    nights.push([5, 6].includes(new Date(at).getUTCDay()) ? 12400 : 9870);
  return nights;
};

function runTests(price: string, tests: string): readonly TestResult[] {
  const percent = Number(/memberPercent = (\\d+)/.exec(price)?.[1] ?? 15);
  const rounding = /Math\\.(\\w+)\\(\\(\\w+ \\* memberPercent/.exec(price)?.[1];
  const round = roundings[rounding ?? "floor"] ?? Math.floor;
  const sum = (amounts: readonly number[]) =>
    amounts.reduce((all, amount) => all + amount, 0);
  const share = (amount: number) => round((amount * percent) / 100);
  const discountUntil = (to: string) => {
    const nights = nightsUntil(to);
    return price.includes("return { date, amount, discount }")
      ? sum(nights.map(share))
      : share(sum(nights));
  };
  const resultOf = (line: string) => {
    if (line.includes("refundOf")) return 14805;
    if (line.includes(".total")) return 29610;
    const [, to = "2027-03-11"] = /Until\\("(.+?)"\\)/.exec(line) ?? [];
    return discountUntil(to);
  };
  const results: TestResult[] = [];
  for (const [at, line] of tests.split("\\n").entries()) {
    const name = /^test\\("(.+?)"/.exec(line)?.[1];
    const expected = /\\.toBe\\((\\d+)\\)/.exec(line)?.[1];
    const last = results.at(-1);
    if (name !== undefined) results.push({ name, begins: at });
    else if (expected !== undefined && last && !last.failed) {
      const received = resultOf(line);
      if (received !== Number(expected))
        results.splice(-1, 1, { ...last, failed: { at, received } });
    }
  }
  return results;
}

const failuresIn = (results: readonly TestResult[]) =>
  results.filter(({ failed }) => failed !== undefined).length;

const testMs = ["0.38", "0.61", "0.11", "0.07"];

function outputOf(results: readonly TestResult[], tests: string): string {
  const lines = tests.split("\\n");
  const told = results.flatMap(({ name, begins, failed }, index) => {
    const end = \`\${name} [\${testMs[index] ?? "0.05"}ms]\`;
    if (failed === undefined) return \`✓ \${end}\`;
    const { at, received } = failed;
    const wrong = lines[at] ?? "";
    return [
      ...lines
        .slice(begins, at + 1)
        .map((line, count) => \`\${begins + count + 1} | \${line}\`),
      " ".repeat(\`\${at + 1} | \`.length + wrong.indexOf("toBe")) + "^",
      "error: expect(received).toBe(expected)",
      "",
      \`Expected: \${/toBe\\((\\d+)/.exec(wrong)?.[1]}\`,
      \`Received: \${received}\`,
      "",
      \`✗ \${end}\`,
    ];
  });
  const failures = failuresIn(results);
  return [
    "bun test v1.5.0",
    "",
    "src/price.test.ts:",
    ...told,
    "",
    \` \${results.length - failures} pass\`,
    \` \${failures} fail\`,
    \`Ran \${results.length} tests across 1 file. [14.00ms]\`,
    "",
  ].join("\\n");
}

interface TestRun {
  readonly id: number;
  readonly results: readonly TestResult[];
  readonly output: string;
}

const grammar =
  /(\\/\\/.*|\\/\\*.*?\\*\\/|^#.*)|("(?:[^"\\\\]|\\\\.)*")|\\b(import|from|export|const|let|return|function|interface|type|readonly|if|for|throw|new|true|false)\\b|\\b(\\d+(?:\\.\\d+)?(?:rem|px)?)\\b|(<\\/?[A-Za-z][\\w.]*|^\\.[\\w-]+|^ {2}[a-z-]+(?=:))/g;

const kinds = ["comment", "string", "keyword", "constant", "name"] as const;

const highlight = (code: string): readonly (readonly CodeToken[])[] =>
  code.split("\\n").map((line) => {
    const tokens: CodeToken[] = [];
    let from = 0;
    for (const match of line.matchAll(grammar)) {
      if (match.index > from)
        tokens.push({ text: line.slice(from, match.index) });
      const kind =
        kinds[match.slice(1).findIndex((group) => group !== undefined)];
      tokens.push({ text: match[0], kind });
      from = match.index + match[0].length;
    }
    return [...tokens, { text: line.slice(from) }];
  });

interface Change {
  readonly id: ChangeId;
  readonly path: string;
  readonly edits: readonly CodeEdit[];
  readonly reason: string;
  readonly outcome?: string;
  readonly state: "open" | "taken" | "left";
  readonly working: boolean;
  readonly earlier: readonly {
    readonly edits: readonly CodeEdit[];
    readonly reason: string;
    readonly outcome?: string | undefined;
  }[];
}

type Entry = { readonly id: string } & (
  | { readonly kind: "user" | "agent"; readonly text: string }
  | { readonly kind: "run" | "answer" }
  | {
      readonly kind: "again";
      readonly state: "running" | "done" | "failed";
      readonly run: number;
      readonly failures: number;
      readonly isMended: boolean;
    }
  | {
      readonly kind: "mend";
      readonly state: "running" | "done";
      readonly changes: readonly ChangeId[];
    }
  | {
      readonly kind: "done";
      readonly isRetested: boolean;
      // What the agent would take as it proposed it, for the tests to pass.
      readonly mends: readonly ChangeId[];
    }
);

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

const isOpen = ({ state }: Change) => state === "open";

const isTaken = ({ state }: Change) => state === "taken";

const finalOf = (path: string, changes: readonly Change[]) =>
  codeWith(
    codeOf(path),
    changes.filter((each) => each.path === path),
  );

const wholeOf = (changes: readonly Change[]) =>
  Object.keys(files)
    .map((path) => finalOf(path, changes))
    .join("\\n");

const testedIn = (changes: readonly Change[]) => {
  const tests = finalOf("src/price.test.ts", changes);
  const results = runTests(finalOf("src/price.ts", changes), tests);
  return { results, output: outputOf(results, tests) };
};

const mendedWith = (
  ids: readonly ChangeId[],
  changes: readonly Change[],
): readonly Change[] =>
  changes.map((each) =>
    ids.includes(each.id)
      ? { ...each, state: "taken", edits: planned[each.id].edits }
      : each,
  );

const mendsFor = (changes: readonly Change[]) =>
  mends.find(
    (ids) => failuresIn(testedIn(mendedWith(ids, changes)).results) === 0,
  ) ?? [];

const nameOf = (path: string) => path.split("/").at(-1) ?? path;

function useWidth(ref: { readonly current: HTMLElement | null }) {
  const [width, setWidth] = useState(1200);
  useLayoutEffect(() => {
    const box = ref.current;
    if (box === null) return undefined;
    setWidth(box.clientWidth);
    const watch = new ResizeObserver(() => setWidth(box.clientWidth));
    watch.observe(box);
    return () => watch.disconnect();
  }, [ref]);
  return width;
}

export function Coding({ reviewed = false }: { readonly reviewed?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const width = useWidth(box);
  const isPhone = width < 720;
  const isWide = width >= 1020;

  const [changes, setChanges] = useState<readonly Change[]>(() => {
    const own = {
      round: {
        label: "한 번만 반올림",
        reason:
          "1박마다 따로 반올림해서 3박이면 2원이 많아졌습니다. 이제 합계에서 한 번만, 영수증처럼 버림합니다.",
        first: "합계를 한 번만 반올림합니다.",
        outcome: "3박이 4,442원이 되어 테스트에 실패했습니다",
        outcomeByHand: "3박이 4,442원이 되어 아직 1원이 많습니다",
        redone: "함수를 따로 두지 않고 합계를 계산하는 곳에서 바로 버림합니다.",
      },
      check: {
        label: "테스트의 기댓값",
        reason: "이 테스트는 잘못 계산된 결과를 맞는 금액으로 보고 있었습니다.",
      },
      cases: {
        label: "1박부터 3박까지의 테스트",
        reason: "몇 박이든 영수증과 1원까지 맞는지 확인합니다.",
        redone: "오래 묵어도 어긋나지 않는지 7박도 함께 확인합니다.",
      },
      row: {
        label: "할인 행",
        reason: "1박마다 붙던 할인이 없어져서 합계 위에 한 줄로 보여 줍니다.",
        redone: "행 이름에 할인율도 넣었습니다.",
      },
      columns: {
        label: "요금표의 열 너비",
        reason: "할인 열이 없어져서 남은 두 열에 맞췄습니다.",
      },
      note: {
        label: "README 설명",
        reason: "1박마다 반올림한다는 설명이 그대로 남아 있었습니다.",
      },
    };
    const firstRound = {
      edits: roundTo("round"),
      reason: own.round.first,
      outcome: own.round.outcome,
    };
    return reviewed
      ? order.map((id) => ({
          id,
          path: planned[id].path,
          edits: planned[id].edits,
          reason: own[id].reason,
          state: "open",
          working: false,
          earlier: id === "round" ? [firstRound] : [],
        }))
      : [];
  });
  const [past, setPast] = useState<readonly (readonly Change[])[]>([]);
  const [current, setCurrent] = useState<string | undefined>(
    reviewed ? "round" : undefined,
  );
  const [lit, setLit] = useState<string>();
  const [steps, setSteps] = useState<readonly RunStep[]>(
    reviewed
      ? stages
          .flat()
          .map((id) => ({ id, state: id === "fail" ? "failed" : "done" }))
      : [],
  );
  const [litStep, setLitStep] = useState<StepId>();
  const [stepsAreOpen, setStepsAreOpen] = useState(!reviewed);
  const [entries, setEntries] = useState<readonly Entry[]>(
    reviewed
      ? [
          {
            id: "wish",
            kind: "user",
            text: "3박 회원 할인이 프런트 영수증보다 2원 많아요. 4,443원이 아니라 4,441원이 나오게 고쳐 주세요.",
          },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(
    reviewed
      ? ""
      : "3박 회원 할인이 프런트 영수증보다 2원 많아요. 4,443원이 아니라 4,441원이 나오게 고쳐 주세요.",
  );
  const [phase, setPhase] = useState<"calm" | "running" | "review">(
    reviewed ? "review" : "calm",
  );
  const [asks, setAsks] = useState(false);
  const [isTested, setTested] = useState(true);

  const [path, setPath] = useState("src/price.ts");
  const [attempt, setAttempt] = useState<number>();
  const [shownLines, setShownLines] = useState<LineRange>();
  const [follows, setFollows] = useState(true);
  const [list, setList] = useState<"changed" | "all">(
    reviewed ? "changed" : "all",
  );
  const [isBeside, setBeside] = useState(false);
  const [wraps, setWraps] = useState(false);

  const [side, setSide] = useState<"files" | "chat" | undefined>("chat");
  const [filesAreShown, setFilesAreShown] = useState(true);
  const [chatIsOpen, setChatIsOpen] = useState(false);
  const [listIsOpen, setListIsOpen] = useState(false);
  const [runs, setRuns] = useState<readonly TestRun[]>(() => {
    if (!reviewed) return [];
    const first = changes.slice(0, 2).map((each) => ({
      ...each,
      edits: each.earlier[0]?.edits ?? each.edits,
    }));
    return [first, changes].map((each, index) => ({
      id: index + 1,
      ...testedIn(each),
    }));
  });
  const [shownRun, setShownRun] = useState(runs.length);
  const [printed, setPrinted] = useState(runs.at(-1)?.output ?? "");
  const [terminalIsOpen, setTerminalIsOpen] = useState(false);

  const [commitText, setCommitText] = useState(
    "회원 할인을 한 번만 반올림\\n\\n1박마다 반올림하지 않고 숙박 합계에서 한 번만 버림한다.",
  );
  const [isCommitted, setCommitted] = useState(false);

  const now = useRef({ changes, follows });
  useEffect(() => {
    now.current = { changes, follows };
  }, [changes, follows]);
  const answer = useRef<(isAllowed: boolean) => void>(undefined);
  // The code the last tests ran on, and whether that was before anything was decided.
  const tested = useRef<{ code: string; isBefore: boolean } | undefined>(
    reviewed ? { code: wholeOf(changes), isBefore: true } : undefined,
  );
  const decision = useRef(0);
  const thread = useRef<ChatThreadActions>(null);
  const lastRun = useRef(runs.length);
  const room = useRef({ filesAreShown, side });
  const codeView = useRef<HTMLDivElement>(null);
  const pathInView = useRef(path);
  // A file opened by its name begins at its top; a change or a place in it comes into view by itself.
  useLayoutEffect(() => {
    const isOther = pathInView.current !== path;
    pathInView.current = path;
    if (isOther && current === undefined && shownLines === undefined)
      codeView.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [path, current, shownLines]);

  // What answers a decision in the code, or comes once plan and steps have folded, is read from its beginning.
  const last = entries.at(-1);
  useEffect(() => {
    if (last && ["answer", "again", "mend", "done"].includes(last.kind))
      thread.current?.scrollToEnd();
  }, [last]);

  const showsFiles = isWide ? filesAreShown : side === "files";
  const showsChat = isWide ? side !== undefined : side === "chat";
  const open = changes.filter(isOpen);
  const ready = open
    .filter(({ working }) => !working)
    .toSorted((one, other) => order.indexOf(one.id) - order.indexOf(other.id));
  const isReview = phase === "review";

  const isMending = last?.kind === "mend" && last.state === "running";

  const say = (entry: Entry) => setEntries((all) => [...all, entry]);
  const sayNow = (entry: Entry) =>
    setEntries((all) =>
      all.map((each) => (each.id === entry.id ? entry : each)),
    );
  const put = (id: ChangeId, next: Partial<Change>) =>
    setChanges((all) =>
      all.map((each) => (each.id === id ? { ...each, ...next } : each)),
    );

  // To where the agent is at work, as long as one has not gone one's own way.
  const followTo = (next: string, id?: ChangeId, lines?: LineRange) => {
    if (!now.current.follows) return;
    setPath(next);
    setCurrent(id);
    setShownLines(lines);
  };

  const work = async (
    id: StepId,
    ms: number,
    does?: () => Promise<void> | void,
  ) => {
    const begun = Date.now();
    setSteps((all) => [
      ...all.filter((each) => each.id !== id),
      { id, state: "running" },
    ]);
    await does?.();
    await wait(Math.max(0, ms - (Date.now() - begun)));
    setSteps((all) =>
      all.map((each) =>
        each.id === id
          ? { ...each, state: id === "fail" ? "failed" : "done" }
          : each,
      ),
    );
  };

  // Line by line, as the edits of an agent arrive.
  const write = async (
    id: ChangeId,
    whole: Pick<Change, "edits" | "reason">,
  ) => {
    const { path: at } = planned[id];
    const old = now.current.changes.find((each) => each.id === id);
    const change: Change = {
      id,
      path: at,
      state: "open",
      working: true,
      earlier:
        old === undefined
          ? []
          : [
              ...old.earlier,
              { edits: old.edits, reason: old.reason, outcome: old.outcome },
            ],
      ...whole,
    };
    setList("changed");
    followTo(at, id);
    for (const [place, edit] of whole.edits.entries()) {
      const lines = edit.add.split("\\n").slice(0, -1);
      for (const count of old === undefined ? lines.keys() : [lines.length]) {
        const edits = whole.edits.flatMap((each, index) =>
          index < place
            ? each
            : index === place
              ? { ...each, add: \`\${lines.slice(0, count + 1).join("\\n")}\\n\` }
              : [],
        );
        setChanges((all) => [
          ...all.filter((each) => each.id !== id),
          { ...change, edits },
        ]);
        await wait(90);
      }
    }
    put(id, { edits: whole.edits });
    await wait(500);
    put(id, { working: false });
  };

  const test = async (isWanted = () => true) => {
    const { results, output } = testedIn(now.current.changes);
    const id = ++lastRun.current;
    setRuns((all) => [...all, { id, results, output }]);
    setShownRun(id);
    setPrinted("");
    setTerminalIsOpen(true);
    const lines = output.split("\\n");
    for (const count of lines.keys()) {
      if (!isWanted()) break;
      setPrinted(lines.slice(0, count + 1).join("\\n"));
      await wait(70);
    }
    if (isWanted()) return failuresIn(results);
    setRuns((all) => all.filter((each) => each.id !== id));
    setTerminalIsOpen(false);
    return 0;
  };

  // What an app asks its server for.
  const run = async () => {
    setPhase("running");
    say({ id: "run", kind: "run" });
    await wait(700);
    await work("read", 1400, () =>
      followTo("src/price.ts", undefined, linesOf("src/price.ts", oldPrice)),
    );
    await work("find", 1100, () =>
      followTo(
        "src/price-summary.tsx",
        undefined,
        linesOf("src/price-summary.tsx", oldNight),
      ),
    );
    await work("round", 1600, () =>
      write("round", {
        edits: roundTo("round"),
        reason: "합계를 한 번만 반올림합니다.",
      }),
    );
    await work("check", 900, () =>
      write("check", {
        edits: planned.check.edits,
        reason: "이 테스트는 잘못 계산된 결과를 맞는 금액으로 보고 있었습니다.",
      }),
    );
    setSteps((all) => [...all, { id: "fail", state: "waiting" }]);
    setAsks(true);
    const isAllowed = await new Promise<boolean>((decide) => {
      answer.current = decide;
    });
    setTested(isAllowed);
    await wait(700);
    setAsks(false);
    await work(
      "fail",
      1500,
      isAllowed ? async () => void (await test()) : undefined,
    );
    await work("again", 2300, async () => {
      await wait(900);
      const outcome = isAllowed
        ? "3박이 4,442원이 되어 테스트에 실패했습니다"
        : "3박이 4,442원이 되어 아직 1원이 많습니다";
      now.current = {
        ...now.current,
        changes: now.current.changes.map((each) =>
          each.id === "round" ? { ...each, outcome } : each,
        ),
      };
      return write("round", {
        edits: planned.round.edits,
        reason:
          "1박마다 따로 반올림해서 3박이면 2원이 많아졌습니다. 이제 합계에서 한 번만, 영수증처럼 버림합니다.",
      });
    });
    await work("cases", 1200, () =>
      write("cases", {
        edits: planned.cases.edits,
        reason: "몇 박이든 영수증과 1원까지 맞는지 확인합니다.",
      }),
    );
    await work(
      "pass",
      1300,
      isAllowed ? async () => void (await test()) : undefined,
    );
    await wait(1200);
    setTerminalIsOpen(false);
    for (const id of ["row", "columns", "note"] as const)
      await work(id, 900, () =>
        write(id, {
          edits: planned[id].edits,
          reason: {
            round: {
              label: "한 번만 반올림",
              reason:
                "1박마다 따로 반올림해서 3박이면 2원이 많아졌습니다. 이제 합계에서 한 번만, 영수증처럼 버림합니다.",
              first: "합계를 한 번만 반올림합니다.",
              outcome: "3박이 4,442원이 되어 테스트에 실패했습니다",
              outcomeByHand: "3박이 4,442원이 되어 아직 1원이 많습니다",
              redone:
                "함수를 따로 두지 않고 합계를 계산하는 곳에서 바로 버림합니다.",
            },
            check: {
              label: "테스트의 기댓값",
              reason:
                "이 테스트는 잘못 계산된 결과를 맞는 금액으로 보고 있었습니다.",
            },
            cases: {
              label: "1박부터 3박까지의 테스트",
              reason: "몇 박이든 영수증과 1원까지 맞는지 확인합니다.",
              redone: "오래 묵어도 어긋나지 않는지 7박도 함께 확인합니다.",
            },
            row: {
              label: "할인 행",
              reason:
                "1박마다 붙던 할인이 없어져서 합계 위에 한 줄로 보여 줍니다.",
              redone: "행 이름에 할인율도 넣었습니다.",
            },
            columns: {
              label: "요금표의 열 너비",
              reason: "할인 열이 없어져서 남은 두 열에 맞췄습니다.",
            },
            note: {
              label: "README 설명",
              reason: "1박마다 반올림한다는 설명이 그대로 남아 있었습니다.",
            },
          }[id].reason,
        }),
      );
    await wait(0);
    if (isAllowed)
      tested.current = { code: wholeOf(now.current.changes), isBefore: true };
    setPhase("review");
    setStepsAreOpen(false);
    setShownLines(undefined);
    setPath("src/price.ts");
    setCurrent("round");
    // Plan and steps fold first, or the answer would move while one reads it.
    await wait(400);
    say({ id: "answer", kind: "answer" });
  };

  const goTo = (id: string | undefined, all = changes) => {
    const change = all.find((each) => each.id === id);
    setCurrent(id);
    setAttempt(undefined);
    setShownLines(undefined);
    setLitStep(undefined);
    if (change === undefined) return;
    setPath(change.path);
    // A phone shows one thing at a time.
    if (isPhone && phase === "review") setTerminalIsOpen(false);
  };
  // What was tested is not always what was decided, and a result only counts for the code it was made with.
  const finish = async (decided: readonly Change[], isMended = false) => {
    const round = ++decision.current;
    const isWanted = () => decision.current === round;
    const code = wholeOf(decided);
    const isOther =
      tested.current !== undefined &&
      decided.some(isTaken) &&
      tested.current.code !== code;
    let failures = 0;
    if (isOther) {
      const again = {
        id: crypto.randomUUID(),
        kind: "again",
        state: "running",
        run: 0,
        failures,
        isMended,
      } as const;
      say(again);
      await wait(600);
      if (!isWanted()) return;
      failures = await test(isWanted);
      if (!isWanted()) return;
      tested.current = { code, isBefore: false };
      sayNow({
        ...again,
        state: failures === 0 ? "done" : "failed",
        run: lastRun.current,
        failures,
      });
      await wait(900);
      if (!isWanted()) return;
      if (failures === 0) setTerminalIsOpen(false);
    } else if (!chatIsSeen) {
      // The way to the summary stands where the bar still says that all is decided.
      await wait(2800);
      if (!isWanted()) return;
    }
    say({
      id: crypto.randomUUID(),
      kind: "done",
      isRetested: tested.current?.isBefore === false,
      mends: failures === 0 ? [] : mendsFor(decided),
    });
  };
  const reconsider = () => {
    decision.current++;
    setEntries((all) =>
      all.filter(({ kind }) => !["again", "mend", "done"].includes(kind)),
    );
  };
  // It was asked to, so what it puts right needs no second decision, and can be undone like one.
  const mend = async (ids: readonly ChangeId[]) => {
    const round = ++decision.current;
    const mended = mendedWith(ids, changes);
    const entry = {
      id: crypto.randomUUID(),
      kind: "mend",
      state: "running",
      changes: ids,
    } as const;
    setPast([...past, changes]);
    setEntries((all) => [...all.filter(({ kind }) => kind !== "done"), entry]);
    setChanges(
      mended.map((each) =>
        ids.includes(each.id)
          ? { ...each, state: "open", working: true }
          : each,
      ),
    );
    goTo(ids[0]);
    await wait(1800);
    if (decision.current !== round) return;
    setChanges(mended);
    now.current = { ...now.current, changes: mended };
    sayNow({ ...entry, state: "done" });
    await wait(700);
    if (decision.current === round) await finish(mended, true);
  };
  const settle = (
    ids: readonly string[],
    state: "taken" | "left",
    edited?: readonly CodeEdit[],
  ) => {
    const next = changes.map((each) =>
      ids.includes(each.id)
        ? { ...each, state, edits: edited ?? each.edits }
        : each,
    );
    setPast([...past, changes]);
    setChanges(next);
    now.current = { ...now.current, changes: next };
    reconsider();
    const at = ready.findIndex(({ id }) => id === current);
    const left = [...ready.slice(at + 1), ...ready.slice(0, at + 1)].filter(
      ({ id }) => !ids.includes(id),
    );
    goTo(left[0]?.id);
    if (left.length === 0 && open.every(({ working }) => !working))
      void finish(next);
  };
  const reopen = (id: string) => {
    const before = (isMending ? past.at(-1) : undefined) ?? changes;
    setPast(isMending ? past : [...past, changes]);
    setChanges(
      before.map((each) =>
        each.id === id ? { ...each, state: "open" } : each,
      ),
    );
    reconsider();
    goTo(id);
  };
  const undo = () => {
    const before = past.at(-1);
    if (before === undefined || isCommitted) return;
    const back = before.find(
      ({ id, state }) =>
        state === "open" &&
        changes.some((each) => each.id === id && !isOpen(each)),
    );
    setPast(past.slice(0, -1));
    setChanges(before);
    now.current = { ...now.current, changes: before };
    reconsider();
    goTo(back?.id, before);
    if (!before.some(isOpen)) void finish(before);
  };
  const stepBy = (by: 1 | -1) => {
    const at = ready.findIndex(({ id }) => id === current);
    const from = at === -1 && by === -1 ? 0 : at;
    goTo(ready[(from + by + ready.length) % ready.length]?.id);
  };

  const askAgain = async (id: string, why: string) => {
    const change = changes.find((each) => each.id === id);
    if (change === undefined) return;
    const own = {
      round: {
        label: "한 번만 반올림",
        reason:
          "1박마다 따로 반올림해서 3박이면 2원이 많아졌습니다. 이제 합계에서 한 번만, 영수증처럼 버림합니다.",
        first: "합계를 한 번만 반올림합니다.",
        outcome: "3박이 4,442원이 되어 테스트에 실패했습니다",
        outcomeByHand: "3박이 4,442원이 되어 아직 1원이 많습니다",
        redone: "함수를 따로 두지 않고 합계를 계산하는 곳에서 바로 버림합니다.",
      },
      check: {
        label: "테스트의 기댓값",
        reason: "이 테스트는 잘못 계산된 결과를 맞는 금액으로 보고 있었습니다.",
      },
      cases: {
        label: "1박부터 3박까지의 테스트",
        reason: "몇 박이든 영수증과 1원까지 맞는지 확인합니다.",
        redone: "오래 묵어도 어긋나지 않는지 7박도 함께 확인합니다.",
      },
      row: {
        label: "할인 행",
        reason: "1박마다 붙던 할인이 없어져서 합계 위에 한 줄로 보여 줍니다.",
        redone: "행 이름에 할인율도 넣었습니다.",
      },
      columns: {
        label: "요금표의 열 너비",
        reason: "할인 열이 없어져서 남은 두 열에 맞췄습니다.",
      },
      note: {
        label: "README 설명",
        reason: "1박마다 반올림한다는 설명이 그대로 남아 있었습니다.",
      },
    }[change.id];
    say({
      id: crypto.randomUUID(),
      kind: "user",
      text: \`\${own.label}: \${why}\`,
    });
    setCurrent(undefined);
    put(change.id, { working: true });
    await wait(1800);
    put(change.id, {
      working: false,
      edits: planned[change.id].redone ?? change.edits,
      reason: "redone" in own ? own.redone : change.reason,
      earlier: [
        ...change.earlier,
        { edits: change.edits, reason: change.reason },
      ],
    });
    goTo(id);
    say({
      id: crypto.randomUUID(),
      kind: "agent",
      text: "고쳤습니다. 코드에서 확인해 주세요.",
    });
  };

  const send = (text: string) => {
    setWish("");
    say({ id: crypto.randomUUID(), kind: "user", text });
    if (phase === "calm") {
      setChatIsOpen(false);
      void run();
    } else
      say({
        id: crypto.randomUUID(),
        kind: "agent",
        text: "변경을 하나 골라 다른 안을 요청하면 그곳만 다시 고칩니다.",
      });
  };

  const showTests = (id: number) => {
    const run = runs.find((each) => each.id === id);
    if (run === undefined) return;
    setShownRun(id);
    setPrinted(run.output);
    setTerminalIsOpen(true);
  };
  const goToStep = (id: StepId) => {
    setFollows(false);
    setChatIsOpen(false);
    if (id === "fail" || id === "pass") {
      showTests(id === "fail" ? 1 : 2);
      return;
    }
    const change = changeOfStep[id];
    if (change !== undefined) goTo(change);
    else {
      setCurrent(undefined);
      const [at, text] =
        id === "read"
          ? (["src/price.ts", oldPrice] as const)
          : (["src/price-summary.tsx", oldNight] as const);
      setPath(at);
      setShownLines(linesOf(at, text));
    }
    setLitStep(id);
  };
  const numberOf = (id: StepId, isLast = false) => {
    const at = steps.findIndex((each) => each.id === id);
    return \`\${at === -1 || isLast ? steps.length : at + 1}단계\`;
  };
  const showChat = () => (isPhone ? setChatIsOpen(true) : setSide("chat"));
  const showStep = (id: string, attempt: number) => {
    const isFirst = id === "round" && attempt === 0;
    const step = isFirst ? "round" : stepOfChange[id as ChangeId];
    setStepsAreOpen(true);
    setLitStep(step);
    showChat();
  };

  const textOf = ({ id, state }: RunStep) =>
    state === "waiting"
      ? "테스트를 실행하려면 허락이 필요합니다"
      : state === "running"
        ? {
            read: "price.ts를 읽는 중",
            find: "‘discount’를 검색하는 중",
            round: "price.ts를 고치는 중",
            check: "테스트의 기댓값을 고치는 중",
            fail: "테스트를 실행하는 중",
            again: "price.ts를 다시 고치는 중",
            cases: "테스트를 추가하는 중",
            pass: "테스트를 실행하는 중",
            row: "요금표를 고치는 중",
            columns: "요금표의 열을 고치는 중",
            note: "README를 고치는 중",
          }[id]
        : !isTested && (id === "fail" || id === "pass")
          ? {
              fail: "직접 계산해 보니 아직 1원이 많습니다",
              pass: "직접 계산해 보니 영수증 금액과 같습니다",
            }[id]
          : {
              read: "price.ts를 읽었습니다",
              find: "‘discount’를 검색해 파일 4개에서 찾았습니다",
              round: "price.ts의 반올림을 고쳤습니다",
              check: "테스트의 기댓값을 영수증 금액으로 바꿨습니다",
              fail: "테스트를 실행했고 1개가 실패했습니다",
              again: "price.ts를 버림으로 바꿨습니다",
              cases: "1박부터 3박까지의 테스트를 추가했습니다",
              pass: "테스트를 실행했고 모두 통과했습니다",
              row: "요금표에 할인 행을 추가했습니다",
              columns: "요금표를 다시 두 열로 바꿨습니다",
              note: "README 설명을 고쳤습니다",
            }[id];
  const stateOfStage = (stage: readonly StepId[]) => {
    const own = steps.filter(({ id }) => stage.includes(id));
    if (own.length === 0) return "waiting";
    return own.length === stage.length &&
      own.every(({ state }) => state === "done" || state === "failed")
      ? "done"
      : "running";
  };

  const taken = changes.filter(isTaken);
  const left = changes.filter(({ state }) => state === "left");
  const results = runs.at(-1)?.results ?? [];
  const labelsOf = (ids: readonly ChangeId[]) => {
    const own = {
      round: {
        label: "한 번만 반올림",
        reason:
          "1박마다 따로 반올림해서 3박이면 2원이 많아졌습니다. 이제 합계에서 한 번만, 영수증처럼 버림합니다.",
        first: "합계를 한 번만 반올림합니다.",
        outcome: "3박이 4,442원이 되어 테스트에 실패했습니다",
        outcomeByHand: "3박이 4,442원이 되어 아직 1원이 많습니다",
        redone: "함수를 따로 두지 않고 합계를 계산하는 곳에서 바로 버림합니다.",
      },
      check: {
        label: "테스트의 기댓값",
        reason: "이 테스트는 잘못 계산된 결과를 맞는 금액으로 보고 있었습니다.",
      },
      cases: {
        label: "1박부터 3박까지의 테스트",
        reason: "몇 박이든 영수증과 1원까지 맞는지 확인합니다.",
        redone: "오래 묵어도 어긋나지 않는지 7박도 함께 확인합니다.",
      },
      row: {
        label: "할인 행",
        reason: "1박마다 붙던 할인이 없어져서 합계 위에 한 줄로 보여 줍니다.",
        redone: "행 이름에 할인율도 넣었습니다.",
      },
      columns: {
        label: "요금표의 열 너비",
        reason: "할인 열이 없어져서 남은 두 열에 맞췄습니다.",
      },
      note: {
        label: "README 설명",
        reason: "1박마다 반올림한다는 설명이 그대로 남아 있었습니다.",
      },
    };
    return ids.map((id) => own[id].label);
  };
  const sumOf = (which: readonly Change[]) =>
    [...new Set(which.map(({ path }) => path))].reduce(
      (sum, at) => {
        const { added, removed } = countLines(
          codeOf(at),
          which.filter((each) => each.path === at),
        );
        return { added: sum.added + added, removed: sum.removed + removed };
      },
      { added: 0, removed: 0 },
    );
  const lines = sumOf(taken);

  const changedFiles = [...new Set(order.map((id) => planned[id].path))]
    .filter((at) => changes.some((each) => each.path === at))
    .map((at) => {
      const own = changes.filter((each) => each.path === at);
      return {
        path: at,
        change: "edited" as const,
        ...countLines(codeOf(at), own),
        reviewed: isReview && !own.some(isOpen),
      };
    });
  const allFiles = Object.keys(files)
    .toSorted(
      (one, other) => Number(one.includes("/")) - Number(other.includes("/")),
    )
    .map(
      (at) =>
        changedFiles.find((each) => each.path === at) ?? {
          path: at,
          change: "unchanged" as const,
        },
    );

  const fileList = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
        maxHeight: "100%",
      }}
    >
      <div style={{ padding: "var(--space-5) 14px var(--space-3) 8px" }}>
        <SegmentedControl
          fill
          size="compact"
          label="파일"
          options={[
            { value: "changed", label: "변경됨" },
            { value: "all", label: "전체" },
          ]}
          value={list}
          onValueChange={setList}
        />
      </div>
      <ScrollArea
        style={
          {
            "--scroll-track-inset": "-8px",
            flex: 1,
            minHeight: 0,
            marginInline: 8,
          } as CSSProperties
        }
      >
        {list === "changed" && changedFiles.length === 0 ? (
          <p
            style={{
              margin: 0,
              padding: "var(--space-12) var(--space-5)",
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
              textAlign: "center",
            }}
          >
            아직 변경이 없습니다
          </p>
        ) : (
          <FileChanges
            form="plain"
            title="파일"
            files={list === "changed" ? changedFiles : allFiles}
            current={path}
            onOpenFile={(file) => {
              setFollows(false);
              setListIsOpen(false);
              goTo(undefined);
              setPath(file.path);
            }}
            style={{ paddingBlockEnd: "var(--space-8)" }}
          />
        )}
      </ScrollArea>
    </div>
  );

  const chat = (
    <ChatThread
      actionsRef={thread}
      label="에이전트"
      openAt="end"
      style={{ height: "100%" }}
      streaming={phase === "running"}
      footer={
        <Composer
          value={wish}
          onValueChange={setWish}
          placeholder="무엇을 고칠까요?"
          maxRows={5}
          working={phase === "running" && !asks}
          onSend={send}
        />
      }
    >
      {entries.map((entry) => (
        <ChatThreadItem
          key={entry.id}
          message={entry.id}
          startsTurn={entry.kind === "user"}
        >
          {entry.kind === "run" ? (
            <div style={{ display: "grid" }}>
              <Collapsible open={phase === "running"}>
                <CollapsiblePanel>
                  <Plan
                    steps={stages.map((stage, index) => ({
                      id: \`\${index}\`,
                      text:
                        [
                          "할인을 반올림하는 곳 찾기",
                          "숙박 전체 합계에서 한 번만 처리하기",
                          "영수증 금액으로 테스트하기",
                          "요금표와 설명 맞추기",
                        ][index] ?? "",
                      state: stateOfStage(stage),
                    }))}
                    style={{ marginBlockEnd: "var(--space-6)" }}
                  />
                </CollapsiblePanel>
              </Collapsible>
              <div style={{ display: "grid", gap: "var(--space-6)" }}>
                {steps.length > 0 && (
                  <AgentSteps
                    runningLabel="작업하는 중"
                    doneLabel={\`\${steps.length}단계를 마쳤습니다\`}
                    open={stepsAreOpen}
                    onOpenChange={setStepsAreOpen}
                    steps={steps.map((step) => ({
                      ...step,
                      text: textOf(step),
                      icon:
                        step.id in stepIcons
                          ? stepIcons[step.id as keyof typeof stepIcons]
                          : PencilLine,
                      lit: litStep === step.id,
                      ...(step.state !== "waiting" && {
                        onPlace: () => goToStep(step.id),
                      }),
                    }))}
                  />
                )}
                {asks && (
                  <Approval
                    request="price.test.ts의 테스트를 실행해도 될까요?"
                    hideReply
                    allowAlways
                    onDecide={(decision) => {
                      answer.current?.(decision !== "refused");
                      setChatIsOpen(false);
                    }}
                  >
                    <CodeCommand command={command} />
                  </Approval>
                )}
              </div>
            </div>
          ) : entry.kind === "answer" ? (
            <Message from="agent">
              <MessageContent>
                {isTested
                  ? "모두 6곳을 바꿨습니다. 3박 할인은 이제 4,441원으로 영수증과 같습니다."
                  : "모두 6곳을 바꿨습니다. 계산으로는 3박 할인이 4,441원이지만, 테스트는 실행하지 않았습니다."}
              </MessageContent>
              <ChangeList
                changes={order.flatMap((id) => {
                  const change = changes.find((each) => each.id === id);
                  return change === undefined
                    ? []
                    : {
                        id,
                        label: {
                          round: {
                            label: "한 번만 반올림",
                            reason:
                              "1박마다 따로 반올림해서 3박이면 2원이 많아졌습니다. 이제 합계에서 한 번만, 영수증처럼 버림합니다.",
                            first: "합계를 한 번만 반올림합니다.",
                            outcome:
                              "3박이 4,442원이 되어 테스트에 실패했습니다",
                            outcomeByHand:
                              "3박이 4,442원이 되어 아직 1원이 많습니다",
                            redone:
                              "함수를 따로 두지 않고 합계를 계산하는 곳에서 바로 버림합니다.",
                          },
                          check: {
                            label: "테스트의 기댓값",
                            reason:
                              "이 테스트는 잘못 계산된 결과를 맞는 금액으로 보고 있었습니다.",
                          },
                          cases: {
                            label: "1박부터 3박까지의 테스트",
                            reason:
                              "몇 박이든 영수증과 1원까지 맞는지 확인합니다.",
                            redone:
                              "오래 묵어도 어긋나지 않는지 7박도 함께 확인합니다.",
                          },
                          row: {
                            label: "할인 행",
                            reason:
                              "1박마다 붙던 할인이 없어져서 합계 위에 한 줄로 보여 줍니다.",
                            redone: "행 이름에 할인율도 넣었습니다.",
                          },
                          columns: {
                            label: "요금표의 열 너비",
                            reason:
                              "할인 열이 없어져서 남은 두 열에 맞췄습니다.",
                          },
                          note: {
                            label: "README 설명",
                            reason:
                              "1박마다 반올림한다는 설명이 그대로 남아 있었습니다.",
                          },
                        }[id].label,
                        state: change.state,
                        kind: id === "cases" ? "new" : "both",
                      };
                })}
                current={current}
                lit={lit}
                onPlace={(id) => {
                  setChatIsOpen(false);
                  goTo(id);
                }}
                onPoint={setLit}
                {...(!isCommitted && { onUndo: reopen })}
              />
            </Message>
          ) : entry.kind === "again" ? (
            <ActivityRow
              icon={SquareTerminal}
              state={entry.state}
              text={
                entry.isMended
                  ? entry.state === "running"
                    ? "테스트를 실행하는 중"
                    : "테스트를 실행했고 모두 통과했습니다"
                  : entry.state === "running"
                    ? "반영한 내용으로 테스트를 다시 실행하는 중"
                    : entry.failures === 0
                      ? "반영한 내용으로 테스트를 다시 실행했고 모두 통과했습니다"
                      : \`반영한 내용으로 테스트를 다시 실행했고 \${entry.failures}개가 실패했습니다\`
              }
              {...(entry.state !== "running" && {
                onPlace: () => {
                  setChatIsOpen(false);
                  showTests(entry.run);
                },
              })}
            />
          ) : entry.kind === "mend" ? (
            <ActivityRow
              icon={PencilLine}
              state={entry.state}
              text={
                entry.state === "running"
                  ? \`\${labelsOf(entry.changes)
                      .map((label) => \`‘\${label}’\`)
                      .join(", ")} 항목을 고치는 중\`
                  : \`\${labelsOf(entry.changes)
                      .map((label) => \`‘\${label}’\`)
                      .join(", ")} 항목을 고쳤습니다\`
              }
              onPlace={() => {
                setChatIsOpen(false);
                goTo(entry.changes[0]);
              }}
            />
          ) : entry.kind === "done" ? (
            <Message from="agent">
              <MessageContent>
                {taken.length === 0
                  ? "코드는 그대로입니다."
                  : left.length === 0
                    ? \`변경 \${taken.length}개를 반영했습니다.\`
                    : \`\${taken.length}개를 반영하고 \${left.length}개는 그대로 두었습니다.\`}
                {entry.mends.length > 0 &&
                  \` 제안한 대로 \${labelsOf(entry.mends)
                    .map((label) => \`‘\${label}’\`)
                    .join(", ")} 항목을 바꾸면 테스트를 통과합니다.\`}
              </MessageContent>
              {taken.length > 0 && (
                <Surface
                  outlined
                  style={{
                    display: "grid",
                    gap: "var(--space-7)",
                    padding: "var(--space-8)",
                  }}
                >
                  <DescriptionList
                    items={[
                      [
                        "파일",
                        \`\${new Set(taken.map(({ path }) => path)).size}\`,
                      ],
                      ["줄", \`+\${lines.added} −\${lines.removed}\`],
                      // Tests that ran again say so right above.
                      ...(entry.isRetested
                        ? []
                        : ([
                            [
                              "테스트",
                              isTested
                                ? \`확인 전에 \${results.length}개 모두 통과\`
                                : "실행 안 함",
                            ],
                          ] as const)),
                    ]}
                  />
                  <Textarea
                    aria-label="커밋 메시지"
                    minRows={3}
                    value={commitText}
                    onValueChange={setCommitText}
                    readOnly={isCommitted}
                  />
                  <div
                    className="ui-button-row"
                    // In two rows the solid one stands first.
                    style={{ flexWrap: "wrap-reverse" }}
                  >
                    <Button
                      tone={
                        isCommitted || entry.mends.length > 0
                          ? "quiet"
                          : "primary"
                      }
                      disabled={isCommitted || commitText.trim() === ""}
                      onClick={() => setCommitted(true)}
                    >
                      {isCommitted
                        ? "커밋했습니다"
                        : entry.mends.length > 0
                          ? "그대로 커밋"
                          : "커밋"}
                    </Button>
                    {entry.mends.length > 0 && !isCommitted && (
                      <Button
                        tone="primary"
                        onClick={() => void mend(entry.mends)}
                      >
                        고쳐 달라고 하기
                      </Button>
                    )}
                  </div>
                </Surface>
              )}
            </Message>
          ) : entry.kind === "user" || entry.kind === "agent" ? (
            <Message from={entry.kind}>
              <MessageContent>{entry.text}</MessageContent>
            </Message>
          ) : null}
        </ChatThreadItem>
      ))}
    </ChatThread>
  );

  const chatIsSeen = isPhone ? chatIsOpen : showsChat;
  const running = steps.at(-1);
  const acts = [
    {
      id: "ask",
      isDue: phase === "calm" && !chatIsSeen,
      label: "에이전트에게 부탁",
      icon: AgentIcon,
      does: showChat,
    },
    {
      id: "asks",
      isDue: asks && !chatIsSeen,
      label: "테스트를 실행하려면 허락이 필요합니다",
      icon: AgentIcon,
      does: showChat,
    },
    {
      id: "follow",
      isDue: phase === "running" && !asks && !follows,
      label: "작업 중인 곳으로",
      icon: PencilLine,
      does: () => {
        setFollows(true);
        const at = running && changeOfStep[running.id];
        if (at !== undefined) goTo(at);
      },
    },
    {
      id: "sum",
      isDue: last?.kind === "done" && !chatIsSeen,
      label: "요약 보기",
      icon: AgentIcon,
      does: showChat,
    },
  ];
  const foot = (
    <>
      <ChangeBar
        showsKeys
        title={\`제안 \${ready.length}개\`}
        places={
          isReview
            ? ready.map(({ id }) => ({
                id,
                label: {
                  round: {
                    label: "한 번만 반올림",
                    reason:
                      "1박마다 따로 반올림해서 3박이면 2원이 많아졌습니다. 이제 합계에서 한 번만, 영수증처럼 버림합니다.",
                    first: "합계를 한 번만 반올림합니다.",
                    outcome: "3박이 4,442원이 되어 테스트에 실패했습니다",
                    outcomeByHand: "3박이 4,442원이 되어 아직 1원이 많습니다",
                    redone:
                      "함수를 따로 두지 않고 합계를 계산하는 곳에서 바로 버림합니다.",
                  },
                  check: {
                    label: "테스트의 기댓값",
                    reason:
                      "이 테스트는 잘못 계산된 결과를 맞는 금액으로 보고 있었습니다.",
                  },
                  cases: {
                    label: "1박부터 3박까지의 테스트",
                    reason: "몇 박이든 영수증과 1원까지 맞는지 확인합니다.",
                    redone:
                      "오래 묵어도 어긋나지 않는지 7박도 함께 확인합니다.",
                  },
                  row: {
                    label: "할인 행",
                    reason:
                      "1박마다 붙던 할인이 없어져서 합계 위에 한 줄로 보여 줍니다.",
                    redone: "행 이름에 할인율도 넣었습니다.",
                  },
                  columns: {
                    label: "요금표의 열 너비",
                    reason: "할인 열이 없어져서 남은 두 열에 맞췄습니다.",
                  },
                  note: {
                    label: "README 설명",
                    reason:
                      "1박마다 반올림한다는 설명이 그대로 남아 있었습니다.",
                  },
                }[id].label,
              }))
            : []
        }
        working={isReview && open.length > ready.length}
        current={current}
        onCurrentChange={goTo}
        leaveAllLabel="모두 그대로 두기"
        onLeaveAll={() =>
          settle(
            ready.map(({ id }) => id),
            "left",
          )
        }
        onTakeAll={() =>
          settle(
            ready.map(({ id }) => id),
            "taken",
          )
        }
      />
      {acts.map(({ id, isDue, label, icon, does }) => (
        <ActionBar
          key={id}
          open={isDue}
          style={{ justifySelf: isPhone ? "end" : "center" }}
        >
          <Button
            tone={id === "follow" ? "secondary" : "primary"}
            leading={<Icon icon={icon} />}
            onClick={does}
          >
            {label}
          </Button>
        </ActionBar>
      ))}
    </>
  );

  const ownChanges = changes.filter((each) => each.path === path);
  const toTake = ownChanges.filter((each) => isOpen(each) && !each.working);
  const counts = countLines(codeOf(path), ownChanges);
  const name = nameOf(path);
  const showBeside = (isOn: boolean) => {
    setBeside(isOn);
    // Two versions need the room of a side column, which comes back after them.
    if (isOn) {
      room.current = { filesAreShown, side };
      if (isWide) setFilesAreShown(false);
      else setSide(undefined);
      return;
    }
    if (room.current.filesAreShown) setFilesAreShown(true);
    if (side === undefined) setSide(room.current.side);
  };
  const editor = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-4)",
          minHeight: 32,
          padding:
            "var(--space-4) var(--space-5) var(--space-4) var(--space-8)",
          borderBlockEnd: "1px solid var(--color-border)",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            gap: "var(--space-6)",
            minWidth: 0,
          }}
        >
          {showsFiles && !isPhone ? (
            <Tooltip label={path} align="start">
              <strong style={{ fontSize: "var(--text-note)" }}>{name}</strong>
            </Tooltip>
          ) : (
            <Popover open={listIsOpen} onOpenChange={setListIsOpen}>
              <PopoverTrigger
                render={
                  <Button
                    tone="plain"
                    size="compact"
                    trailing={<Icon icon={ChevronDown} size={14} />}
                    style={{ marginInlineStart: "calc(var(--space-6) * -1)" }}
                  />
                }
              >
                {name}
              </PopoverTrigger>
              <PopoverContent align="start" aria-label="파일">
                <div style={{ display: "grid", width: 272, maxHeight: 420 }}>
                  {fileList}
                </div>
              </PopoverContent>
            </Popover>
          )}
          {ownChanges.length > 0 && <LineCounts {...counts} />}
        </div>
        {isReview && toTake.length > 1 && !isPhone && (
          <Button
            tone="quiet"
            size="compact"
            onClick={() =>
              settle(
                toTake.map(({ id }) => id),
                "taken",
              )
            }
          >
            이 파일 반영
          </Button>
        )}
        {!isPhone && (
          <Toggle
            label="나란히 보기"
            tone="plain"
            size="compact"
            pressed={isBeside}
            onPressedChange={showBeside}
          >
            <Icon icon={Columns2} />
          </Toggle>
        )}
        {isPhone ? (
          <IconButton
            label="에이전트"
            size="compact"
            tone="plain"
            tooltipAlign="end"
            onClick={showChat}
          >
            <Icon icon={MessagesSquare} />
          </IconButton>
        ) : (
          <Toggle
            label="긴 줄 줄바꿈"
            tone="plain"
            size="compact"
            pressed={wraps}
            onPressedChange={setWraps}
          >
            <Icon icon={WrapText} />
          </Toggle>
        )}
      </div>
      <ScrollArea
        viewportRef={codeView}
        foot={foot}
        style={{ flex: 1, minHeight: 0 }}
      >
        <ContentTransition value={path} animateHeight={false}>
          <CodeChanges
            label={path}
            code={codeOf(path)}
            changes={ownChanges.map((change) => ({
              ...change,
              // On a phone the words need the whole width, and the run is a press away.
              step: isPhone
                ? undefined
                : numberOf(
                    stepOfChange[change.id],
                    change.working && !isReview,
                  ),
              earlier: change.earlier.map((attempt, index) => ({
                ...attempt,
                step: isPhone
                  ? undefined
                  : numberOf(index === 0 ? change.id : "again"),
              })),
            }))}
            view={isBeside ? "beside" : "stacked"}
            wrap={isPhone || wraps}
            {...(!path.endsWith(".md") && { highlight })}
            shownLines={shownLines}
            current={current}
            onCurrentChange={(id) =>
              id === undefined ? setCurrent(id) : goTo(id)
            }
            attempt={attempt}
            onAttemptChange={setAttempt}
            lit={lit}
            onPoint={setLit}
            showsKeys
            onStep={showStep}
            {...(isReview && {
              onTake: (id: string, edited?: readonly CodeEdit[]) =>
                settle([id], "taken", edited),
              onLeave: (id: string) => settle([id], "left"),
              onAskAgain: (id: string, why: string) => void askAgain(id, why),
            })}
            style={{ padding: "var(--space-4) var(--space-4) var(--space-16)" }}
          />
        </ContentTransition>
      </ScrollArea>
    </div>
  );

  const shown = runs.find(({ id }) => id === shownRun);
  const terminal = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-4)",
          padding:
            "var(--space-4) var(--space-5) var(--space-4) var(--space-8)",
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          {runs.length > 1 ? (
            <SegmentedControl
              size="compact"
              label="테스트"
              options={runs.slice(-3).map(({ id, results }) => ({
                value: \`\${id}\`,
                label: \`\${id}차 \${failuresIn(results) > 0 ? "실패" : "통과"}\`,
              }))}
              value={\`\${shownRun}\`}
              onValueChange={(id) => showTests(Number(id))}
            />
          ) : (
            <strong style={{ fontSize: "var(--text-note)" }}>테스트</strong>
          )}
        </div>
        <IconButton
          label="테스트 결과 닫기"
          size="compact"
          tone="plain"
          onClick={() => setTerminalIsOpen(false)}
        >
          <Icon icon={X} />
        </IconButton>
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        <TerminalOutput
          form="plain"
          command={command}
          output={printed}
          state={
            shown === undefined || printed.length < shown.output.length
              ? "running"
              : failuresIn(shown.results) > 0
                ? "failed"
                : "done"
          }
        />
      </div>
    </div>
  );

  const desk = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ResizablePanelGroup
        orientation="vertical"
        style={{ flex: 1, minHeight: 0 }}
      >
        <ResizablePanel
          minSize={160}
          style={{ position: "relative", height: "100%" }}
        >
          {editor}
        </ResizablePanel>
        <ResizableHandle disabled={isPhone && !terminalIsOpen} />
        <ResizablePanel
          defaultSize={260}
          minSize={140}
          maxSize={420}
          collapsible
          collapsed={!terminalIsOpen}
          onCollapsedChange={(isFolded) => setTerminalIsOpen(!isFolded)}
          style={{ height: "100%" }}
        >
          {terminal}
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );

  const toggleFiles = () => {
    if (isWide) setFilesAreShown(!filesAreShown);
    else setSide(side === "files" ? undefined : "files");
  };
  const toggleChat = () => setSide(showsChat ? undefined : "chat");
  // An earlier attempt is for reading, so no key decides over the one behind it.
  const decide = (state: "taken" | "left") => {
    if (isReview && current !== undefined && attempt === undefined)
      settle([current], state);
  };

  return (
    <div
      ref={box}
      style={{ height: "100dvh" }}
      onKeyDown={changeKeys({
        onNext: () => stepBy(1),
        onPrevious: () => stepBy(-1),
        onTake: () => decide("taken"),
        onLeave: () => decide("left"),
        onUndo: undo,
      })}
    >
      <Page
        style={{ "--surface-color": "var(--color-surface)" } as CSSProperties}
      >
        {!isPhone && (
          <PageHeader>
            <PageTitle title="게스트하우스 예약" />
            <PageHeaderActions>
              <IconButton label="파일" onClick={toggleFiles}>
                <Icon icon={PanelLeft} />
              </IconButton>
              <IconButton
                label="에이전트"
                tooltipAlign="end"
                onClick={toggleChat}
              >
                <Icon icon={PanelRight} />
              </IconButton>
            </PageHeaderActions>
          </PageHeader>
        )}
        {isPhone ? (
          <>
            <div style={{ flex: 1, minHeight: 0 }}>{desk}</div>
            <Drawer
              side="bottom"
              open={chatIsOpen}
              onOpenChange={setChatIsOpen}
            >
              <DrawerContent style={{ height: "88dvh" }}>
                <DrawerHeader>
                  <DrawerTitle>에이전트</DrawerTitle>
                  <DrawerClose label="닫기" />
                </DrawerHeader>
                <div
                  style={{
                    flex: 1,
                    minHeight: 0,
                    marginInline: "calc(var(--space-8) * -1)",
                  }}
                >
                  {chat}
                </div>
              </DrawerContent>
            </Drawer>
          </>
        ) : (
          <ResizablePanelGroup style={{ flex: 1, minHeight: 0 }}>
            <ResizablePanel
              defaultSize={260}
              minSize={200}
              maxSize={320}
              collapsible
              collapsed={!showsFiles}
              onCollapsedChange={(isFolded) => {
                if (isWide) setFilesAreShown(!isFolded);
                else if (isFolded && side === "files") setSide(undefined);
              }}
              style={{ height: "100%" }}
            >
              {fileList}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel minSize={420} style={{ height: "100%" }}>
              {desk}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel
              defaultSize={332}
              minSize={290}
              maxSize={460}
              collapsible
              collapsed={!showsChat}
              onCollapsedChange={(isFolded) => {
                if (isFolded && side === "chat") setSide(undefined);
              }}
              style={{ height: "100%" }}
            >
              {chat}
            </ResizablePanel>
          </ResizablePanelGroup>
        )}
      </Page>
    </div>
  );
}`,reviewing:`import {
  ChevronDown,
  Columns2,
  FileSearch,
  MessagesSquare,
  PanelLeft,
  PanelRight,
  PencilLine,
  SquareTerminal,
  WrapText,
  X,
} from "lucide-react";
import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ActionBar } from "./ui/action-bar";
import { ActivityRow } from "./ui/activity-row";
import { AgentIcon } from "./ui/agent-icons";
import { AgentSteps } from "./ui/agent-steps";
import { Approval } from "./ui/approval";
import { Button, IconButton } from "./ui/button";
import { ChangeBar } from "./ui/change-bar";
import { changeKeys } from "./ui/change-in-text";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
} from "./ui/chat-thread";
import { CodeCommand } from "./ui/code-block";
import {
  CodeChanges,
  type CodeEdit,
  type CodeToken,
  codeWith,
  countLines,
  editOf,
} from "./ui/code-changes";
import { Collapsible, CollapsiblePanel } from "./ui/collapsible";
import { Composer } from "./ui/composer";
import { ContentTransition } from "./ui/content-transition";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "./ui/drawer";
import { FileChanges, LineCounts } from "./ui/file-changes";
import { Icon } from "./ui/icon";
import { Message, MessageContent } from "./ui/message";
import { DescriptionList } from "./ui/metadata";
import { Page } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { Plan } from "./ui/plan";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { ChangeList } from "./ui/proposed-change";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "./ui/resizable";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Surface } from "./ui/surface";
import { TerminalOutput } from "./ui/terminal";
import { Textarea } from "./ui/textarea";
import { Toggle } from "./ui/toggle";
import { Tooltip } from "./ui/tooltip";

const files: Readonly<Record<string, string>> = {
  "README.md": \`# Guesthouse booking

Rooms, dates and prices for the booking page.

## Prices

All amounts are whole numbers in the smallest unit of the currency.
Members get 15% off. The discount is rounded for every night.

## Tests

    bun test
\`,
  "package.json": \`{
  "name": "guesthouse-booking",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "test": "bun test"
  },
  "dependencies": {
    "react": "19.3.0",
    "react-dom": "19.3.0"
  }
}
\`,
  "src/booking-page.tsx": \`import { useState } from "react";
import { PriceSummary } from "./price-summary";
import { priceOf, type Stay } from "./price";

const firstStay: Stay = {
  room: "garden",
  from: "2027-03-08",
  to: "2027-03-11",
  isMember: false,
};

export function BookingPage() {
  const [stay, setStay] = useState(firstStay);
  return (
    <main>
      <h1>Your stay</h1>
      <label>
        <input
          type="checkbox"
          checked={stay.isMember}
          onChange={({ target }) =>
            setStay({ ...stay, isMember: target.checked })
          }
        />
        I am a member
      </label>
      <PriceSummary price={priceOf(stay)} />
    </main>
  );
}
\`,
  "src/dates.ts": \`const day = 24 * 60 * 60 * 1000;

export function eachNight(from: string, to: string): readonly string[] {
  const nights: string[] = [];
  for (let at = Date.parse(from); at < Date.parse(to); at += day)
    nights.push(new Date(at).toISOString().slice(0, 10));
  return nights;
}

export function isWeekend(date: string): boolean {
  const weekday = new Date(date).getUTCDay();
  return weekday === 5 || weekday === 6;
}
\`,
  "src/price-summary.css": \`.price-summary {
  margin: 0;
  padding: 1.5rem;
  border-radius: 1rem;
  background: var(--paper);
}

.price-summary__row {
  display: grid;
  grid-template-columns: 1fr 6rem 5rem;
  gap: 1rem;
  padding-block: 0.5rem;
}

.price-summary__row > dd {
  margin: 0;
  text-align: end;
  font-variant-numeric: tabular-nums;
}

.price-summary__total {
  border-top: 1px solid var(--line);
  font-weight: 700;
}
\`,
  "src/price-summary.tsx": \`import { formatDate, formatPrice } from "./format";
import type { Price } from "./price";
import "./price-summary.css";

interface PriceSummaryProps {
  readonly price: Price;
}

export function PriceSummary({ price }: PriceSummaryProps) {
  return (
    <dl className="price-summary">
      {price.nights.map(({ date, amount, discount }) => (
        <div key={date} className="price-summary__row">
          <dt>{formatDate(date)}</dt>
          <dd>{formatPrice(amount)}</dd>
          <dd>{discount > 0 && formatPrice(-discount)}</dd>
        </div>
      ))}
      <div className="price-summary__row price-summary__total">
        <dt>Total</dt>
        <dd>{formatPrice(price.total)}</dd>
      </div>
    </dl>
  );
}
\`,
  "src/price.test.ts": \`import { expect, test } from "bun:test";
import { priceOf, refundOf } from "./price";

const stay = { room: "garden", from: "2027-03-08", to: "2027-03-11" };
const member = { ...stay, isMember: true };

test("adds up the nights", () => {
  expect(priceOf({ ...stay, isMember: false }).total).toBe(29610);
});

test("gives members 15% off", () => {
  expect(priceOf(member).discount).toBe(4443);
});

test("keeps half of it in the last week", () => {
  const price = priceOf({ ...stay, isMember: false });
  expect(refundOf(price, 5)).toBe(14805);
});
\`,
  "src/price.ts": \`import { eachNight, isWeekend } from "./dates";
import { rates } from "./rates";

const memberPercent = 15;

export interface Stay {
  readonly room: string;
  readonly from: string;
  readonly to: string;
  readonly isMember: boolean;
}

export interface Night {
  readonly date: string;
  readonly amount: number;
  readonly discount: number;
}

export interface Price {
  readonly nights: readonly Night[];
  readonly subtotal: number;
  readonly discount: number;
  readonly total: number;
}

const sum = (amounts: readonly number[]) =>
  amounts.reduce((all, amount) => all + amount, 0);

function rateOn(date: string, room: string): number {
  const rate = rates[room];
  if (rate === undefined) throw new Error("No rate for " + room);
  return isWeekend(date) ? rate.weekend : rate.weekday;
}

export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => {
    const amount = rateOn(date, stay.room);
    const discount = stay.isMember
      ? Math.round((amount * memberPercent) / 100)
      : 0;
    return { date, amount, discount };
  });
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = sum(nights.map(({ discount }) => discount));
  return { nights, subtotal, discount, total: subtotal - discount };
}

const freeUntil = 14;
const halfUntil = 3;

export function refundOf({ total }: Price, daysLeft: number): number {
  if (daysLeft >= freeUntil) return total;
  return daysLeft >= halfUntil ? Math.floor(total / 2) : 0;
}
\`,
  "src/rates.ts": \`interface Rate {
  readonly weekday: number;
  readonly weekend: number;
}

export const rates: Readonly<Record<string, Rate>> = {
  garden: { weekday: 9870, weekend: 12400 },
  river: { weekday: 11200, weekend: 14300 },
  attic: { weekday: 7600, weekend: 9100 },
};
\`,
};

const codeOf = (path: string) => files[path] ?? "";

const oldPrice = \`export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => {
    const amount = rateOn(date, stay.room);
    const discount = stay.isMember
      ? Math.round((amount * memberPercent) / 100)
      : 0;
    return { date, amount, discount };
  });
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = sum(nights.map(({ discount }) => discount));
\`;

const priceWith = (
  helper: string,
  discount: string,
) => \`\${helper}export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => ({
    date,
    amount: rateOn(date, stay.room),
  }));
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = \${discount};
\`;

const discountWith = (round: string) => \`const discountOn = (amount: number) =>
  Math.\${round}((amount * memberPercent) / 100);

\`;

const casesWith = (
  last: string,
) => \`test("rounds the discount once, however long the stay", () => {
  const discountUntil = (to: string) => priceOf({ ...member, to }).discount;
  expect(discountUntil("2027-03-09")).toBe(1480);
  expect(discountUntil("2027-03-10")).toBe(2961);
  expect(discountUntil("2027-03-11")).toBe(4441);
\${last}});

\`;

const oldNight = \`          <dd>{discount > 0 && formatPrice(-discount)}</dd>
\`;

const rowWith = (name: string) => \`      {price.discount > 0 && (
        <div className="price-summary__row">
          <dt>\${name}</dt>
          <dd>{formatPrice(-price.discount)}</dd>
        </div>
      )}
      <div className="price-summary__row price-summary__total">
\`;

const edits = (
  path: string,
  ...replaced: readonly (readonly [old: string, next: string])[]
): readonly CodeEdit[] =>
  replaced.flatMap(([old, next]) => editOf(codeOf(path), old, next) ?? []);

const nightField = \`  readonly date: string;
  readonly amount: number;
  readonly discount: number;
\`;

const shorterField = \`  readonly date: string;
  readonly amount: number;
\`;

const roundTo = (round: string) =>
  edits(
    "src/price.ts",
    [
      oldPrice,
      priceWith(
        discountWith(round),
        "stay.isMember ? discountOn(subtotal) : 0",
      ),
    ],
    [nightField, shorterField],
  );

const lastTest = \`test("keeps half of it in the last week", () => {
\`;

const lastRow = \`      <div className="price-summary__row price-summary__total">
\`;

const nightsOf = (names: string) =>
  \`      {price.nights.map(({ \${names} }) => (\\n\`;

const oldNights = \`\${nightsOf("date, amount, discount")}        <div key={date} className="price-summary__row">
          <dt>{formatDate(date)}</dt>
          <dd>{formatPrice(amount)}</dd>
\${oldNight}\`;

const newNights = oldNights
  .replace(oldNight, "")
  .replace("date, amount, discount", "date, amount");

const sevenNights = \`  expect(discountUntil("2027-03-15")).toBe(11122);
\`;

type ChangeId = "round" | "check" | "cases" | "row" | "columns" | "note";

const planned: Readonly<
  Record<
    ChangeId,
    {
      readonly path: string;
      readonly edits: readonly CodeEdit[];
      readonly redone?: readonly CodeEdit[];
    }
  >
> = {
  round: {
    path: "src/price.ts",
    edits: roundTo("floor"),
    redone: edits(
      "src/price.ts",
      [
        oldPrice,
        priceWith(
          "",
          \`stay.isMember
    ? Math.floor((subtotal * memberPercent) / 100)
    : 0\`,
        ),
      ],
      [nightField, shorterField],
    ),
  },
  check: {
    path: "src/price.test.ts",
    edits: edits("src/price.test.ts", [
      "  expect(priceOf(member).discount).toBe(4443);\\n",
      "  expect(priceOf(member).discount).toBe(4441);\\n",
    ]),
  },
  cases: {
    path: "src/price.test.ts",
    edits: edits("src/price.test.ts", [lastTest, casesWith("") + lastTest]),
    redone: edits("src/price.test.ts", [
      lastTest,
      casesWith(sevenNights) + lastTest,
    ]),
  },
  row: {
    path: "src/price-summary.tsx",
    edits: edits(
      "src/price-summary.tsx",
      [lastRow, rowWith("Member discount")],
      [oldNights, newNights],
    ),
    redone: edits(
      "src/price-summary.tsx",
      [lastRow, rowWith("Member discount (15%)")],
      [oldNights, newNights],
    ),
  },
  columns: {
    path: "src/price-summary.css",
    edits: edits("src/price-summary.css", [
      "  grid-template-columns: 1fr 6rem 5rem;\\n",
      "  grid-template-columns: 1fr 6rem;\\n",
    ]),
  },
  note: {
    path: "README.md",
    edits: edits("README.md", [
      "Members get 15% off. The discount is rounded for every night.\\n",
      "Members get 15% off. The discount of a stay is rounded down once.\\n",
    ]),
  },
};

const order: readonly ChangeId[] = [
  "round",
  "check",
  "cases",
  "row",
  "columns",
  "note",
];

const mends: readonly (readonly ChangeId[])[] = [
  ["check"],
  ["round"],
  ["cases"],
  ["check", "round"],
  ["check", "cases"],
  ["round", "cases"],
  ["check", "round", "cases"],
];

type StepId =
  | "read"
  | "find"
  | "round"
  | "check"
  | "fail"
  | "again"
  | "cases"
  | "pass"
  | "row"
  | "columns"
  | "note";

interface RunStep {
  readonly id: StepId;
  readonly state: "waiting" | "running" | "done" | "failed";
}

const stages: readonly (readonly StepId[])[] = [
  ["read", "find"],
  ["round"],
  ["check", "fail", "again", "cases", "pass"],
  ["row", "columns", "note"],
];

const changeOfStep: Partial<Record<StepId, ChangeId>> = {
  round: "round",
  again: "round",
  check: "check",
  cases: "cases",
  row: "row",
  columns: "columns",
  note: "note",
};

const stepOfChange: Readonly<Record<ChangeId, StepId>> = {
  round: "again",
  check: "check",
  cases: "cases",
  row: "row",
  columns: "columns",
  note: "note",
};

const stepIcons = {
  read: FileSearch,
  find: FileSearch,
  fail: SquareTerminal,
  pass: SquareTerminal,
} as const;

type LineRange = readonly [from: number, to: number];

const linesOf = (path: string, text: string): LineRange | undefined => {
  const found = editOf(codeOf(path), text, "");
  return found && [found.line, found.line + found.remove - 1];
};

const command = "bun test price";

interface TestResult {
  readonly name: string;
  // The line it begins on, and the one that was not as expected.
  readonly begins: number;
  readonly failed?: { readonly at: number; readonly received: number };
}

const roundings: Readonly<Record<string, (amount: number) => number>> = {
  round: Math.round,
  floor: Math.floor,
  ceil: Math.ceil,
  trunc: Math.trunc,
};

const nightsUntil = (to: string) => {
  const nights: number[] = [];
  for (
    let at = Date.parse("2027-03-08");
    at < Date.parse(to);
    at += 24 * 60 * 60 * 1000
  )
    nights.push([5, 6].includes(new Date(at).getUTCDay()) ? 12400 : 9870);
  return nights;
};

function runTests(price: string, tests: string): readonly TestResult[] {
  const percent = Number(/memberPercent = (\\d+)/.exec(price)?.[1] ?? 15);
  const rounding = /Math\\.(\\w+)\\(\\(\\w+ \\* memberPercent/.exec(price)?.[1];
  const round = roundings[rounding ?? "floor"] ?? Math.floor;
  const sum = (amounts: readonly number[]) =>
    amounts.reduce((all, amount) => all + amount, 0);
  const share = (amount: number) => round((amount * percent) / 100);
  const discountUntil = (to: string) => {
    const nights = nightsUntil(to);
    return price.includes("return { date, amount, discount }")
      ? sum(nights.map(share))
      : share(sum(nights));
  };
  const resultOf = (line: string) => {
    if (line.includes("refundOf")) return 14805;
    if (line.includes(".total")) return 29610;
    const [, to = "2027-03-11"] = /Until\\("(.+?)"\\)/.exec(line) ?? [];
    return discountUntil(to);
  };
  const results: TestResult[] = [];
  for (const [at, line] of tests.split("\\n").entries()) {
    const name = /^test\\("(.+?)"/.exec(line)?.[1];
    const expected = /\\.toBe\\((\\d+)\\)/.exec(line)?.[1];
    const last = results.at(-1);
    if (name !== undefined) results.push({ name, begins: at });
    else if (expected !== undefined && last && !last.failed) {
      const received = resultOf(line);
      if (received !== Number(expected))
        results.splice(-1, 1, { ...last, failed: { at, received } });
    }
  }
  return results;
}

const failuresIn = (results: readonly TestResult[]) =>
  results.filter(({ failed }) => failed !== undefined).length;

const testMs = ["0.38", "0.61", "0.11", "0.07"];

function outputOf(results: readonly TestResult[], tests: string): string {
  const lines = tests.split("\\n");
  const told = results.flatMap(({ name, begins, failed }, index) => {
    const end = \`\${name} [\${testMs[index] ?? "0.05"}ms]\`;
    if (failed === undefined) return \`✓ \${end}\`;
    const { at, received } = failed;
    const wrong = lines[at] ?? "";
    return [
      ...lines
        .slice(begins, at + 1)
        .map((line, count) => \`\${begins + count + 1} | \${line}\`),
      " ".repeat(\`\${at + 1} | \`.length + wrong.indexOf("toBe")) + "^",
      "error: expect(received).toBe(expected)",
      "",
      \`Expected: \${/toBe\\((\\d+)/.exec(wrong)?.[1]}\`,
      \`Received: \${received}\`,
      "",
      \`✗ \${end}\`,
    ];
  });
  const failures = failuresIn(results);
  return [
    "bun test v1.5.0",
    "",
    "src/price.test.ts:",
    ...told,
    "",
    \` \${results.length - failures} pass\`,
    \` \${failures} fail\`,
    \`Ran \${results.length} tests across 1 file. [14.00ms]\`,
    "",
  ].join("\\n");
}

interface TestRun {
  readonly id: number;
  readonly results: readonly TestResult[];
  readonly output: string;
}

const grammar =
  /(\\/\\/.*|\\/\\*.*?\\*\\/|^#.*)|("(?:[^"\\\\]|\\\\.)*")|\\b(import|from|export|const|let|return|function|interface|type|readonly|if|for|throw|new|true|false)\\b|\\b(\\d+(?:\\.\\d+)?(?:rem|px)?)\\b|(<\\/?[A-Za-z][\\w.]*|^\\.[\\w-]+|^ {2}[a-z-]+(?=:))/g;

const kinds = ["comment", "string", "keyword", "constant", "name"] as const;

const highlight = (code: string): readonly (readonly CodeToken[])[] =>
  code.split("\\n").map((line) => {
    const tokens: CodeToken[] = [];
    let from = 0;
    for (const match of line.matchAll(grammar)) {
      if (match.index > from)
        tokens.push({ text: line.slice(from, match.index) });
      const kind =
        kinds[match.slice(1).findIndex((group) => group !== undefined)];
      tokens.push({ text: match[0], kind });
      from = match.index + match[0].length;
    }
    return [...tokens, { text: line.slice(from) }];
  });

interface Change {
  readonly id: ChangeId;
  readonly path: string;
  readonly edits: readonly CodeEdit[];
  readonly reason: string;
  readonly outcome?: string;
  readonly state: "open" | "taken" | "left";
  readonly working: boolean;
  readonly earlier: readonly {
    readonly edits: readonly CodeEdit[];
    readonly reason: string;
    readonly outcome?: string | undefined;
  }[];
}

type Entry = { readonly id: string } & (
  | { readonly kind: "user" | "agent"; readonly text: string }
  | { readonly kind: "run" | "answer" }
  | {
      readonly kind: "again";
      readonly state: "running" | "done" | "failed";
      readonly run: number;
      readonly failures: number;
      readonly isMended: boolean;
    }
  | {
      readonly kind: "mend";
      readonly state: "running" | "done";
      readonly changes: readonly ChangeId[];
    }
  | {
      readonly kind: "done";
      readonly isRetested: boolean;
      // What the agent would take as it proposed it, for the tests to pass.
      readonly mends: readonly ChangeId[];
    }
);

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

const isOpen = ({ state }: Change) => state === "open";

const isTaken = ({ state }: Change) => state === "taken";

const finalOf = (path: string, changes: readonly Change[]) =>
  codeWith(
    codeOf(path),
    changes.filter((each) => each.path === path),
  );

const wholeOf = (changes: readonly Change[]) =>
  Object.keys(files)
    .map((path) => finalOf(path, changes))
    .join("\\n");

const testedIn = (changes: readonly Change[]) => {
  const tests = finalOf("src/price.test.ts", changes);
  const results = runTests(finalOf("src/price.ts", changes), tests);
  return { results, output: outputOf(results, tests) };
};

const mendedWith = (
  ids: readonly ChangeId[],
  changes: readonly Change[],
): readonly Change[] =>
  changes.map((each) =>
    ids.includes(each.id)
      ? { ...each, state: "taken", edits: planned[each.id].edits }
      : each,
  );

const mendsFor = (changes: readonly Change[]) =>
  mends.find(
    (ids) => failuresIn(testedIn(mendedWith(ids, changes)).results) === 0,
  ) ?? [];

const nameOf = (path: string) => path.split("/").at(-1) ?? path;

function useWidth(ref: { readonly current: HTMLElement | null }) {
  const [width, setWidth] = useState(1200);
  useLayoutEffect(() => {
    const box = ref.current;
    if (box === null) return undefined;
    setWidth(box.clientWidth);
    const watch = new ResizeObserver(() => setWidth(box.clientWidth));
    watch.observe(box);
    return () => watch.disconnect();
  }, [ref]);
  return width;
}

function Coding({ reviewed = false }: { readonly reviewed?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const width = useWidth(box);
  const isPhone = width < 720;
  const isWide = width >= 1020;

  const [changes, setChanges] = useState<readonly Change[]>(() => {
    const own = {
      round: {
        label: "한 번만 반올림",
        reason:
          "1박마다 따로 반올림해서 3박이면 2원이 많아졌습니다. 이제 합계에서 한 번만, 영수증처럼 버림합니다.",
        first: "합계를 한 번만 반올림합니다.",
        outcome: "3박이 4,442원이 되어 테스트에 실패했습니다",
        outcomeByHand: "3박이 4,442원이 되어 아직 1원이 많습니다",
        redone: "함수를 따로 두지 않고 합계를 계산하는 곳에서 바로 버림합니다.",
      },
      check: {
        label: "테스트의 기댓값",
        reason: "이 테스트는 잘못 계산된 결과를 맞는 금액으로 보고 있었습니다.",
      },
      cases: {
        label: "1박부터 3박까지의 테스트",
        reason: "몇 박이든 영수증과 1원까지 맞는지 확인합니다.",
        redone: "오래 묵어도 어긋나지 않는지 7박도 함께 확인합니다.",
      },
      row: {
        label: "할인 행",
        reason: "1박마다 붙던 할인이 없어져서 합계 위에 한 줄로 보여 줍니다.",
        redone: "행 이름에 할인율도 넣었습니다.",
      },
      columns: {
        label: "요금표의 열 너비",
        reason: "할인 열이 없어져서 남은 두 열에 맞췄습니다.",
      },
      note: {
        label: "README 설명",
        reason: "1박마다 반올림한다는 설명이 그대로 남아 있었습니다.",
      },
    };
    const firstRound = {
      edits: roundTo("round"),
      reason: own.round.first,
      outcome: own.round.outcome,
    };
    return reviewed
      ? order.map((id) => ({
          id,
          path: planned[id].path,
          edits: planned[id].edits,
          reason: own[id].reason,
          state: "open",
          working: false,
          earlier: id === "round" ? [firstRound] : [],
        }))
      : [];
  });
  const [past, setPast] = useState<readonly (readonly Change[])[]>([]);
  const [current, setCurrent] = useState<string | undefined>(
    reviewed ? "round" : undefined,
  );
  const [lit, setLit] = useState<string>();
  const [steps, setSteps] = useState<readonly RunStep[]>(
    reviewed
      ? stages
          .flat()
          .map((id) => ({ id, state: id === "fail" ? "failed" : "done" }))
      : [],
  );
  const [litStep, setLitStep] = useState<StepId>();
  const [stepsAreOpen, setStepsAreOpen] = useState(!reviewed);
  const [entries, setEntries] = useState<readonly Entry[]>(
    reviewed
      ? [
          {
            id: "wish",
            kind: "user",
            text: "3박 회원 할인이 프런트 영수증보다 2원 많아요. 4,443원이 아니라 4,441원이 나오게 고쳐 주세요.",
          },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(
    reviewed
      ? ""
      : "3박 회원 할인이 프런트 영수증보다 2원 많아요. 4,443원이 아니라 4,441원이 나오게 고쳐 주세요.",
  );
  const [phase, setPhase] = useState<"calm" | "running" | "review">(
    reviewed ? "review" : "calm",
  );
  const [asks, setAsks] = useState(false);
  const [isTested, setTested] = useState(true);

  const [path, setPath] = useState("src/price.ts");
  const [attempt, setAttempt] = useState<number>();
  const [shownLines, setShownLines] = useState<LineRange>();
  const [follows, setFollows] = useState(true);
  const [list, setList] = useState<"changed" | "all">(
    reviewed ? "changed" : "all",
  );
  const [isBeside, setBeside] = useState(false);
  const [wraps, setWraps] = useState(false);

  const [side, setSide] = useState<"files" | "chat" | undefined>("chat");
  const [filesAreShown, setFilesAreShown] = useState(true);
  const [chatIsOpen, setChatIsOpen] = useState(false);
  const [listIsOpen, setListIsOpen] = useState(false);
  const [runs, setRuns] = useState<readonly TestRun[]>(() => {
    if (!reviewed) return [];
    const first = changes.slice(0, 2).map((each) => ({
      ...each,
      edits: each.earlier[0]?.edits ?? each.edits,
    }));
    return [first, changes].map((each, index) => ({
      id: index + 1,
      ...testedIn(each),
    }));
  });
  const [shownRun, setShownRun] = useState(runs.length);
  const [printed, setPrinted] = useState(runs.at(-1)?.output ?? "");
  const [terminalIsOpen, setTerminalIsOpen] = useState(false);

  const [commitText, setCommitText] = useState(
    "회원 할인을 한 번만 반올림\\n\\n1박마다 반올림하지 않고 숙박 합계에서 한 번만 버림한다.",
  );
  const [isCommitted, setCommitted] = useState(false);

  const now = useRef({ changes, follows });
  useEffect(() => {
    now.current = { changes, follows };
  }, [changes, follows]);
  const answer = useRef<(isAllowed: boolean) => void>(undefined);
  // The code the last tests ran on, and whether that was before anything was decided.
  const tested = useRef<{ code: string; isBefore: boolean } | undefined>(
    reviewed ? { code: wholeOf(changes), isBefore: true } : undefined,
  );
  const decision = useRef(0);
  const thread = useRef<ChatThreadActions>(null);
  const lastRun = useRef(runs.length);
  const room = useRef({ filesAreShown, side });
  const codeView = useRef<HTMLDivElement>(null);
  const pathInView = useRef(path);
  // A file opened by its name begins at its top; a change or a place in it comes into view by itself.
  useLayoutEffect(() => {
    const isOther = pathInView.current !== path;
    pathInView.current = path;
    if (isOther && current === undefined && shownLines === undefined)
      codeView.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [path, current, shownLines]);

  // What answers a decision in the code, or comes once plan and steps have folded, is read from its beginning.
  const last = entries.at(-1);
  useEffect(() => {
    if (last && ["answer", "again", "mend", "done"].includes(last.kind))
      thread.current?.scrollToEnd();
  }, [last]);

  const showsFiles = isWide ? filesAreShown : side === "files";
  const showsChat = isWide ? side !== undefined : side === "chat";
  const open = changes.filter(isOpen);
  const ready = open
    .filter(({ working }) => !working)
    .toSorted((one, other) => order.indexOf(one.id) - order.indexOf(other.id));
  const isReview = phase === "review";

  const isMending = last?.kind === "mend" && last.state === "running";

  const say = (entry: Entry) => setEntries((all) => [...all, entry]);
  const sayNow = (entry: Entry) =>
    setEntries((all) =>
      all.map((each) => (each.id === entry.id ? entry : each)),
    );
  const put = (id: ChangeId, next: Partial<Change>) =>
    setChanges((all) =>
      all.map((each) => (each.id === id ? { ...each, ...next } : each)),
    );

  // To where the agent is at work, as long as one has not gone one's own way.
  const followTo = (next: string, id?: ChangeId, lines?: LineRange) => {
    if (!now.current.follows) return;
    setPath(next);
    setCurrent(id);
    setShownLines(lines);
  };

  const work = async (
    id: StepId,
    ms: number,
    does?: () => Promise<void> | void,
  ) => {
    const begun = Date.now();
    setSteps((all) => [
      ...all.filter((each) => each.id !== id),
      { id, state: "running" },
    ]);
    await does?.();
    await wait(Math.max(0, ms - (Date.now() - begun)));
    setSteps((all) =>
      all.map((each) =>
        each.id === id
          ? { ...each, state: id === "fail" ? "failed" : "done" }
          : each,
      ),
    );
  };

  // Line by line, as the edits of an agent arrive.
  const write = async (
    id: ChangeId,
    whole: Pick<Change, "edits" | "reason">,
  ) => {
    const { path: at } = planned[id];
    const old = now.current.changes.find((each) => each.id === id);
    const change: Change = {
      id,
      path: at,
      state: "open",
      working: true,
      earlier:
        old === undefined
          ? []
          : [
              ...old.earlier,
              { edits: old.edits, reason: old.reason, outcome: old.outcome },
            ],
      ...whole,
    };
    setList("changed");
    followTo(at, id);
    for (const [place, edit] of whole.edits.entries()) {
      const lines = edit.add.split("\\n").slice(0, -1);
      for (const count of old === undefined ? lines.keys() : [lines.length]) {
        const edits = whole.edits.flatMap((each, index) =>
          index < place
            ? each
            : index === place
              ? { ...each, add: \`\${lines.slice(0, count + 1).join("\\n")}\\n\` }
              : [],
        );
        setChanges((all) => [
          ...all.filter((each) => each.id !== id),
          { ...change, edits },
        ]);
        await wait(90);
      }
    }
    put(id, { edits: whole.edits });
    await wait(500);
    put(id, { working: false });
  };

  const test = async (isWanted = () => true) => {
    const { results, output } = testedIn(now.current.changes);
    const id = ++lastRun.current;
    setRuns((all) => [...all, { id, results, output }]);
    setShownRun(id);
    setPrinted("");
    setTerminalIsOpen(true);
    const lines = output.split("\\n");
    for (const count of lines.keys()) {
      if (!isWanted()) break;
      setPrinted(lines.slice(0, count + 1).join("\\n"));
      await wait(70);
    }
    if (isWanted()) return failuresIn(results);
    setRuns((all) => all.filter((each) => each.id !== id));
    setTerminalIsOpen(false);
    return 0;
  };

  // What an app asks its server for.
  const run = async () => {
    setPhase("running");
    say({ id: "run", kind: "run" });
    await wait(700);
    await work("read", 1400, () =>
      followTo("src/price.ts", undefined, linesOf("src/price.ts", oldPrice)),
    );
    await work("find", 1100, () =>
      followTo(
        "src/price-summary.tsx",
        undefined,
        linesOf("src/price-summary.tsx", oldNight),
      ),
    );
    await work("round", 1600, () =>
      write("round", {
        edits: roundTo("round"),
        reason: "합계를 한 번만 반올림합니다.",
      }),
    );
    await work("check", 900, () =>
      write("check", {
        edits: planned.check.edits,
        reason: "이 테스트는 잘못 계산된 결과를 맞는 금액으로 보고 있었습니다.",
      }),
    );
    setSteps((all) => [...all, { id: "fail", state: "waiting" }]);
    setAsks(true);
    const isAllowed = await new Promise<boolean>((decide) => {
      answer.current = decide;
    });
    setTested(isAllowed);
    await wait(700);
    setAsks(false);
    await work(
      "fail",
      1500,
      isAllowed ? async () => void (await test()) : undefined,
    );
    await work("again", 2300, async () => {
      await wait(900);
      const outcome = isAllowed
        ? "3박이 4,442원이 되어 테스트에 실패했습니다"
        : "3박이 4,442원이 되어 아직 1원이 많습니다";
      now.current = {
        ...now.current,
        changes: now.current.changes.map((each) =>
          each.id === "round" ? { ...each, outcome } : each,
        ),
      };
      return write("round", {
        edits: planned.round.edits,
        reason:
          "1박마다 따로 반올림해서 3박이면 2원이 많아졌습니다. 이제 합계에서 한 번만, 영수증처럼 버림합니다.",
      });
    });
    await work("cases", 1200, () =>
      write("cases", {
        edits: planned.cases.edits,
        reason: "몇 박이든 영수증과 1원까지 맞는지 확인합니다.",
      }),
    );
    await work(
      "pass",
      1300,
      isAllowed ? async () => void (await test()) : undefined,
    );
    await wait(1200);
    setTerminalIsOpen(false);
    for (const id of ["row", "columns", "note"] as const)
      await work(id, 900, () =>
        write(id, {
          edits: planned[id].edits,
          reason: {
            round: {
              label: "한 번만 반올림",
              reason:
                "1박마다 따로 반올림해서 3박이면 2원이 많아졌습니다. 이제 합계에서 한 번만, 영수증처럼 버림합니다.",
              first: "합계를 한 번만 반올림합니다.",
              outcome: "3박이 4,442원이 되어 테스트에 실패했습니다",
              outcomeByHand: "3박이 4,442원이 되어 아직 1원이 많습니다",
              redone:
                "함수를 따로 두지 않고 합계를 계산하는 곳에서 바로 버림합니다.",
            },
            check: {
              label: "테스트의 기댓값",
              reason:
                "이 테스트는 잘못 계산된 결과를 맞는 금액으로 보고 있었습니다.",
            },
            cases: {
              label: "1박부터 3박까지의 테스트",
              reason: "몇 박이든 영수증과 1원까지 맞는지 확인합니다.",
              redone: "오래 묵어도 어긋나지 않는지 7박도 함께 확인합니다.",
            },
            row: {
              label: "할인 행",
              reason:
                "1박마다 붙던 할인이 없어져서 합계 위에 한 줄로 보여 줍니다.",
              redone: "행 이름에 할인율도 넣었습니다.",
            },
            columns: {
              label: "요금표의 열 너비",
              reason: "할인 열이 없어져서 남은 두 열에 맞췄습니다.",
            },
            note: {
              label: "README 설명",
              reason: "1박마다 반올림한다는 설명이 그대로 남아 있었습니다.",
            },
          }[id].reason,
        }),
      );
    await wait(0);
    if (isAllowed)
      tested.current = { code: wholeOf(now.current.changes), isBefore: true };
    setPhase("review");
    setStepsAreOpen(false);
    setShownLines(undefined);
    setPath("src/price.ts");
    setCurrent("round");
    // Plan and steps fold first, or the answer would move while one reads it.
    await wait(400);
    say({ id: "answer", kind: "answer" });
  };

  const goTo = (id: string | undefined, all = changes) => {
    const change = all.find((each) => each.id === id);
    setCurrent(id);
    setAttempt(undefined);
    setShownLines(undefined);
    setLitStep(undefined);
    if (change === undefined) return;
    setPath(change.path);
    // A phone shows one thing at a time.
    if (isPhone && phase === "review") setTerminalIsOpen(false);
  };
  // What was tested is not always what was decided, and a result only counts for the code it was made with.
  const finish = async (decided: readonly Change[], isMended = false) => {
    const round = ++decision.current;
    const isWanted = () => decision.current === round;
    const code = wholeOf(decided);
    const isOther =
      tested.current !== undefined &&
      decided.some(isTaken) &&
      tested.current.code !== code;
    let failures = 0;
    if (isOther) {
      const again = {
        id: crypto.randomUUID(),
        kind: "again",
        state: "running",
        run: 0,
        failures,
        isMended,
      } as const;
      say(again);
      await wait(600);
      if (!isWanted()) return;
      failures = await test(isWanted);
      if (!isWanted()) return;
      tested.current = { code, isBefore: false };
      sayNow({
        ...again,
        state: failures === 0 ? "done" : "failed",
        run: lastRun.current,
        failures,
      });
      await wait(900);
      if (!isWanted()) return;
      if (failures === 0) setTerminalIsOpen(false);
    } else if (!chatIsSeen) {
      // The way to the summary stands where the bar still says that all is decided.
      await wait(2800);
      if (!isWanted()) return;
    }
    say({
      id: crypto.randomUUID(),
      kind: "done",
      isRetested: tested.current?.isBefore === false,
      mends: failures === 0 ? [] : mendsFor(decided),
    });
  };
  const reconsider = () => {
    decision.current++;
    setEntries((all) =>
      all.filter(({ kind }) => !["again", "mend", "done"].includes(kind)),
    );
  };
  // It was asked to, so what it puts right needs no second decision, and can be undone like one.
  const mend = async (ids: readonly ChangeId[]) => {
    const round = ++decision.current;
    const mended = mendedWith(ids, changes);
    const entry = {
      id: crypto.randomUUID(),
      kind: "mend",
      state: "running",
      changes: ids,
    } as const;
    setPast([...past, changes]);
    setEntries((all) => [...all.filter(({ kind }) => kind !== "done"), entry]);
    setChanges(
      mended.map((each) =>
        ids.includes(each.id)
          ? { ...each, state: "open", working: true }
          : each,
      ),
    );
    goTo(ids[0]);
    await wait(1800);
    if (decision.current !== round) return;
    setChanges(mended);
    now.current = { ...now.current, changes: mended };
    sayNow({ ...entry, state: "done" });
    await wait(700);
    if (decision.current === round) await finish(mended, true);
  };
  const settle = (
    ids: readonly string[],
    state: "taken" | "left",
    edited?: readonly CodeEdit[],
  ) => {
    const next = changes.map((each) =>
      ids.includes(each.id)
        ? { ...each, state, edits: edited ?? each.edits }
        : each,
    );
    setPast([...past, changes]);
    setChanges(next);
    now.current = { ...now.current, changes: next };
    reconsider();
    const at = ready.findIndex(({ id }) => id === current);
    const left = [...ready.slice(at + 1), ...ready.slice(0, at + 1)].filter(
      ({ id }) => !ids.includes(id),
    );
    goTo(left[0]?.id);
    if (left.length === 0 && open.every(({ working }) => !working))
      void finish(next);
  };
  const reopen = (id: string) => {
    const before = (isMending ? past.at(-1) : undefined) ?? changes;
    setPast(isMending ? past : [...past, changes]);
    setChanges(
      before.map((each) =>
        each.id === id ? { ...each, state: "open" } : each,
      ),
    );
    reconsider();
    goTo(id);
  };
  const undo = () => {
    const before = past.at(-1);
    if (before === undefined || isCommitted) return;
    const back = before.find(
      ({ id, state }) =>
        state === "open" &&
        changes.some((each) => each.id === id && !isOpen(each)),
    );
    setPast(past.slice(0, -1));
    setChanges(before);
    now.current = { ...now.current, changes: before };
    reconsider();
    goTo(back?.id, before);
    if (!before.some(isOpen)) void finish(before);
  };
  const stepBy = (by: 1 | -1) => {
    const at = ready.findIndex(({ id }) => id === current);
    const from = at === -1 && by === -1 ? 0 : at;
    goTo(ready[(from + by + ready.length) % ready.length]?.id);
  };

  const askAgain = async (id: string, why: string) => {
    const change = changes.find((each) => each.id === id);
    if (change === undefined) return;
    const own = {
      round: {
        label: "한 번만 반올림",
        reason:
          "1박마다 따로 반올림해서 3박이면 2원이 많아졌습니다. 이제 합계에서 한 번만, 영수증처럼 버림합니다.",
        first: "합계를 한 번만 반올림합니다.",
        outcome: "3박이 4,442원이 되어 테스트에 실패했습니다",
        outcomeByHand: "3박이 4,442원이 되어 아직 1원이 많습니다",
        redone: "함수를 따로 두지 않고 합계를 계산하는 곳에서 바로 버림합니다.",
      },
      check: {
        label: "테스트의 기댓값",
        reason: "이 테스트는 잘못 계산된 결과를 맞는 금액으로 보고 있었습니다.",
      },
      cases: {
        label: "1박부터 3박까지의 테스트",
        reason: "몇 박이든 영수증과 1원까지 맞는지 확인합니다.",
        redone: "오래 묵어도 어긋나지 않는지 7박도 함께 확인합니다.",
      },
      row: {
        label: "할인 행",
        reason: "1박마다 붙던 할인이 없어져서 합계 위에 한 줄로 보여 줍니다.",
        redone: "행 이름에 할인율도 넣었습니다.",
      },
      columns: {
        label: "요금표의 열 너비",
        reason: "할인 열이 없어져서 남은 두 열에 맞췄습니다.",
      },
      note: {
        label: "README 설명",
        reason: "1박마다 반올림한다는 설명이 그대로 남아 있었습니다.",
      },
    }[change.id];
    say({
      id: crypto.randomUUID(),
      kind: "user",
      text: \`\${own.label}: \${why}\`,
    });
    setCurrent(undefined);
    put(change.id, { working: true });
    await wait(1800);
    put(change.id, {
      working: false,
      edits: planned[change.id].redone ?? change.edits,
      reason: "redone" in own ? own.redone : change.reason,
      earlier: [
        ...change.earlier,
        { edits: change.edits, reason: change.reason },
      ],
    });
    goTo(id);
    say({
      id: crypto.randomUUID(),
      kind: "agent",
      text: "고쳤습니다. 코드에서 확인해 주세요.",
    });
  };

  const send = (text: string) => {
    setWish("");
    say({ id: crypto.randomUUID(), kind: "user", text });
    if (phase === "calm") {
      setChatIsOpen(false);
      void run();
    } else
      say({
        id: crypto.randomUUID(),
        kind: "agent",
        text: "변경을 하나 골라 다른 안을 요청하면 그곳만 다시 고칩니다.",
      });
  };

  const showTests = (id: number) => {
    const run = runs.find((each) => each.id === id);
    if (run === undefined) return;
    setShownRun(id);
    setPrinted(run.output);
    setTerminalIsOpen(true);
  };
  const goToStep = (id: StepId) => {
    setFollows(false);
    setChatIsOpen(false);
    if (id === "fail" || id === "pass") {
      showTests(id === "fail" ? 1 : 2);
      return;
    }
    const change = changeOfStep[id];
    if (change !== undefined) goTo(change);
    else {
      setCurrent(undefined);
      const [at, text] =
        id === "read"
          ? (["src/price.ts", oldPrice] as const)
          : (["src/price-summary.tsx", oldNight] as const);
      setPath(at);
      setShownLines(linesOf(at, text));
    }
    setLitStep(id);
  };
  const numberOf = (id: StepId, isLast = false) => {
    const at = steps.findIndex((each) => each.id === id);
    return \`\${at === -1 || isLast ? steps.length : at + 1}단계\`;
  };
  const showChat = () => (isPhone ? setChatIsOpen(true) : setSide("chat"));
  const showStep = (id: string, attempt: number) => {
    const isFirst = id === "round" && attempt === 0;
    const step = isFirst ? "round" : stepOfChange[id as ChangeId];
    setStepsAreOpen(true);
    setLitStep(step);
    showChat();
  };

  const textOf = ({ id, state }: RunStep) =>
    state === "waiting"
      ? "테스트를 실행하려면 허락이 필요합니다"
      : state === "running"
        ? {
            read: "price.ts를 읽는 중",
            find: "‘discount’를 검색하는 중",
            round: "price.ts를 고치는 중",
            check: "테스트의 기댓값을 고치는 중",
            fail: "테스트를 실행하는 중",
            again: "price.ts를 다시 고치는 중",
            cases: "테스트를 추가하는 중",
            pass: "테스트를 실행하는 중",
            row: "요금표를 고치는 중",
            columns: "요금표의 열을 고치는 중",
            note: "README를 고치는 중",
          }[id]
        : !isTested && (id === "fail" || id === "pass")
          ? {
              fail: "직접 계산해 보니 아직 1원이 많습니다",
              pass: "직접 계산해 보니 영수증 금액과 같습니다",
            }[id]
          : {
              read: "price.ts를 읽었습니다",
              find: "‘discount’를 검색해 파일 4개에서 찾았습니다",
              round: "price.ts의 반올림을 고쳤습니다",
              check: "테스트의 기댓값을 영수증 금액으로 바꿨습니다",
              fail: "테스트를 실행했고 1개가 실패했습니다",
              again: "price.ts를 버림으로 바꿨습니다",
              cases: "1박부터 3박까지의 테스트를 추가했습니다",
              pass: "테스트를 실행했고 모두 통과했습니다",
              row: "요금표에 할인 행을 추가했습니다",
              columns: "요금표를 다시 두 열로 바꿨습니다",
              note: "README 설명을 고쳤습니다",
            }[id];
  const stateOfStage = (stage: readonly StepId[]) => {
    const own = steps.filter(({ id }) => stage.includes(id));
    if (own.length === 0) return "waiting";
    return own.length === stage.length &&
      own.every(({ state }) => state === "done" || state === "failed")
      ? "done"
      : "running";
  };

  const taken = changes.filter(isTaken);
  const left = changes.filter(({ state }) => state === "left");
  const results = runs.at(-1)?.results ?? [];
  const labelsOf = (ids: readonly ChangeId[]) => {
    const own = {
      round: {
        label: "한 번만 반올림",
        reason:
          "1박마다 따로 반올림해서 3박이면 2원이 많아졌습니다. 이제 합계에서 한 번만, 영수증처럼 버림합니다.",
        first: "합계를 한 번만 반올림합니다.",
        outcome: "3박이 4,442원이 되어 테스트에 실패했습니다",
        outcomeByHand: "3박이 4,442원이 되어 아직 1원이 많습니다",
        redone: "함수를 따로 두지 않고 합계를 계산하는 곳에서 바로 버림합니다.",
      },
      check: {
        label: "테스트의 기댓값",
        reason: "이 테스트는 잘못 계산된 결과를 맞는 금액으로 보고 있었습니다.",
      },
      cases: {
        label: "1박부터 3박까지의 테스트",
        reason: "몇 박이든 영수증과 1원까지 맞는지 확인합니다.",
        redone: "오래 묵어도 어긋나지 않는지 7박도 함께 확인합니다.",
      },
      row: {
        label: "할인 행",
        reason: "1박마다 붙던 할인이 없어져서 합계 위에 한 줄로 보여 줍니다.",
        redone: "행 이름에 할인율도 넣었습니다.",
      },
      columns: {
        label: "요금표의 열 너비",
        reason: "할인 열이 없어져서 남은 두 열에 맞췄습니다.",
      },
      note: {
        label: "README 설명",
        reason: "1박마다 반올림한다는 설명이 그대로 남아 있었습니다.",
      },
    };
    return ids.map((id) => own[id].label);
  };
  const sumOf = (which: readonly Change[]) =>
    [...new Set(which.map(({ path }) => path))].reduce(
      (sum, at) => {
        const { added, removed } = countLines(
          codeOf(at),
          which.filter((each) => each.path === at),
        );
        return { added: sum.added + added, removed: sum.removed + removed };
      },
      { added: 0, removed: 0 },
    );
  const lines = sumOf(taken);

  const changedFiles = [...new Set(order.map((id) => planned[id].path))]
    .filter((at) => changes.some((each) => each.path === at))
    .map((at) => {
      const own = changes.filter((each) => each.path === at);
      return {
        path: at,
        change: "edited" as const,
        ...countLines(codeOf(at), own),
        reviewed: isReview && !own.some(isOpen),
      };
    });
  const allFiles = Object.keys(files)
    .toSorted(
      (one, other) => Number(one.includes("/")) - Number(other.includes("/")),
    )
    .map(
      (at) =>
        changedFiles.find((each) => each.path === at) ?? {
          path: at,
          change: "unchanged" as const,
        },
    );

  const fileList = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
        maxHeight: "100%",
      }}
    >
      <div style={{ padding: "var(--space-5) 14px var(--space-3) 8px" }}>
        <SegmentedControl
          fill
          size="compact"
          label="파일"
          options={[
            { value: "changed", label: "변경됨" },
            { value: "all", label: "전체" },
          ]}
          value={list}
          onValueChange={setList}
        />
      </div>
      <ScrollArea
        style={
          {
            "--scroll-track-inset": "-8px",
            flex: 1,
            minHeight: 0,
            marginInline: 8,
          } as CSSProperties
        }
      >
        {list === "changed" && changedFiles.length === 0 ? (
          <p
            style={{
              margin: 0,
              padding: "var(--space-12) var(--space-5)",
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
              textAlign: "center",
            }}
          >
            아직 변경이 없습니다
          </p>
        ) : (
          <FileChanges
            form="plain"
            title="파일"
            files={list === "changed" ? changedFiles : allFiles}
            current={path}
            onOpenFile={(file) => {
              setFollows(false);
              setListIsOpen(false);
              goTo(undefined);
              setPath(file.path);
            }}
            style={{ paddingBlockEnd: "var(--space-8)" }}
          />
        )}
      </ScrollArea>
    </div>
  );

  const chat = (
    <ChatThread
      actionsRef={thread}
      label="에이전트"
      openAt="end"
      style={{ height: "100%" }}
      streaming={phase === "running"}
      footer={
        <Composer
          value={wish}
          onValueChange={setWish}
          placeholder="무엇을 고칠까요?"
          maxRows={5}
          working={phase === "running" && !asks}
          onSend={send}
        />
      }
    >
      {entries.map((entry) => (
        <ChatThreadItem
          key={entry.id}
          message={entry.id}
          startsTurn={entry.kind === "user"}
        >
          {entry.kind === "run" ? (
            <div style={{ display: "grid" }}>
              <Collapsible open={phase === "running"}>
                <CollapsiblePanel>
                  <Plan
                    steps={stages.map((stage, index) => ({
                      id: \`\${index}\`,
                      text:
                        [
                          "할인을 반올림하는 곳 찾기",
                          "숙박 전체 합계에서 한 번만 처리하기",
                          "영수증 금액으로 테스트하기",
                          "요금표와 설명 맞추기",
                        ][index] ?? "",
                      state: stateOfStage(stage),
                    }))}
                    style={{ marginBlockEnd: "var(--space-6)" }}
                  />
                </CollapsiblePanel>
              </Collapsible>
              <div style={{ display: "grid", gap: "var(--space-6)" }}>
                {steps.length > 0 && (
                  <AgentSteps
                    runningLabel="작업하는 중"
                    doneLabel={\`\${steps.length}단계를 마쳤습니다\`}
                    open={stepsAreOpen}
                    onOpenChange={setStepsAreOpen}
                    steps={steps.map((step) => ({
                      ...step,
                      text: textOf(step),
                      icon:
                        step.id in stepIcons
                          ? stepIcons[step.id as keyof typeof stepIcons]
                          : PencilLine,
                      lit: litStep === step.id,
                      ...(step.state !== "waiting" && {
                        onPlace: () => goToStep(step.id),
                      }),
                    }))}
                  />
                )}
                {asks && (
                  <Approval
                    request="price.test.ts의 테스트를 실행해도 될까요?"
                    hideReply
                    allowAlways
                    onDecide={(decision) => {
                      answer.current?.(decision !== "refused");
                      setChatIsOpen(false);
                    }}
                  >
                    <CodeCommand command={command} />
                  </Approval>
                )}
              </div>
            </div>
          ) : entry.kind === "answer" ? (
            <Message from="agent">
              <MessageContent>
                {isTested
                  ? "모두 6곳을 바꿨습니다. 3박 할인은 이제 4,441원으로 영수증과 같습니다."
                  : "모두 6곳을 바꿨습니다. 계산으로는 3박 할인이 4,441원이지만, 테스트는 실행하지 않았습니다."}
              </MessageContent>
              <ChangeList
                changes={order.flatMap((id) => {
                  const change = changes.find((each) => each.id === id);
                  return change === undefined
                    ? []
                    : {
                        id,
                        label: {
                          round: {
                            label: "한 번만 반올림",
                            reason:
                              "1박마다 따로 반올림해서 3박이면 2원이 많아졌습니다. 이제 합계에서 한 번만, 영수증처럼 버림합니다.",
                            first: "합계를 한 번만 반올림합니다.",
                            outcome:
                              "3박이 4,442원이 되어 테스트에 실패했습니다",
                            outcomeByHand:
                              "3박이 4,442원이 되어 아직 1원이 많습니다",
                            redone:
                              "함수를 따로 두지 않고 합계를 계산하는 곳에서 바로 버림합니다.",
                          },
                          check: {
                            label: "테스트의 기댓값",
                            reason:
                              "이 테스트는 잘못 계산된 결과를 맞는 금액으로 보고 있었습니다.",
                          },
                          cases: {
                            label: "1박부터 3박까지의 테스트",
                            reason:
                              "몇 박이든 영수증과 1원까지 맞는지 확인합니다.",
                            redone:
                              "오래 묵어도 어긋나지 않는지 7박도 함께 확인합니다.",
                          },
                          row: {
                            label: "할인 행",
                            reason:
                              "1박마다 붙던 할인이 없어져서 합계 위에 한 줄로 보여 줍니다.",
                            redone: "행 이름에 할인율도 넣었습니다.",
                          },
                          columns: {
                            label: "요금표의 열 너비",
                            reason:
                              "할인 열이 없어져서 남은 두 열에 맞췄습니다.",
                          },
                          note: {
                            label: "README 설명",
                            reason:
                              "1박마다 반올림한다는 설명이 그대로 남아 있었습니다.",
                          },
                        }[id].label,
                        state: change.state,
                        kind: id === "cases" ? "new" : "both",
                      };
                })}
                current={current}
                lit={lit}
                onPlace={(id) => {
                  setChatIsOpen(false);
                  goTo(id);
                }}
                onPoint={setLit}
                {...(!isCommitted && { onUndo: reopen })}
              />
            </Message>
          ) : entry.kind === "again" ? (
            <ActivityRow
              icon={SquareTerminal}
              state={entry.state}
              text={
                entry.isMended
                  ? entry.state === "running"
                    ? "테스트를 실행하는 중"
                    : "테스트를 실행했고 모두 통과했습니다"
                  : entry.state === "running"
                    ? "반영한 내용으로 테스트를 다시 실행하는 중"
                    : entry.failures === 0
                      ? "반영한 내용으로 테스트를 다시 실행했고 모두 통과했습니다"
                      : \`반영한 내용으로 테스트를 다시 실행했고 \${entry.failures}개가 실패했습니다\`
              }
              {...(entry.state !== "running" && {
                onPlace: () => {
                  setChatIsOpen(false);
                  showTests(entry.run);
                },
              })}
            />
          ) : entry.kind === "mend" ? (
            <ActivityRow
              icon={PencilLine}
              state={entry.state}
              text={
                entry.state === "running"
                  ? \`\${labelsOf(entry.changes)
                      .map((label) => \`‘\${label}’\`)
                      .join(", ")} 항목을 고치는 중\`
                  : \`\${labelsOf(entry.changes)
                      .map((label) => \`‘\${label}’\`)
                      .join(", ")} 항목을 고쳤습니다\`
              }
              onPlace={() => {
                setChatIsOpen(false);
                goTo(entry.changes[0]);
              }}
            />
          ) : entry.kind === "done" ? (
            <Message from="agent">
              <MessageContent>
                {taken.length === 0
                  ? "코드는 그대로입니다."
                  : left.length === 0
                    ? \`변경 \${taken.length}개를 반영했습니다.\`
                    : \`\${taken.length}개를 반영하고 \${left.length}개는 그대로 두었습니다.\`}
                {entry.mends.length > 0 &&
                  \` 제안한 대로 \${labelsOf(entry.mends)
                    .map((label) => \`‘\${label}’\`)
                    .join(", ")} 항목을 바꾸면 테스트를 통과합니다.\`}
              </MessageContent>
              {taken.length > 0 && (
                <Surface
                  outlined
                  style={{
                    display: "grid",
                    gap: "var(--space-7)",
                    padding: "var(--space-8)",
                  }}
                >
                  <DescriptionList
                    items={[
                      [
                        "파일",
                        \`\${new Set(taken.map(({ path }) => path)).size}\`,
                      ],
                      ["줄", \`+\${lines.added} −\${lines.removed}\`],
                      // Tests that ran again say so right above.
                      ...(entry.isRetested
                        ? []
                        : ([
                            [
                              "테스트",
                              isTested
                                ? \`확인 전에 \${results.length}개 모두 통과\`
                                : "실행 안 함",
                            ],
                          ] as const)),
                    ]}
                  />
                  <Textarea
                    aria-label="커밋 메시지"
                    minRows={3}
                    value={commitText}
                    onValueChange={setCommitText}
                    readOnly={isCommitted}
                  />
                  <div
                    className="ui-button-row"
                    // In two rows the solid one stands first.
                    style={{ flexWrap: "wrap-reverse" }}
                  >
                    <Button
                      tone={
                        isCommitted || entry.mends.length > 0
                          ? "quiet"
                          : "primary"
                      }
                      disabled={isCommitted || commitText.trim() === ""}
                      onClick={() => setCommitted(true)}
                    >
                      {isCommitted
                        ? "커밋했습니다"
                        : entry.mends.length > 0
                          ? "그대로 커밋"
                          : "커밋"}
                    </Button>
                    {entry.mends.length > 0 && !isCommitted && (
                      <Button
                        tone="primary"
                        onClick={() => void mend(entry.mends)}
                      >
                        고쳐 달라고 하기
                      </Button>
                    )}
                  </div>
                </Surface>
              )}
            </Message>
          ) : entry.kind === "user" || entry.kind === "agent" ? (
            <Message from={entry.kind}>
              <MessageContent>{entry.text}</MessageContent>
            </Message>
          ) : null}
        </ChatThreadItem>
      ))}
    </ChatThread>
  );

  const chatIsSeen = isPhone ? chatIsOpen : showsChat;
  const running = steps.at(-1);
  const acts = [
    {
      id: "ask",
      isDue: phase === "calm" && !chatIsSeen,
      label: "에이전트에게 부탁",
      icon: AgentIcon,
      does: showChat,
    },
    {
      id: "asks",
      isDue: asks && !chatIsSeen,
      label: "테스트를 실행하려면 허락이 필요합니다",
      icon: AgentIcon,
      does: showChat,
    },
    {
      id: "follow",
      isDue: phase === "running" && !asks && !follows,
      label: "작업 중인 곳으로",
      icon: PencilLine,
      does: () => {
        setFollows(true);
        const at = running && changeOfStep[running.id];
        if (at !== undefined) goTo(at);
      },
    },
    {
      id: "sum",
      isDue: last?.kind === "done" && !chatIsSeen,
      label: "요약 보기",
      icon: AgentIcon,
      does: showChat,
    },
  ];
  const foot = (
    <>
      <ChangeBar
        showsKeys
        title={\`제안 \${ready.length}개\`}
        places={
          isReview
            ? ready.map(({ id }) => ({
                id,
                label: {
                  round: {
                    label: "한 번만 반올림",
                    reason:
                      "1박마다 따로 반올림해서 3박이면 2원이 많아졌습니다. 이제 합계에서 한 번만, 영수증처럼 버림합니다.",
                    first: "합계를 한 번만 반올림합니다.",
                    outcome: "3박이 4,442원이 되어 테스트에 실패했습니다",
                    outcomeByHand: "3박이 4,442원이 되어 아직 1원이 많습니다",
                    redone:
                      "함수를 따로 두지 않고 합계를 계산하는 곳에서 바로 버림합니다.",
                  },
                  check: {
                    label: "테스트의 기댓값",
                    reason:
                      "이 테스트는 잘못 계산된 결과를 맞는 금액으로 보고 있었습니다.",
                  },
                  cases: {
                    label: "1박부터 3박까지의 테스트",
                    reason: "몇 박이든 영수증과 1원까지 맞는지 확인합니다.",
                    redone:
                      "오래 묵어도 어긋나지 않는지 7박도 함께 확인합니다.",
                  },
                  row: {
                    label: "할인 행",
                    reason:
                      "1박마다 붙던 할인이 없어져서 합계 위에 한 줄로 보여 줍니다.",
                    redone: "행 이름에 할인율도 넣었습니다.",
                  },
                  columns: {
                    label: "요금표의 열 너비",
                    reason: "할인 열이 없어져서 남은 두 열에 맞췄습니다.",
                  },
                  note: {
                    label: "README 설명",
                    reason:
                      "1박마다 반올림한다는 설명이 그대로 남아 있었습니다.",
                  },
                }[id].label,
              }))
            : []
        }
        working={isReview && open.length > ready.length}
        current={current}
        onCurrentChange={goTo}
        leaveAllLabel="모두 그대로 두기"
        onLeaveAll={() =>
          settle(
            ready.map(({ id }) => id),
            "left",
          )
        }
        onTakeAll={() =>
          settle(
            ready.map(({ id }) => id),
            "taken",
          )
        }
      />
      {acts.map(({ id, isDue, label, icon, does }) => (
        <ActionBar
          key={id}
          open={isDue}
          style={{ justifySelf: isPhone ? "end" : "center" }}
        >
          <Button
            tone={id === "follow" ? "secondary" : "primary"}
            leading={<Icon icon={icon} />}
            onClick={does}
          >
            {label}
          </Button>
        </ActionBar>
      ))}
    </>
  );

  const ownChanges = changes.filter((each) => each.path === path);
  const toTake = ownChanges.filter((each) => isOpen(each) && !each.working);
  const counts = countLines(codeOf(path), ownChanges);
  const name = nameOf(path);
  const showBeside = (isOn: boolean) => {
    setBeside(isOn);
    // Two versions need the room of a side column, which comes back after them.
    if (isOn) {
      room.current = { filesAreShown, side };
      if (isWide) setFilesAreShown(false);
      else setSide(undefined);
      return;
    }
    if (room.current.filesAreShown) setFilesAreShown(true);
    if (side === undefined) setSide(room.current.side);
  };
  const editor = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-4)",
          minHeight: 32,
          padding:
            "var(--space-4) var(--space-5) var(--space-4) var(--space-8)",
          borderBlockEnd: "1px solid var(--color-border)",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            gap: "var(--space-6)",
            minWidth: 0,
          }}
        >
          {showsFiles && !isPhone ? (
            <Tooltip label={path} align="start">
              <strong style={{ fontSize: "var(--text-note)" }}>{name}</strong>
            </Tooltip>
          ) : (
            <Popover open={listIsOpen} onOpenChange={setListIsOpen}>
              <PopoverTrigger
                render={
                  <Button
                    tone="plain"
                    size="compact"
                    trailing={<Icon icon={ChevronDown} size={14} />}
                    style={{ marginInlineStart: "calc(var(--space-6) * -1)" }}
                  />
                }
              >
                {name}
              </PopoverTrigger>
              <PopoverContent align="start" aria-label="파일">
                <div style={{ display: "grid", width: 272, maxHeight: 420 }}>
                  {fileList}
                </div>
              </PopoverContent>
            </Popover>
          )}
          {ownChanges.length > 0 && <LineCounts {...counts} />}
        </div>
        {isReview && toTake.length > 1 && !isPhone && (
          <Button
            tone="quiet"
            size="compact"
            onClick={() =>
              settle(
                toTake.map(({ id }) => id),
                "taken",
              )
            }
          >
            이 파일 반영
          </Button>
        )}
        {!isPhone && (
          <Toggle
            label="나란히 보기"
            tone="plain"
            size="compact"
            pressed={isBeside}
            onPressedChange={showBeside}
          >
            <Icon icon={Columns2} />
          </Toggle>
        )}
        {isPhone ? (
          <IconButton
            label="에이전트"
            size="compact"
            tone="plain"
            tooltipAlign="end"
            onClick={showChat}
          >
            <Icon icon={MessagesSquare} />
          </IconButton>
        ) : (
          <Toggle
            label="긴 줄 줄바꿈"
            tone="plain"
            size="compact"
            pressed={wraps}
            onPressedChange={setWraps}
          >
            <Icon icon={WrapText} />
          </Toggle>
        )}
      </div>
      <ScrollArea
        viewportRef={codeView}
        foot={foot}
        style={{ flex: 1, minHeight: 0 }}
      >
        <ContentTransition value={path} animateHeight={false}>
          <CodeChanges
            label={path}
            code={codeOf(path)}
            changes={ownChanges.map((change) => ({
              ...change,
              // On a phone the words need the whole width, and the run is a press away.
              step: isPhone
                ? undefined
                : numberOf(
                    stepOfChange[change.id],
                    change.working && !isReview,
                  ),
              earlier: change.earlier.map((attempt, index) => ({
                ...attempt,
                step: isPhone
                  ? undefined
                  : numberOf(index === 0 ? change.id : "again"),
              })),
            }))}
            view={isBeside ? "beside" : "stacked"}
            wrap={isPhone || wraps}
            {...(!path.endsWith(".md") && { highlight })}
            shownLines={shownLines}
            current={current}
            onCurrentChange={(id) =>
              id === undefined ? setCurrent(id) : goTo(id)
            }
            attempt={attempt}
            onAttemptChange={setAttempt}
            lit={lit}
            onPoint={setLit}
            showsKeys
            onStep={showStep}
            {...(isReview && {
              onTake: (id: string, edited?: readonly CodeEdit[]) =>
                settle([id], "taken", edited),
              onLeave: (id: string) => settle([id], "left"),
              onAskAgain: (id: string, why: string) => void askAgain(id, why),
            })}
            style={{ padding: "var(--space-4) var(--space-4) var(--space-16)" }}
          />
        </ContentTransition>
      </ScrollArea>
    </div>
  );

  const shown = runs.find(({ id }) => id === shownRun);
  const terminal = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-4)",
          padding:
            "var(--space-4) var(--space-5) var(--space-4) var(--space-8)",
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          {runs.length > 1 ? (
            <SegmentedControl
              size="compact"
              label="테스트"
              options={runs.slice(-3).map(({ id, results }) => ({
                value: \`\${id}\`,
                label: \`\${id}차 \${failuresIn(results) > 0 ? "실패" : "통과"}\`,
              }))}
              value={\`\${shownRun}\`}
              onValueChange={(id) => showTests(Number(id))}
            />
          ) : (
            <strong style={{ fontSize: "var(--text-note)" }}>테스트</strong>
          )}
        </div>
        <IconButton
          label="테스트 결과 닫기"
          size="compact"
          tone="plain"
          onClick={() => setTerminalIsOpen(false)}
        >
          <Icon icon={X} />
        </IconButton>
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        <TerminalOutput
          form="plain"
          command={command}
          output={printed}
          state={
            shown === undefined || printed.length < shown.output.length
              ? "running"
              : failuresIn(shown.results) > 0
                ? "failed"
                : "done"
          }
        />
      </div>
    </div>
  );

  const desk = (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <ResizablePanelGroup
        orientation="vertical"
        style={{ flex: 1, minHeight: 0 }}
      >
        <ResizablePanel
          minSize={160}
          style={{ position: "relative", height: "100%" }}
        >
          {editor}
        </ResizablePanel>
        <ResizableHandle disabled={isPhone && !terminalIsOpen} />
        <ResizablePanel
          defaultSize={260}
          minSize={140}
          maxSize={420}
          collapsible
          collapsed={!terminalIsOpen}
          onCollapsedChange={(isFolded) => setTerminalIsOpen(!isFolded)}
          style={{ height: "100%" }}
        >
          {terminal}
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );

  const toggleFiles = () => {
    if (isWide) setFilesAreShown(!filesAreShown);
    else setSide(side === "files" ? undefined : "files");
  };
  const toggleChat = () => setSide(showsChat ? undefined : "chat");
  // An earlier attempt is for reading, so no key decides over the one behind it.
  const decide = (state: "taken" | "left") => {
    if (isReview && current !== undefined && attempt === undefined)
      settle([current], state);
  };

  return (
    <div
      ref={box}
      style={{ height: "100dvh" }}
      onKeyDown={changeKeys({
        onNext: () => stepBy(1),
        onPrevious: () => stepBy(-1),
        onTake: () => decide("taken"),
        onLeave: () => decide("left"),
        onUndo: undo,
      })}
    >
      <Page
        style={{ "--surface-color": "var(--color-surface)" } as CSSProperties}
      >
        {!isPhone && (
          <PageHeader>
            <PageTitle title="게스트하우스 예약" />
            <PageHeaderActions>
              <IconButton label="파일" onClick={toggleFiles}>
                <Icon icon={PanelLeft} />
              </IconButton>
              <IconButton
                label="에이전트"
                tooltipAlign="end"
                onClick={toggleChat}
              >
                <Icon icon={PanelRight} />
              </IconButton>
            </PageHeaderActions>
          </PageHeader>
        )}
        {isPhone ? (
          <>
            <div style={{ flex: 1, minHeight: 0 }}>{desk}</div>
            <Drawer
              side="bottom"
              open={chatIsOpen}
              onOpenChange={setChatIsOpen}
            >
              <DrawerContent style={{ height: "88dvh" }}>
                <DrawerHeader>
                  <DrawerTitle>에이전트</DrawerTitle>
                  <DrawerClose label="닫기" />
                </DrawerHeader>
                <div
                  style={{
                    flex: 1,
                    minHeight: 0,
                    marginInline: "calc(var(--space-8) * -1)",
                  }}
                >
                  {chat}
                </div>
              </DrawerContent>
            </Drawer>
          </>
        ) : (
          <ResizablePanelGroup style={{ flex: 1, minHeight: 0 }}>
            <ResizablePanel
              defaultSize={260}
              minSize={200}
              maxSize={320}
              collapsible
              collapsed={!showsFiles}
              onCollapsedChange={(isFolded) => {
                if (isWide) setFilesAreShown(!isFolded);
                else if (isFolded && side === "files") setSide(undefined);
              }}
              style={{ height: "100%" }}
            >
              {fileList}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel minSize={420} style={{ height: "100%" }}>
              {desk}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel
              defaultSize={332}
              minSize={290}
              maxSize={460}
              collapsible
              collapsed={!showsChat}
              onCollapsedChange={(isFolded) => {
                if (isFolded && side === "chat") setSide(undefined);
              }}
              style={{ height: "100%" }}
            >
              {chat}
            </ResizablePanel>
          </ResizablePanelGroup>
        )}
      </Page>
    </div>
  );
}

export function Reviewing() {
  return <Coding reviewed />;
}`}};export{e as default};