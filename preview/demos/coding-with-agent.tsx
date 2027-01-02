import {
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
import { AgentIcon } from "../../registry/ui/agent-icons";
import { AgentSteps } from "../../registry/ui/agent-steps";
import { Approval } from "../../registry/ui/approval";
import { Button, IconButton } from "../../registry/ui/button";
import { changeKeys } from "../../registry/ui/change-in-text";
import { ChatThread, ChatThreadItem } from "../../registry/ui/chat-thread";
import { CodeCommand } from "../../registry/ui/code-block";
import {
  CodeChanges,
  type CodeEdit,
  type CodeToken,
  codeWith,
  countLines,
  editOf,
} from "../../registry/ui/code-changes";
import { Composer } from "../../registry/ui/composer";
import { ContentTransition } from "../../registry/ui/content-transition";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "../../registry/ui/drawer";
import { FileChanges } from "../../registry/ui/file-changes";
import { Icon } from "../../registry/ui/icon";
import { Message, MessageContent } from "../../registry/ui/message";
import { DescriptionList } from "../../registry/ui/metadata";
import { Page } from "../../registry/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "../../registry/ui/page-header";
import { Plan } from "../../registry/ui/plan";
import { ChangeList, ChangeSummary } from "../../registry/ui/proposed-change";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "../../registry/ui/resizable";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Surface } from "../../registry/ui/surface";
import { Tabs, TabsList, TabsPanel, TabsTab } from "../../registry/ui/tabs";
import { TerminalOutput } from "../../registry/ui/terminal";
import { Textarea } from "../../registry/ui/textarea";
import { Toggle } from "../../registry/ui/toggle";
import {
  defineTexts,
  type DemoMeta,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: {
    ja: "エージェントとコードを修正",
    zh: "协作改代码",
    en: "Coding with an agent",
  },
  group: "screens",
  topic: "app",
};

export const texts = defineTexts({
  ja: {
    example: "割引の計算を直してコミットする",
    project: "宿泊予約サイト",
    wish: "3泊の会員割引が、フロントの領収書より2円多くなっています。¥4,443ではなく¥4,441になるように直してください。",
    plan: [
      "端数を処理している箇所を探す",
      "滞在の合計で1回だけ端数を処理する",
      "領収書の金額でテストする",
      "料金表と説明をそろえる",
    ],
    steps: {
      read: "price.ts を読みました",
      find: "「discount」を検索し、4つのファイルで見つけました",
      round: "price.ts の端数処理を直しました",
      check: "テストの期待値を領収書の金額にしました",
      fail: "テストを実行し、1件失敗しました",
      again: "price.ts を切り捨てに直しました",
      cases: "1泊から3泊までのテストを追加しました",
      pass: "テストを実行し、すべて成功しました",
      row: "料金表に割引の行を追加しました",
      columns: "料金表の列を2つに戻しました",
      note: "README の説明を直しました",
    },
    doing: {
      read: "price.ts を読んでいます",
      find: "「discount」を検索しています",
      round: "price.ts を直しています",
      check: "テストの期待値を直しています",
      fail: "テストを実行しています",
      again: "price.ts をもう一度直しています",
      cases: "テストを追加しています",
      pass: "テストを実行しています",
      row: "料金表を直しています",
      columns: "料金表の列を直しています",
      note: "README を直しています",
    },
    byHand: {
      fail: "手計算で確かめると、まだ1円多くなります",
      pass: "手計算で、領収書の金額と一致しました",
    },
    running: "作業しています",
    ran: (count: number) => `${count}個の手順を完了しました`,
    step: (step: number) => `手順${step}`,
    changes: {
      round: {
        label: "端数処理を1回にまとめる",
        reason:
          "1泊ごとに四捨五入していたため、3泊で2円多くなっていました。合計に対して1回だけ、領収書と同じく切り捨てます。",
        first: "合計に対して1回だけ四捨五入します。",
        failed:
          "合計に対して1回だけ四捨五入する案です。3泊で¥4,442になり、テストに失敗しました。",
        redone: "関数を分けず、合計の計算と同じ場所で切り捨てます。",
      },
      check: {
        label: "テストの期待値",
        reason:
          "このテストは、誤った計算の結果をそのまま正しい金額としていました。",
      },
      cases: {
        label: "1泊から3泊までのテスト",
        reason: "泊数が変わっても、領収書と1円単位で一致することを確かめます。",
        redone: "長い滞在でもずれないことを、7泊の場合も加えて確かめます。",
      },
      row: {
        label: "割引の行",
        reason: "1泊ごとの割引はなくなったので、合計の上に1行で表示します。",
        redone: "割引率も、行の名前に入れました。",
      },
      columns: {
        label: "料金表の列の幅",
        reason: "割引の列がなくなったので、残りの2列に合わせました。",
      },
      note: {
        label: "README の説明",
        reason: "1泊ごとに端数を処理する、と書かれたままになっていました。",
      },
    },
    leave: "price.test.ts のテストを実行してもよいですか？",
    leaveName: "変更するもの",
    leaveValue: "なし",
    answer:
      "6件の変更ができました。3泊の割引は¥4,441になり、領収書と一致します。最初は四捨五入にしてテストに失敗したため、切り捨てに直しました。",
    answerByHand:
      "6件の変更ができました。3泊の割引は¥4,441になる計算ですが、テストは実行していません。",
    chat: "エージェント",
    askAgent: "エージェントに頼む",
    placeholder: "直したいことを入力",
    onlyHere:
      "変更を1件選び、「別の案を頼む」から伝えると、そこだけを直します。",
    asked: (label: string, why: string) => `${label}：${why}`,
    redone: "直しました。コードで確かめてください。",
    files: "ファイル",
    changed: "変更",
    all: "すべて",
    nothing: "変更はまだありません",
    beside: "左右に並べる",
    wrap: "長い行を折り返す",
    takeFile: "このファイルを反映",
    follow: "作業中の箇所へ",
    needsLeave: "テストの実行に許可が必要です",
    open: (count: number) => `提案 ${count}件`,
    leaveAll: "すべて元のまま",
    toSummary: "まとめを見る",
    terminal: "テスト",
    closeTerminal: "テストの結果を閉じる",
    runs: (run: number, isFailed: boolean) =>
      `${run}回目 ${isFailed ? "失敗" : "成功"}`,
    done: (taken: number, left: number) =>
      left === 0
        ? `${taken}件の変更を反映しました。`
        : `${taken}件を反映し、${left}件は元のままです。`,
    unchanged: "コードは元のままです。",
    filesName: "ファイル",
    linesName: "行",
    testsName: "テスト",
    tests: (all: number, failed: number) =>
      failed === 0 ? `${all}件すべて成功` : `${all}件中${failed}件が失敗`,
    untested: "未実行",
    message: "コミットメッセージ",
    commitText:
      "会員割引の端数処理を1回にまとめる\n\n1泊ごとの四捨五入をやめ、滞在の合計から1回だけ切り捨てる。",
    commit: "コミット",
    committed: "コミットしました",
    close: "閉じる",
  },
  zh: {
    example: "修好折扣计算并提交",
    project: "民宿预订网站",
    wish: "住 3 晚时，会员折扣比前台收据多 2 分钱。应该是 ¥44.41，现在是 ¥44.43，请修一下。",
    plan: [
      "找到处理小数的地方",
      "只在合计上取整一次",
      "用收据上的金额测试",
      "同步价格表和说明",
    ],
    steps: {
      read: "读完 price.ts",
      find: "搜索“discount”，在 4 个文件中找到",
      round: "改了 price.ts 的取整方式",
      check: "把测试的预期值改为收据金额",
      fail: "运行测试，1 项失败",
      again: "把 price.ts 改为向下取整",
      cases: "补充住 1 至 3 晚的测试",
      pass: "运行测试，全部通过",
      row: "在价格表里加了折扣行",
      columns: "把价格表改回两列",
      note: "更新了 README 的说明",
    },
    doing: {
      read: "正在读 price.ts",
      find: "正在搜索“discount”",
      round: "正在修改 price.ts",
      check: "正在修改测试的预期值",
      fail: "正在运行测试",
      again: "正在再次修改 price.ts",
      cases: "正在补充测试",
      pass: "正在运行测试",
      row: "正在修改价格表",
      columns: "正在调整价格表的列",
      note: "正在更新 README",
    },
    byHand: {
      fail: "手动核算后，仍然多 1 分钱",
      pass: "手动核算，与收据金额一致",
    },
    running: "正在处理",
    ran: (count: number) => `已完成 ${count} 个步骤`,
    step: (step: number) => `步骤 ${step}`,
    changes: {
      round: {
        label: "只取整一次",
        reason:
          "原来每晚各自四舍五入，住 3 晚就多了 2 分钱。现在只对合计取整一次，并和收据一样舍去零头。",
        first: "只对合计四舍五入一次。",
        failed: "这一版对合计四舍五入，住 3 晚得到 ¥44.42，测试没有通过。",
        redone: "不再单独写函数，直接在计算合计的地方取整。",
      },
      check: {
        label: "测试的预期值",
        reason: "这项测试原来把算错的结果当成了正确金额。",
      },
      cases: {
        label: "住 1 至 3 晚的测试",
        reason: "确认不管住几晚，金额都和收据分毫不差。",
        redone: "加上住 7 晚的情况，确认住得久也不会有偏差。",
      },
      row: {
        label: "折扣行",
        reason: "已经没有每晚的折扣，改为在合计上方用一行显示。",
        redone: "行名里也写上了折扣比例。",
      },
      columns: {
        label: "价格表的列宽",
        reason: "折扣列已经去掉，改为适合剩下的两列。",
      },
      note: {
        label: "README 的说明",
        reason: "这里还写着每晚各自取整。",
      },
    },
    leave: "可以运行 price.test.ts 里的测试吗？",
    leaveName: "会改动的内容",
    leaveValue: "无",
    answer:
      "共有 6 处修改。住 3 晚的折扣现在是 ¥44.41，与收据一致。第一版用了四舍五入，测试没有通过，所以改为舍去零头。",
    answerByHand:
      "共有 6 处修改。按计算，住 3 晚的折扣是 ¥44.41，但还没有运行测试。",
    chat: "智能体",
    askAgent: "让智能体修改",
    placeholder: "想改什么？",
    onlyHere: "选中一处修改，点“换一种写法”告诉我，我就只改那里。",
    asked: (label: string, why: string) => `${label}：${why}`,
    redone: "改好了，请在代码里看看。",
    files: "文件",
    changed: "有修改",
    all: "全部",
    nothing: "还没有修改",
    beside: "左右对照",
    wrap: "长行自动换行",
    takeFile: "采纳此文件",
    follow: "回到正在改的地方",
    needsLeave: "运行测试需要你的许可",
    open: (count: number) => `${count} 条建议`,
    leaveAll: "全部保留原样",
    toSummary: "查看汇总",
    terminal: "测试",
    closeTerminal: "关闭测试结果",
    runs: (run: number, isFailed: boolean) =>
      `第 ${run} 次 ${isFailed ? "失败" : "通过"}`,
    done: (taken: number, left: number) =>
      left === 0
        ? `已采纳 ${taken} 处修改。`
        : `已采纳 ${taken} 处，${left} 处保留原样。`,
    unchanged: "代码保持原样。",
    filesName: "文件",
    linesName: "行",
    testsName: "测试",
    tests: (all: number, failed: number) =>
      failed === 0 ? `${all} 项全部通过` : `${all} 项中有 ${failed} 项失败`,
    untested: "未运行",
    message: "提交说明",
    commitText:
      "会员折扣只取整一次\n\n不再按每晚四舍五入，改为对整段入住的合计舍去零头。",
    commit: "提交",
    committed: "已提交",
    close: "关闭",
  },
  en: {
    example: "Fix a discount and commit it",
    project: "Guesthouse booking",
    wish: "On a 3-night stay, the member discount is 2 cents more than on the front desk receipt. It should be $44.41, not $44.43. Please fix it.",
    plan: [
      "Find where the discount is rounded",
      "Round once, for the whole stay",
      "Test it with the amounts on the receipt",
      "Update the price table and the docs",
    ],
    steps: {
      read: "Read price.ts",
      find: "Searched for “discount” and found it in 4 files",
      round: "Changed the rounding in price.ts",
      check: "Set the expected amount to the one on the receipt",
      fail: "Ran the tests, 1 failed",
      again: "Changed price.ts to round down",
      cases: "Added a test for 1 to 3 nights",
      pass: "Ran the tests, all passed",
      row: "Added a discount row to the price table",
      columns: "Set the price table back to two columns",
      note: "Updated the README",
    },
    doing: {
      read: "Reading price.ts",
      find: "Searching for “discount”",
      round: "Editing price.ts",
      check: "Editing the expected amount",
      fail: "Running the tests",
      again: "Editing price.ts again",
      cases: "Adding a test",
      pass: "Running the tests",
      row: "Editing the price table",
      columns: "Editing the columns of the price table",
      note: "Editing the README",
    },
    byHand: {
      fail: "Worked it out by hand, still 1 cent too much",
      pass: "Worked it out by hand, same as the receipt",
    },
    running: "Working on it",
    ran: (count: number) => `Finished ${count} steps`,
    step: (step: number) => `Step ${step}`,
    changes: {
      round: {
        label: "Round once",
        reason:
          "Each night was rounded on its own, which added up to 2 cents too much. Now the total is rounded once, and down, as on the receipt.",
        first: "Rounds the total once, to the nearest cent.",
        failed:
          "This version rounds the total to the nearest cent. That gives $44.42 for 3 nights, and the test failed.",
        redone:
          "Rounds down right where the total is worked out, without a function of its own.",
      },
      check: {
        label: "Expected amount",
        reason: "This test took the wrong result for the right amount.",
      },
      cases: {
        label: "Test for 1 to 3 nights",
        reason:
          "Makes sure the discount matches the receipt to the cent, however many nights.",
        redone: "Also covers 7 nights, so longer stays are checked too.",
      },
      row: {
        label: "Discount row",
        reason:
          "There is no discount per night any more, so it gets one row above the total.",
        redone: "The row now says how many percent it is.",
      },
      columns: {
        label: "Column widths",
        reason:
          "The discount column is gone, so this fits the two that are left.",
      },
      note: {
        label: "README",
        reason: "It still said that every night is rounded on its own.",
      },
    },
    leave: "May I run the tests in price.test.ts?",
    leaveName: "What it changes",
    leaveValue: "Nothing",
    answer:
      "There are 6 changes. The discount for 3 nights is now $44.41, the same as on the receipt. My first version rounded to the nearest cent and failed the test, so now it rounds down.",
    answerByHand:
      "There are 6 changes. By my calculation the discount for 3 nights is now $44.41, but I haven’t run the tests.",
    chat: "Agent",
    askAgent: "Ask the agent",
    placeholder: "What should change?",
    onlyHere:
      "Pick a change and choose “Ask for another version”, and I’ll redo just that one.",
    asked: (label: string, why: string) => `${label}: ${why}`,
    redone: "Done. Have a look at it in the code.",
    files: "Files",
    changed: "Changed",
    all: "All",
    nothing: "No changes yet",
    beside: "Show side by side",
    wrap: "Wrap long lines",
    takeFile: "Accept file",
    follow: "Go to current edit",
    needsLeave: "The agent needs your OK to run the tests",
    open: (count: number) =>
      count === 1 ? "1 suggestion" : `${count} suggestions`,
    leaveAll: "Keep all as is",
    toSummary: "Show summary",
    terminal: "Tests",
    closeTerminal: "Close test results",
    runs: (run: number, isFailed: boolean) =>
      `Run ${run} ${isFailed ? "failed" : "passed"}`,
    done: (taken: number, left: number) =>
      left === 0
        ? `${taken} ${taken === 1 ? "change" : "changes"} made.`
        : `${taken} ${taken === 1 ? "change" : "changes"} made, ${left} left as it was.`,
    unchanged: "The code is as it was.",
    filesName: "Files",
    linesName: "Lines",
    testsName: "Tests",
    tests: (all: number, failed: number) =>
      failed === 0 ? `All ${all} passed` : `${failed} of ${all} failed`,
    untested: "Not run",
    message: "Commit message",
    commitText:
      "Round the member discount once\n\nRound the total of the stay down instead of rounding every night.",
    commit: "Commit",
    committed: "Committed",
    close: "Close",
  },
});

const files: Readonly<Record<string, string>> = {
  "README.md": `# Guesthouse booking

Rooms, dates and prices for the booking page.

## Prices

All amounts are whole numbers in the smallest unit of the currency.
Members get 15% off. The discount is rounded for every night.

## Tests

    bun test
`,
  "package.json": `{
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
`,
  "src/booking-page.tsx": `import { useState } from "react";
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
`,
  "src/dates.ts": `const day = 24 * 60 * 60 * 1000;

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
`,
  "src/price-summary.css": `.price-summary {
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
`,
  "src/price-summary.tsx": `import { formatDate, formatPrice } from "./format";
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
`,
  "src/price.test.ts": `import { expect, test } from "bun:test";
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
`,
  "src/price.ts": `import { eachNight, isWeekend } from "./dates";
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
`,
  "src/rates.ts": `interface Rate {
  readonly weekday: number;
  readonly weekend: number;
}

export const rates: Readonly<Record<string, Rate>> = {
  garden: { weekday: 9870, weekend: 12400 },
  river: { weekday: 11200, weekend: 14300 },
  attic: { weekday: 7600, weekend: 9100 },
};
`,
};

const codeOf = (path: string) => files[path] ?? "";

const oldPrice = `export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => {
    const amount = rateOn(date, stay.room);
    const discount = stay.isMember
      ? Math.round((amount * memberPercent) / 100)
      : 0;
    return { date, amount, discount };
  });
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = sum(nights.map(({ discount }) => discount));
`;

const priceWith = (
  helper: string,
  discount: string,
) => `${helper}export function priceOf(stay: Stay): Price {
  const nights = eachNight(stay.from, stay.to).map((date) => ({
    date,
    amount: rateOn(date, stay.room),
  }));
  const subtotal = sum(nights.map(({ amount }) => amount));
  const discount = ${discount};
`;

const discountWith = (round: string) => `const discountOn = (amount: number) =>
  Math.${round}((amount * memberPercent) / 100);

`;

const casesWith = (
  last: string,
) => `test("rounds the discount once, however long the stay", () => {
  const discountUntil = (to: string) => priceOf({ ...member, to }).discount;
  expect(discountUntil("2027-03-09")).toBe(1480);
  expect(discountUntil("2027-03-10")).toBe(2961);
  expect(discountUntil("2027-03-11")).toBe(4441);
${last}});

`;

const oldNight = `          <dd>{discount > 0 && formatPrice(-discount)}</dd>
`;

const rowWith = (name: string) => `      {price.discount > 0 && (
        <div className="price-summary__row">
          <dt>${name}</dt>
          <dd>{formatPrice(-price.discount)}</dd>
        </div>
      )}
      <div className="price-summary__row price-summary__total">
`;

const edits = (
  path: string,
  ...replaced: readonly (readonly [old: string, next: string])[]
): readonly CodeEdit[] =>
  replaced.flatMap(([old, next]) => editOf(codeOf(path), old, next) ?? []);

const nightField = `  readonly date: string;
  readonly amount: number;
  readonly discount: number;
`;
const shorterField = `  readonly date: string;
  readonly amount: number;
`;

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

const lastTest = `test("keeps half of it in the last week", () => {
`;
const lastRow = `      <div className="price-summary__row price-summary__total">
`;
const nightsOf = (names: string) =>
  `      {price.nights.map(({ ${names} }) => (\n`;
const oldNights = `${nightsOf("date, amount, discount")}        <div key={date} className="price-summary__row">
          <dt>{formatDate(date)}</dt>
          <dd>{formatPrice(amount)}</dd>
${oldNight}`;
const newNights = oldNights
  .replace(oldNight, "")
  .replace("date, amount, discount", "date, amount");

const sevenNights = `  expect(discountUntil("2027-03-15")).toBe(11503);
`;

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
          `stay.isMember
    ? Math.floor((subtotal * memberPercent) / 100)
    : 0`,
        ),
      ],
      [nightField, shorterField],
    ),
  },
  check: {
    path: "src/price.test.ts",
    edits: edits("src/price.test.ts", [
      "  expect(priceOf(member).discount).toBe(4443);\n",
      "  expect(priceOf(member).discount).toBe(4441);\n",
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
      "  grid-template-columns: 1fr 6rem 5rem;\n",
      "  grid-template-columns: 1fr 6rem;\n",
    ]),
  },
  note: {
    path: "README.md",
    edits: edits("README.md", [
      "Members get 15% off. The discount is rounded for every night.\n",
      "Members get 15% off. The discount of a stay is rounded down once.\n",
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
  readonly durationMs?: number;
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

const outputs = {
  fail: `bun test v1.5.0

src/price.test.ts:
✓ adds up the nights [0.38ms]
11 | test("gives members 15% off", () => {
12 |   expect(priceOf(member).discount).toBe(4441);
                                        ^
error: expect(received).toBe(expected)

Expected: 4441
Received: 4442

✗ gives members 15% off [0.61ms]
✓ keeps half of it in the last week [0.07ms]

 2 pass
 1 fail
Ran 3 tests across 1 file. [14.00ms]
`,
  pass: `bun test v1.5.0

src/price.test.ts:
✓ adds up the nights [0.36ms]
✓ gives members 15% off [0.09ms]
✓ rounds the discount once, however long the stay [0.11ms]
✓ keeps half of it in the last week [0.05ms]

 4 pass
 0 fail
Ran 4 tests across 1 file. [13.00ms]
`,
} as const;

type TestRun = keyof typeof outputs;

const grammar =
  /(\/\/.*|\/\*.*?\*\/|^#.*)|("(?:[^"\\]|\\.)*")|\b(import|from|export|const|let|return|function|interface|type|readonly|if|for|throw|new|true|false)\b|\b(\d+(?:\.\d+)?(?:rem|px)?)\b|(<\/?[A-Za-z][\w.]*|^\.[\w-]+|^ {2}[a-z-]+(?=:))/g;
const kinds = ["comment", "string", "keyword", "constant", "name"] as const;

// Enough for a few files. An app takes the highlighter it has.
const highlight = (code: string): readonly (readonly CodeToken[])[] =>
  code.split("\n").map((line) => {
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
  readonly state: "open" | "taken" | "left";
  readonly working: boolean;
  readonly earlier: readonly {
    readonly edits: readonly CodeEdit[];
    readonly reason: string;
  }[];
}

type Entry = { readonly id: string } & (
  | { readonly kind: "user" | "agent"; readonly text: string }
  | { readonly kind: "run" | "answer" | "done" }
);

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
const isOpen = ({ state }: Change) => state === "open";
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

function Coding() {
  const t = useTexts(texts);
  const box = useRef<HTMLDivElement>(null);
  const width = useWidth(box);
  const isPhone = width < 720;
  const isWide = width >= 1020;

  const [changes, setChanges] = useState<readonly Change[]>([]);
  const [past, setPast] = useState<readonly (readonly Change[])[]>([]);
  const [current, setCurrent] = useState<string>();
  const [lit, setLit] = useState<string>();
  const [steps, setSteps] = useState<readonly RunStep[]>([]);
  const [litStep, setLitStep] = useState<StepId>();
  const [stepsAreOpen, setStepsAreOpen] = useState(true);
  const [entries, setEntries] = useState<readonly Entry[]>([]);
  const [wish, setWish] = useState(t.wish);
  const [phase, setPhase] = useState<"calm" | "running" | "review">("calm");
  const [asks, setAsks] = useState(false);
  const [isTested, setTested] = useState(true);

  const [path, setPath] = useState("src/price.ts");
  const [opened, setOpened] = useState<readonly string[]>(["src/price.ts"]);
  const [shownLines, setShownLines] = useState<LineRange>();
  const [follows, setFollows] = useState(true);
  const [list, setList] = useState<"changed" | "all">("all");
  const [isBeside, setBeside] = useState(false);
  const [wraps, setWraps] = useState<boolean>();

  const [side, setSide] = useState<"files" | "chat" | undefined>("chat");
  const [filesAreShown, setFilesAreShown] = useState(true);
  const [drawer, setDrawer] = useState<"files" | "chat">();
  const [runs, setRuns] = useState<readonly TestRun[]>([]);
  const [shownRun, setShownRun] = useState<TestRun>("fail");
  const [printed, setPrinted] = useState("");
  const [terminalIsOpen, setTerminalIsOpen] = useState(false);

  const [commitText, setCommitText] = useState(t.commitText);
  const [isCommitted, setCommitted] = useState(false);

  const now = useRef({ changes, follows });
  useEffect(() => {
    now.current = { changes, follows };
  }, [changes, follows]);
  const answer = useRef<(isAllowed: boolean) => void>(undefined);

  const showsFiles = isWide ? filesAreShown : side === "files";
  const showsChat = isWide ? side !== undefined : side === "chat";
  const open = changes.filter(isOpen);
  const ready = open
    .filter(({ working }) => !working)
    .toSorted((one, other) => order.indexOf(one.id) - order.indexOf(other.id));
  const isReview = phase === "review";

  const say = (entry: Entry) => setEntries((all) => [...all, entry]);
  const put = (id: ChangeId, next: Partial<Change>) =>
    setChanges((all) =>
      all.map((each) => (each.id === id ? { ...each, ...next } : each)),
    );

  const openFile = (next: string) => {
    setPath(next);
    setOpened((all) => (all.includes(next) ? all : [...all, next]));
  };
  // To where the agent is at work, as long as one has not gone one's own way.
  const followTo = (next: string, id?: ChangeId, lines?: LineRange) => {
    if (!now.current.follows) return;
    openFile(next);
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
          ? {
              ...each,
              state: id === "fail" ? "failed" : "done",
              durationMs: Date.now() - begun,
            }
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
          : [...old.earlier, { edits: old.edits, reason: old.reason }],
      ...whole,
    };
    setList("changed");
    followTo(at, id);
    for (const [place, edit] of whole.edits.entries()) {
      const lines = edit.add.split("\n").slice(0, -1);
      for (const count of old === undefined ? lines.keys() : [lines.length]) {
        const edits = whole.edits.flatMap((each, index) =>
          index < place
            ? each
            : index === place
              ? { ...each, add: `${lines.slice(0, count + 1).join("\n")}\n` }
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

  const test = async (run: TestRun) => {
    setRuns((all) => [...all, run]);
    setShownRun(run);
    setPrinted("");
    setTerminalIsOpen(true);
    const lines = outputs[run].split("\n");
    for (const count of lines.keys()) {
      setPrinted(lines.slice(0, count + 1).join("\n"));
      await wait(70);
    }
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
        reason: t.changes.round.first,
      }),
    );
    await work("check", 900, () =>
      write("check", {
        edits: planned.check.edits,
        reason: t.changes.check.reason,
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
    await work("fail", 1500, isAllowed ? () => test("fail") : undefined);
    await work("again", 2300, async () => {
      await wait(900);
      put("round", { reason: t.changes.round.failed });
      now.current = {
        ...now.current,
        changes: now.current.changes.map((each) =>
          each.id === "round"
            ? { ...each, reason: t.changes.round.failed }
            : each,
        ),
      };
      return write("round", {
        edits: planned.round.edits,
        reason: t.changes.round.reason,
      });
    });
    await work("cases", 1200, () =>
      write("cases", {
        edits: planned.cases.edits,
        reason: t.changes.cases.reason,
      }),
    );
    await work("pass", 1300, isAllowed ? () => test("pass") : undefined);
    await wait(1200);
    setTerminalIsOpen(false);
    for (const id of ["row", "columns", "note"] as const)
      await work(id, 900, () =>
        write(id, { edits: planned[id].edits, reason: t.changes[id].reason }),
      );
    setPhase("review");
    setStepsAreOpen(false);
    setShownLines(undefined);
    say({ id: "answer", kind: "answer" });
    openFile("src/price.ts");
    setCurrent("round");
  };

  const goTo = (id: string | undefined, all = changes) => {
    const change = all.find((each) => each.id === id);
    setCurrent(id);
    setShownLines(undefined);
    setLitStep(undefined);
    if (change !== undefined) openFile(change.path);
  };
  const settle = (
    ids: readonly string[],
    state: "taken" | "left",
    edited?: readonly CodeEdit[],
  ) => {
    setPast([...past, changes]);
    setChanges(
      changes.map((each) =>
        ids.includes(each.id)
          ? { ...each, state, edits: edited ?? each.edits }
          : each,
      ),
    );
    const at = ready.findIndex(({ id }) => id === current);
    const left = [...ready.slice(at + 1), ...ready.slice(0, at + 1)].filter(
      ({ id }) => !ids.includes(id),
    );
    goTo(left[0]?.id);
    if (left.length === 0 && open.every(({ working }) => !working))
      setEntries((all) => [
        ...all.filter(({ kind }) => kind !== "done"),
        { id: crypto.randomUUID(), kind: "done" },
      ]);
  };
  const reopen = (id: string) => {
    setPast([...past, changes]);
    setChanges(
      changes.map((each) =>
        each.id === id ? { ...each, state: "open" } : each,
      ),
    );
    setEntries((all) => all.filter(({ kind }) => kind !== "done"));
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
    setEntries((all) => all.filter(({ kind }) => kind !== "done"));
    goTo(back?.id, before);
  };
  const stepBy = (by: 1 | -1) => {
    const at = ready.findIndex(({ id }) => id === current);
    const from = at === -1 && by === -1 ? 0 : at;
    goTo(ready[(from + by + ready.length) % ready.length]?.id);
  };

  const askAgain = async (id: string, why: string) => {
    const change = changes.find((each) => each.id === id);
    if (change === undefined) return;
    const own = t.changes[change.id];
    say({
      id: crypto.randomUUID(),
      kind: "user",
      text: t.asked(own.label, why),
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
    say({ id: crypto.randomUUID(), kind: "agent", text: t.redone });
  };

  const send = (text: string) => {
    setWish("");
    say({ id: crypto.randomUUID(), kind: "user", text });
    if (phase === "calm") {
      if (isPhone) setDrawer(undefined);
      void run();
    } else say({ id: crypto.randomUUID(), kind: "agent", text: t.onlyHere });
  };

  const showTests = (which: TestRun) => {
    setShownRun(which);
    setPrinted(outputs[which]);
    setTerminalIsOpen(true);
  };
  const goToStep = (id: StepId) => {
    setFollows(false);
    setDrawer(undefined);
    if (id === "fail" || id === "pass") {
      if (runs.includes(id)) showTests(id);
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
      openFile(at);
      setShownLines(linesOf(at, text));
    }
    setLitStep(id);
  };
  const numberOf = (id: StepId, isLast = false) => {
    const at = steps.findIndex((each) => each.id === id);
    return t.step(at === -1 || isLast ? steps.length : at + 1);
  };
  const showStep = (id: string, attempt: number) => {
    const isFirst = id === "round" && attempt === 0;
    const step = isFirst ? "round" : stepOfChange[id as ChangeId];
    setStepsAreOpen(true);
    setLitStep(step);
    if (isPhone) setDrawer("chat");
    else setSide("chat");
  };

  const textOf = ({ id, state }: RunStep) =>
    state === "waiting"
      ? t.needsLeave
      : state === "running"
        ? t.doing[id]
        : !isTested && (id === "fail" || id === "pass")
          ? t.byHand[id]
          : t.steps[id];
  const stateOfStage = (stage: readonly StepId[]) => {
    const own = steps.filter(({ id }) => stage.includes(id));
    if (own.length === 0) return "waiting";
    return own.length === stage.length &&
      own.every(({ state }) => state === "done" || state === "failed")
      ? "done"
      : "running";
  };

  const taken = changes.filter(({ state }) => state === "taken");
  const left = changes.filter(({ state }) => state === "left");
  const finalOf = (at: string) =>
    codeWith(
      codeOf(at),
      changes.filter((each) => each.path === at),
    );
  const isRight = finalOf("src/price.ts").includes("Math.floor((");
  const has = (id: ChangeId) => taken.some((each) => each.id === id);
  const testCount = has("cases") ? 4 : 3;
  const failures =
    (isRight === has("check") ? 0 : 1) + (has("cases") && !isRight ? 1 : 0);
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
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ padding: "var(--space-5) var(--space-5) var(--space-3)" }}>
        <SegmentedControl
          fill
          size="compact"
          label={t.files}
          options={[
            { value: "changed", label: t.changed },
            { value: "all", label: t.all },
          ]}
          value={list}
          onValueChange={setList}
        />
      </div>
      <ScrollArea style={{ flex: 1, minHeight: 0 }}>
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
            {t.nothing}
          </p>
        ) : (
          <FileChanges
            form="plain"
            title={t.files}
            files={list === "changed" ? changedFiles : allFiles}
            current={path}
            onOpenFile={(file) => {
              setFollows(false);
              setDrawer(undefined);
              setCurrent(undefined);
              setShownLines(undefined);
              openFile(file.path);
            }}
            style={{ padding: "0 var(--space-4) var(--space-8)" }}
          />
        )}
      </ScrollArea>
    </div>
  );

  const chat = (
    <ChatThread
      label={t.chat}
      openAt="end"
      style={{ height: "100%" }}
      streaming={phase === "running"}
      footer={
        <Composer
          value={wish}
          onValueChange={setWish}
          placeholder={t.placeholder}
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
            <div style={{ display: "grid", gap: "var(--space-6)" }}>
              <Plan
                open={phase === "running"}
                steps={stages.map((stage, index) => ({
                  id: `${index}`,
                  text: t.plan[index] ?? "",
                  state: stateOfStage(stage),
                }))}
              />
              {steps.length > 0 && (
                <AgentSteps
                  runningLabel={t.running}
                  doneLabel={t.ran(steps.length)}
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
                  request={t.leave}
                  hideReply
                  allowAlways
                  facts={[[t.leaveName, t.leaveValue]]}
                  onDecide={(decision) => {
                    answer.current?.(decision !== "refused");
                    if (isPhone) setDrawer(undefined);
                  }}
                >
                  <CodeCommand command={command} />
                </Approval>
              )}
            </div>
          ) : entry.kind === "answer" ? (
            <Message from="agent">
              <MessageContent>
                {isTested ? t.answer : t.answerByHand}
              </MessageContent>
              <ChangeList
                changes={order.flatMap((id) => {
                  const change = changes.find((each) => each.id === id);
                  return change === undefined
                    ? []
                    : {
                        id,
                        label: t.changes[id].label,
                        state: change.state,
                        kind: id === "cases" ? "new" : "both",
                      };
                })}
                current={current}
                lit={lit}
                onPlace={(id) => {
                  setDrawer(undefined);
                  goTo(id);
                }}
                onPoint={setLit}
                {...(!isCommitted && { onUndo: reopen })}
              />
            </Message>
          ) : entry.kind === "done" ? (
            <Message from="agent">
              <MessageContent>
                {taken.length === 0
                  ? t.unchanged
                  : t.done(taken.length, left.length)}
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
                        t.filesName,
                        `${new Set(taken.map(({ path }) => path)).size}`,
                      ],
                      [t.linesName, `+${lines.added} −${lines.removed}`],
                      [
                        t.testsName,
                        isTested ? t.tests(testCount, failures) : t.untested,
                      ],
                    ]}
                  />
                  <Textarea
                    aria-label={t.message}
                    minRows={3}
                    value={commitText}
                    onValueChange={setCommitText}
                    readOnly={isCommitted}
                  />
                  <Button
                    tone={isCommitted ? "quiet" : "primary"}
                    disabled={isCommitted || commitText.trim() === ""}
                    onClick={() => setCommitted(true)}
                  >
                    {isCommitted ? t.committed : t.commit}
                  </Button>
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

  const chatIsSeen = isPhone ? drawer === "chat" : showsChat;
  const showChat = () => (isPhone ? setDrawer("chat") : setSide("chat"));
  const running = steps.at(-1);
  const isDeciding = isReview && ready.length > 0;
  const nextAct =
    phase === "calm" && !chatIsSeen
      ? { id: "ask", label: t.askAgent, icon: AgentIcon, does: showChat }
      : asks && !chatIsSeen
        ? { id: "asks", label: t.needsLeave, icon: AgentIcon, does: showChat }
        : phase === "running" && !asks && !follows
          ? {
              id: "follow",
              label: t.follow,
              icon: PencilLine,
              does: () => {
                setFollows(true);
                const at = running && changeOfStep[running.id];
                if (at !== undefined) goTo(at);
              },
            }
          : isReview && !isDeciding && !chatIsSeen
            ? { id: "sum", label: t.toSummary, icon: AgentIcon, does: showChat }
            : undefined;

  const ownChanges = changes.filter((each) => each.path === path);
  const toTake = ownChanges.filter((each) => isOpen(each) && !each.working);
  const editor = (
    <Tabs
      value={path}
      onValueChange={(next) => {
        setFollows(false);
        setCurrent(undefined);
        setShownLines(undefined);
        setPath(next);
      }}
      style={{ display: "flex", flexDirection: "column", height: "100%" }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--space-4)",
          padding: "var(--space-4) var(--space-5)",
          borderBlockEnd: "1px solid var(--color-border)",
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <TabsList label={t.files} size="compact" widths="own">
            {opened.map((at) => (
              <TabsTab key={at} value={at}>
                {nameOf(at)}
              </TabsTab>
            ))}
          </TabsList>
        </div>
        {isReview && toTake.length > 0 && !isPhone && (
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
            {t.takeFile}
          </Button>
        )}
        {!isPhone && (
          <Toggle
            label={t.beside}
            tone="plain"
            size="compact"
            pressed={isBeside}
            onPressedChange={(isOn) => {
              setBeside(isOn);
              // Two versions need the room of a side column.
              if (isWide) setFilesAreShown(!isOn);
              else if (isOn) setSide(undefined);
            }}
          >
            <Icon icon={Columns2} />
          </Toggle>
        )}
        <Toggle
          label={t.wrap}
          tone="plain"
          size="compact"
          pressed={wraps ?? isPhone}
          onPressedChange={setWraps}
        >
          <Icon icon={WrapText} />
        </Toggle>
      </div>
      <TabsPanel
        key={path}
        value={path}
        style={{ flex: 1, minHeight: 0, display: "flex", outlineOffset: -2 }}
      >
        <ScrollArea style={{ flex: 1, minWidth: 0 }}>
          <CodeChanges
            label={path}
            code={codeOf(path)}
            changes={ownChanges.map((change) => ({
              ...change,
              step: numberOf(stepOfChange[change.id], change.working),
              earlier: change.earlier.map((attempt, index) => ({
                ...attempt,
                step: numberOf(index === 0 ? change.id : "again"),
              })),
            }))}
            view={isBeside ? "beside" : "stacked"}
            wrap={wraps ?? isPhone}
            {...(!path.endsWith(".md") && { highlight })}
            shownLines={shownLines}
            current={current}
            onCurrentChange={(id) =>
              id === undefined ? setCurrent(id) : goTo(id)
            }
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
        </ScrollArea>
      </TabsPanel>
    </Tabs>
  );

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
              label={t.terminal}
              options={runs.map((run, index) => ({
                value: run,
                label: t.runs(index + 1, run === "fail"),
              }))}
              value={shownRun}
              onValueChange={showTests}
            />
          ) : (
            <strong style={{ fontSize: "var(--text-note)" }}>
              {t.terminal}
            </strong>
          )}
        </div>
        <IconButton
          label={t.closeTerminal}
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
            printed.length < outputs[shownRun].length
              ? "running"
              : shownRun === "fail"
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
          <div
            style={{
              position: "absolute",
              insetBlockEnd: "var(--space-8)",
              insetInline: 0,
              display: "grid",
              justifyItems: "center",
              pointerEvents: "none",
            }}
          >
            <ContentTransition value={nextAct?.id ?? "none"}>
              {nextAct && (
                <Button
                  tone={nextAct.id === "follow" ? "secondary" : "primary"}
                  leading={<Icon icon={nextAct.icon} />}
                  onClick={nextAct.does}
                  style={{ pointerEvents: "auto" }}
                >
                  {nextAct.label}
                </Button>
              )}
            </ContentTransition>
          </div>
        </ResizablePanel>
        <ResizableHandle disabled={!terminalIsOpen} />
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
      {isDeciding && (
        <div
          style={{
            padding: "var(--space-5) var(--space-8)",
            borderBlockStart: "1px solid var(--color-border)",
          }}
        >
          <ChangeSummary
            form="bar"
            showsKeys
            title={t.open(ready.length)}
            places={ready.map(({ id }) => ({ id, label: t.changes[id].label }))}
            current={current}
            onCurrentChange={goTo}
            leaveAllLabel={t.leaveAll}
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
            style={{ minHeight: 40 }}
          />
        </div>
      )}
    </div>
  );

  const toggleFiles = () => {
    if (isPhone) setDrawer("files");
    else if (isWide) setFilesAreShown(!filesAreShown);
    else setSide(side === "files" ? undefined : "files");
  };
  const toggleChat = () => {
    if (isPhone) setDrawer("chat");
    else setSide(showsChat ? undefined : "chat");
  };

  return (
    <div
      ref={box}
      style={{ height: isPhone ? 700 : 820 }}
      onKeyDown={changeKeys({
        onNext: () => stepBy(1),
        onPrevious: () => stepBy(-1),
        onTake: () => {
          if (isReview && current !== undefined) settle([current], "taken");
        },
        onLeave: () => {
          if (isReview && current !== undefined) settle([current], "left");
        },
        onUndo: undo,
      })}
    >
      <Page
        style={{ "--surface-color": "var(--color-surface)" } as CSSProperties}
      >
        <PageHeader>
          <PageTitle title={t.project} />
          <PageHeaderActions>
            <IconButton label={t.files} onClick={toggleFiles}>
              <Icon icon={PanelLeft} />
            </IconButton>
            <IconButton label={t.chat} tooltipAlign="end" onClick={toggleChat}>
              <Icon icon={isPhone ? MessagesSquare : PanelRight} />
            </IconButton>
          </PageHeaderActions>
        </PageHeader>
        {isPhone ? (
          <>
            <div style={{ flex: 1, minHeight: 0 }}>{desk}</div>
            <Drawer
              side="bottom"
              open={drawer !== undefined}
              onOpenChange={(isShown) => {
                if (!isShown) setDrawer(undefined);
              }}
            >
              <DrawerContent style={{ height: "min(620px, 88dvh)" }}>
                <DrawerHeader>
                  <DrawerTitle>
                    {drawer === "files" ? t.files : t.chat}
                  </DrawerTitle>
                  <DrawerClose label={t.close} />
                </DrawerHeader>
                <div
                  style={{
                    flex: 1,
                    minHeight: 0,
                    marginInline: "calc(var(--space-8) * -1)",
                  }}
                >
                  {drawer === "files" ? fileList : chat}
                </div>
              </DrawerContent>
            </Drawer>
          </>
        ) : (
          <ResizablePanelGroup style={{ flex: 1, minHeight: 0 }}>
            <ResizablePanel
              defaultSize={220}
              minSize={180}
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
            <ResizableHandle disabled={!showsFiles} />
            <ResizablePanel minSize={420} style={{ height: "100%" }}>
              {desk}
            </ResizablePanel>
            <ResizableHandle disabled={!showsChat} />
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

export default function CodingWithAgentDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.example} flush of={Coding} />
    </Examples>
  );
}
