import { CodeBlock, CodeCommand } from "../../registry/ui/code-block";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "コードブロック", zh: "代码块", en: "Code block" },
  group: "agents",
  order: 17,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    longCommand: "長いコマンド",
    file: "ファイル名付き",
    fileNote: "長い行は折り返さず、横にスクロールします。",
    painted: "シンタックスハイライト",
    paintedNote: "ハイライト済みの要素を渡すと、テーマの配色で表示されます。",
    long: "長いコード",
    longNote: "maxRows を指定すると、超えた行は内部でスクロールします。",
    command: "1行のコマンド",
    commandNote: "折り返さず1行で表示します。",
    query: "未払いの請求書.sql",
    comment: "-- 支払期日を30日以上過ぎた請求書を、金額の大きい順に",
  },
  zh: {
    basic: "基本用法",
    longCommand: "超长命令",
    file: "带文件名",
    fileNote: "超长代码保持单行，可横向滚动查看。",
    painted: "语法高亮",
    paintedNote: "可传入语法高亮节点，代码颜色会自动跟随当前主题 Token。",
    long: "限制最大行数",
    longNote: "超过 maxRows 行后转为代码块内部滚动。",
    command: "单行命令",
    commandNote: "始终单行显示，不换行。",
    query: "逾期未付发票.sql",
    comment: "-- 逾期超过 30 天的发票，按金额从大到小",
  },
  en: {
    basic: "Basic",
    longCommand: "Long command",
    file: "With filename",
    fileNote: "Long lines scroll horizontally without wrapping.",
    painted: "Syntax highlighting",
    paintedNote:
      "Run your own syntax highlighter and pass the highlighted nodes as children.",
    long: "Max rows",
    longNote: "Content taller than maxRows scrolls vertically.",
    command: "Single-line command",
    commandNote: "Long commands scroll horizontally on a single line.",
    query: "overdue-invoices.sql",
    comment: "-- Invoices over 30 days past due, largest first",
  },
});

function Basic() {
  return (
    <CodeBlock
      style={{ width: 640 }}
      code={`{
  "schedule": "0 9 * * 1",
  "remindAfterDays": 30
}`}
    />
  );
}

const query = `SELECT invoices.number, customers.name, invoices.amount, invoices.due_on, current_date - invoices.due_on AS days_overdue
FROM invoices
JOIN customers ON customers.id = invoices.customer_id
WHERE invoices.paid_on IS NULL
  AND invoices.due_on < current_date - 30
ORDER BY invoices.amount DESC;`;

function WithFileName() {
  const t = useTexts(texts);
  return (
    <CodeBlock
      style={{ width: 640 }}
      fileName={t.query}
      code={`${t.comment}\n${query}`}
    />
  );
}

function Painted() {
  return (
    <CodeBlock
      style={{ width: 640 }}
      fileName="reminder.json"
      code={`{
  "schedule": "0 9 * * 1",
  "remindAfterDays": 30
}`}
    >
      {"{\n  "}
      <span data-kind="keyword">"schedule"</span>:{" "}
      <span data-kind="string">"0 9 * * 1"</span>
      {",\n  "}
      <span data-kind="keyword">"remindAfterDays"</span>:{" "}
      <span data-kind="constant">30</span>
      {"\n}"}
    </CodeBlock>
  );
}

const table = [
  "date,number,amount",
  ...Array.from(
    { length: 24 },
    (_, index) =>
      `2026-12-${String(index + 1).padStart(2, "0")},INV-${4100 + index * 7},${(index * 3700 + 18200) % 96000}`,
  ),
].join("\n");

function LongCode() {
  return (
    <CodeBlock
      style={{ width: 640 }}
      fileName="overdue-invoices-2026-12.csv"
      maxRows={8}
      code={table}
    />
  );
}

function Command() {
  return (
    <CodeCommand
      style={{ width: 640 }}
      command="git switch -c overdue-report"
    />
  );
}

function LongCommand() {
  return (
    <CodeCommand
      style={{ width: 640 }}
      command="psql --host db.internal --dbname accounting --csv --file overdue-invoices.sql --output overdue-invoices-2026-12.csv"
    />
  );
}

export default function CodeBlockDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.file} note={t.fileNote} of={WithFileName} />
      <Example title={t.painted} note={t.paintedNote} of={Painted} />
      <Example title={t.long} note={t.longNote} of={LongCode} />
      <Example title={t.command} of={Command} />
      <Example title={t.longCommand} note={t.commandNote} of={LongCommand} />
    </Examples>
  );
}
