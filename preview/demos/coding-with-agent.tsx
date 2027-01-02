import {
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
import { ActionBar } from "../../registry/ui/action-bar";
import { ActivityRow } from "../../registry/ui/activity-row";
import { AgentIcon } from "../../registry/ui/agent-icons";
import { AgentSteps } from "../../registry/ui/agent-steps";
import { Approval } from "../../registry/ui/approval";
import { Button, IconButton } from "../../registry/ui/button";
import { ChangeBar } from "../../registry/ui/change-bar";
import { changeKeys } from "../../registry/ui/change-in-text";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
} from "../../registry/ui/chat-thread";
import { CodeCommand } from "../../registry/ui/code-block";
import {
  CodeChanges,
  type CodeEdit,
  type CodeToken,
  codeWith,
  countLines,
  editOf,
} from "../../registry/ui/code-changes";
import { Collapsible, CollapsiblePanel } from "../../registry/ui/collapsible";
import { Composer } from "../../registry/ui/composer";
import { ContentTransition } from "../../registry/ui/content-transition";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "../../registry/ui/drawer";
import { FileChanges, LineCounts } from "../../registry/ui/file-changes";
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
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { ChangeList } from "../../registry/ui/proposed-change";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "../../registry/ui/resizable";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Surface } from "../../registry/ui/surface";
import { TerminalOutput } from "../../registry/ui/terminal";
import { Textarea } from "../../registry/ui/textarea";
import { Toggle } from "../../registry/ui/toggle";
import { Tooltip } from "../../registry/ui/tooltip";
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
  topic: "assisted",
};

export const texts = defineTexts({
  ja: {
    example: "割引の計算を直してコミットする",
    exampleReviewing: "変更をひとつずつ確認する",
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
        outcome: "3泊で¥4,442になり、テストに失敗しました",
        outcomeByHand: "3泊で¥4,442になり、まだ1円多くなります",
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
    answer:
      "6件の変更ができました。3泊の割引は¥4,441になり、領収書と一致します。",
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
    untested: "未実行",
    testsBefore: (all: number) => `確認の前に、${all}件すべて成功`,
    retest: {
      doing: "反映した内容でテストを実行しています",
      done: (failed: number) =>
        failed === 0
          ? "反映した内容でテストを実行し、すべて成功しました"
          : `反映した内容でテストを実行し、${failed}件失敗しました`,
    },
    message: "コミットメッセージ",
    commitText:
      "会員割引の端数処理を1回にまとめる\n\n1泊ごとの四捨五入をやめ、滞在の合計から1回だけ切り捨てる。",
    commit: "コミット",
    mend: "直してもらう",
    commitAnyway: "このままコミット",
    wouldPass: (labels: readonly string[]) =>
      `${labels.map((label) => `「${label}」`).join("と")}を提案どおりにすれば、テストは成功します。`,
    mending: {
      doing: (labels: readonly string[]) =>
        `${labels.map((label) => `「${label}」`).join("と")}を直しています`,
      done: (labels: readonly string[]) =>
        `${labels.map((label) => `「${label}」`).join("と")}を直しました`,
    },
    committed: "コミットしました",
    close: "閉じる",
  },
  zh: {
    example: "修好折扣计算并提交",
    exampleReviewing: "逐处查看修改",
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
        outcome: "住 3 晚得到 ¥44.42，测试没有通过",
        outcomeByHand: "住 3 晚得到 ¥44.42，仍然多 1 分钱",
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
    answer: "共有 6 处修改。住 3 晚的折扣现在是 ¥44.41，与收据一致。",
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
    untested: "未运行",
    testsBefore: (all: number) => `审阅前 ${all} 项全部通过`,
    retest: {
      doing: "正在按采纳的内容重新运行测试",
      done: (failed: number) =>
        failed === 0
          ? "按采纳的内容重新运行了测试，全部通过"
          : `按采纳的内容重新运行了测试，${failed} 项失败`,
    },
    message: "提交说明",
    commitText:
      "会员折扣只取整一次\n\n不再按每晚四舍五入，改为对整段入住的合计舍去零头。",
    commit: "提交",
    mend: "帮我修好",
    commitAnyway: "仍然提交",
    wouldPass: (labels: readonly string[]) =>
      `${labels.map((label) => `“${label}”`).join("和")}照我的建议修改，测试就能通过。`,
    mending: {
      doing: (labels: readonly string[]) =>
        `正在修改${labels.map((label) => `“${label}”`).join("和")}`,
      done: (labels: readonly string[]) =>
        `改好了${labels.map((label) => `“${label}”`).join("和")}`,
    },
    committed: "已提交",
    close: "关闭",
  },
  en: {
    example: "Fix a discount and commit it",
    exampleReviewing: "Going through the changes",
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
        outcome: "Gives $44.42 for 3 nights, and the test failed",
        outcomeByHand: "Gives $44.42 for 3 nights, still 1 cent too much",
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
    answer:
      "There are 6 changes. The discount for 3 nights is now $44.41, the same as on the receipt.",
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
    untested: "Not run",
    testsBefore: (all: number) => `All ${all} passed before your review`,
    retest: {
      doing: "Running the tests on what you accepted",
      done: (failed: number) =>
        failed === 0
          ? "Ran the tests on what you accepted, all passed"
          : `Ran the tests on what you accepted, ${failed} failed`,
    },
    message: "Commit message",
    commitText:
      "Round the member discount once\n\nRound the total of the stay down instead of rounding every night.",
    commit: "Commit",
    mend: "Fix it for me",
    commitAnyway: "Commit anyway",
    wouldPass: (labels: readonly string[]) =>
      ` With ${labels.map((label) => `“${label}”`).join(" and ")} the way I suggested, the tests would pass.`,
    mending: {
      doing: (labels: readonly string[]) =>
        `Fixing ${labels.map((label) => `“${label}”`).join(" and ")}`,
      done: (labels: readonly string[]) =>
        `Fixed ${labels.map((label) => `“${label}”`).join(" and ")}`,
    },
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

const sevenNights = `  expect(discountUntil("2027-03-15")).toBe(11122);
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

// Left out or rewritten, these can make the tests fail. The fewest that help go first.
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

// An app runs its tests. Here their results are worked out from the two files as they are after the review.
function runTests(price: string, tests: string): readonly TestResult[] {
  const percent = Number(/memberPercent = (\d+)/.exec(price)?.[1] ?? 15);
  const rounding = /Math\.(\w+)\(\(\w+ \* memberPercent/.exec(price)?.[1];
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
    const [, to = "2027-03-11"] = /Until\("(.+?)"\)/.exec(line) ?? [];
    return discountUntil(to);
  };
  const results: TestResult[] = [];
  for (const [at, line] of tests.split("\n").entries()) {
    const name = /^test\("(.+?)"/.exec(line)?.[1];
    const expected = /\.toBe\((\d+)\)/.exec(line)?.[1];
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
  const lines = tests.split("\n");
  const told = results.flatMap(({ name, begins, failed }, index) => {
    const end = `${name} [${testMs[index] ?? "0.05"}ms]`;
    if (failed === undefined) return `✓ ${end}`;
    const { at, received } = failed;
    const wrong = lines[at] ?? "";
    return [
      ...lines
        .slice(begins, at + 1)
        .map((line, count) => `${begins + count + 1} | ${line}`),
      " ".repeat(`${at + 1} | `.length + wrong.indexOf("toBe")) + "^",
      "error: expect(received).toBe(expected)",
      "",
      `Expected: ${/toBe\((\d+)/.exec(wrong)?.[1]}`,
      `Received: ${received}`,
      "",
      `✗ ${end}`,
    ];
  });
  const failures = failuresIn(results);
  return [
    "bun test v1.5.0",
    "",
    "src/price.test.ts:",
    ...told,
    "",
    ` ${results.length - failures} pass`,
    ` ${failures} fail`,
    `Ran ${results.length} tests across 1 file. [14.00ms]`,
    "",
  ].join("\n");
}

interface TestRun {
  readonly id: number;
  readonly results: readonly TestResult[];
  readonly output: string;
}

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
    .join("\n");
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

// With `reviewed` the agent is through already, and its changes wait for a decision.
function Coding({ reviewed = false }: { readonly reviewed?: boolean }) {
  const t = useTexts(texts);
  const box = useRef<HTMLDivElement>(null);
  const width = useWidth(box);
  const isPhone = width < 720;
  const isWide = width >= 1020;

  const [changes, setChanges] = useState<readonly Change[]>(() => {
    const own = t.changes;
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
          { id: "wish", kind: "user", text: t.wish },
          { id: "run", kind: "run" },
          { id: "answer", kind: "answer" },
        ]
      : [],
  );
  const [wish, setWish] = useState(reviewed ? "" : t.wish);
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

  const [commitText, setCommitText] = useState(t.commitText);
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

  const test = async (isWanted = () => true) => {
    const { results, output } = testedIn(now.current.changes);
    const id = ++lastRun.current;
    setRuns((all) => [...all, { id, results, output }]);
    setShownRun(id);
    setPrinted("");
    setTerminalIsOpen(true);
    const lines = output.split("\n");
    for (const count of lines.keys()) {
      if (!isWanted()) break;
      setPrinted(lines.slice(0, count + 1).join("\n"));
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
    await work(
      "fail",
      1500,
      isAllowed ? async () => void (await test()) : undefined,
    );
    await work("again", 2300, async () => {
      await wait(900);
      const outcome = isAllowed
        ? t.changes.round.outcome
        : t.changes.round.outcomeByHand;
      now.current = {
        ...now.current,
        changes: now.current.changes.map((each) =>
          each.id === "round" ? { ...each, outcome } : each,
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
    await work(
      "pass",
      1300,
      isAllowed ? async () => void (await test()) : undefined,
    );
    await wait(1200);
    setTerminalIsOpen(false);
    for (const id of ["row", "columns", "note"] as const)
      await work(id, 900, () =>
        write(id, { edits: planned[id].edits, reason: t.changes[id].reason }),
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
      setChatIsOpen(false);
      void run();
    } else say({ id: crypto.randomUUID(), kind: "agent", text: t.onlyHere });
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
    return t.step(at === -1 || isLast ? steps.length : at + 1);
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

  const taken = changes.filter(isTaken);
  const left = changes.filter(({ state }) => state === "left");
  const results = runs.at(-1)?.results ?? [];
  const labelsOf = (ids: readonly ChangeId[]) => {
    const own = t.changes;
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
          label={t.files}
          options={[
            { value: "changed", label: t.changed },
            { value: "all", label: t.all },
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
            <div style={{ display: "grid" }}>
              <Collapsible open={phase === "running"}>
                <CollapsiblePanel>
                  <Plan
                    steps={stages.map((stage, index) => ({
                      id: `${index}`,
                      text: t.plan[index] ?? "",
                      state: stateOfStage(stage),
                    }))}
                    style={{ marginBlockEnd: "var(--space-6)" }}
                  />
                </CollapsiblePanel>
              </Collapsible>
              <div style={{ display: "grid", gap: "var(--space-6)" }}>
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
                    ? t.doing.pass
                    : t.steps.pass
                  : entry.state === "running"
                    ? t.retest.doing
                    : t.retest.done(entry.failures)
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
                  ? t.mending.doing(labelsOf(entry.changes))
                  : t.mending.done(labelsOf(entry.changes))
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
                  ? t.unchanged
                  : t.done(taken.length, left.length)}
                {entry.mends.length > 0 && t.wouldPass(labelsOf(entry.mends))}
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
                      // Tests that ran again say so right above.
                      ...(entry.isRetested
                        ? []
                        : ([
                            [
                              t.testsName,
                              isTested
                                ? t.testsBefore(results.length)
                                : t.untested,
                            ],
                          ] as const)),
                    ]}
                  />
                  <Textarea
                    aria-label={t.message}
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
                        ? t.committed
                        : entry.mends.length > 0
                          ? t.commitAnyway
                          : t.commit}
                    </Button>
                    {entry.mends.length > 0 && !isCommitted && (
                      <Button
                        tone="primary"
                        onClick={() => void mend(entry.mends)}
                      >
                        {t.mend}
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
      label: t.askAgent,
      icon: AgentIcon,
      does: showChat,
    },
    {
      id: "asks",
      isDue: asks && !chatIsSeen,
      label: t.needsLeave,
      icon: AgentIcon,
      does: showChat,
    },
    {
      id: "follow",
      isDue: phase === "running" && !asks && !follows,
      label: t.follow,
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
      label: t.toSummary,
      icon: AgentIcon,
      does: showChat,
    },
  ];
  const foot = (
    <>
      <ChangeBar
        showsKeys
        title={t.open(ready.length)}
        places={
          isReview
            ? ready.map(({ id }) => ({ id, label: t.changes[id].label }))
            : []
        }
        working={isReview && open.length > ready.length}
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
              <PopoverContent align="start" aria-label={t.files}>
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
            {t.takeFile}
          </Button>
        )}
        {!isPhone && (
          <Toggle
            label={t.beside}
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
            label={t.chat}
            size="compact"
            tone="plain"
            tooltipAlign="end"
            onClick={showChat}
          >
            <Icon icon={MessagesSquare} />
          </IconButton>
        ) : (
          <Toggle
            label={t.wrap}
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
              label={t.terminal}
              options={runs.slice(-3).map(({ id, results }) => ({
                value: `${id}`,
                label: t.runs(id, failuresIn(results) > 0),
              }))}
              value={`${shownRun}`}
              onValueChange={(id) => showTests(Number(id))}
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
            <PageTitle title={t.project} />
            <PageHeaderActions>
              <IconButton label={t.files} onClick={toggleFiles}>
                <Icon icon={PanelLeft} />
              </IconButton>
              <IconButton
                label={t.chat}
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
                  <DrawerTitle>{t.chat}</DrawerTitle>
                  <DrawerClose label={t.close} />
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

function Reviewing() {
  return <Coding reviewed />;
}

export default function CodingWithAgentDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.example} flush of={Coding} />
      <Example title={t.exampleReviewing} flush of={Reviewing} />
    </Examples>
  );
}
