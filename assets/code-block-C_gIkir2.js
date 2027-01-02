var e={texts:{basic:`基本用法`,longCommand:`長指令`,file:`顯示檔名`,fileNote:`過長的程式碼行會水平捲動，不會自動換行。`,painted:`語法醒目提示`,paintedNote:`請自行執行語法標色工具，再將標色後的節點作為 children 傳入。`,long:`最大行數`,longNote:`內容高度超過 maxRows 時會改為垂直捲動。`,command:`單行指令`,commandNote:`過長的指令會維持單行並提供水平捲動。`,query:`overdue-invoices.sql`,comment:`-- 逾期超過 30 天的未付發票，依金額由大到小排序`,versions:`多語言切換`,versionsNote:`程式碼區塊會維持在最長版本的高度，避免下方內容發生版面位移。`,managers:`套件管理工具`,managersNote:`具有相同 storageKey 的程式碼區塊會共用並記住選取項目。`},code:{basic:`import { CodeBlock } from "./ui/code-block";

export function Basic() {
  return (
    <CodeBlock
      style={{ width: 640 }}
      code={\`{
  "schedule": "0 9 * * 1",
  "remindAfterDays": 30
}\`}
    />
  );
}`,"with-file-name":`import { CodeBlock } from "./ui/code-block";

const query = \`SELECT invoices.number, customers.name, invoices.amount, invoices.due_on, current_date - invoices.due_on AS days_overdue
FROM invoices
JOIN customers ON customers.id = invoices.customer_id
WHERE invoices.paid_on IS NULL
  AND invoices.due_on < current_date - 30
ORDER BY invoices.amount DESC;\`;

export function WithFileName() {
  return (
    <CodeBlock
      style={{ width: 640 }}
      fileName="overdue-invoices.sql"
      code={\`\${"-- 逾期超過 30 天的未付發票，依金額由大到小排序"}\\n\${query}\`}
    />
  );
}`,painted:`import { CodeBlock } from "./ui/code-block";

export function Painted() {
  return (
    <CodeBlock
      style={{ width: 640 }}
      fileName="reminder.json"
      code={\`{
  "schedule": "0 9 * * 1",
  "remindAfterDays": 30
}\`}
    >
      {"{\\n  "}
      <span data-kind="keyword">"schedule"</span>:{" "}
      <span data-kind="string">"0 9 * * 1"</span>
      {",\\n  "}
      <span data-kind="keyword">"remindAfterDays"</span>:{" "}
      <span data-kind="constant">30</span>
      {"\\n}"}
    </CodeBlock>
  );
}`,"long-code":`import { CodeBlock } from "./ui/code-block";

const table = [
  "date,number,amount",
  ...Array.from(
    { length: 24 },
    (_, index) =>
      \`2026-12-\${String(index + 1).padStart(2, "0")},INV-\${4100 + index * 7},\${(index * 3700 + 18200) % 96000}\`,
  ),
].join("\\n");

export function LongCode() {
  return (
    <CodeBlock
      style={{ width: 640 }}
      fileName="overdue-invoices-2026-12.csv"
      maxRows={8}
      code={table}
    />
  );
}`,languages:`import { CodeVersions } from "./ui/code-versions";

export function Languages() {
  return (
    <CodeVersions
      style={{ width: 640 }}
      label="多語言切換"
      storageKey="code-language"
      versions={[
        {
          value: "curl",
          label: "cURL",
          code: \`curl https://api.example.com/v1/invoices \\\\
  -H "Authorization: Bearer $API_KEY" \\\\
  -d customer=cus_4182 \\\\
  -d amount=12400\`,
        },
        {
          value: "typescript",
          label: "TypeScript",
          code: \`const invoice = await client.invoices.create({
  customer: "cus_4182",
  amount: 12400,
});\`,
        },
        {
          value: "python",
          label: "Python",
          code: \`invoice = client.invoices.create(
    customer="cus_4182",
    amount=12400,
)
print(invoice.id)\`,
        },
      ]}
    />
  );
}`,command:`import { CodeCommand } from "./ui/code-block";

export function Command() {
  return (
    <CodeCommand
      style={{ width: 640 }}
      command="git switch -c overdue-report"
    />
  );
}`,"long-command":`import { CodeCommand } from "./ui/code-block";

export function LongCommand() {
  return (
    <CodeCommand
      style={{ width: 640 }}
      command="psql --host db.internal --dbname accounting --csv --file overdue-invoices.sql --output overdue-invoices-2026-12.csv"
    />
  );
}`,"package-managers":`import { CommandVersions } from "./ui/code-versions";

export function PackageManagers() {
  return (
    <CommandVersions
      style={{ width: 640 }}
      label="套件管理工具"
      storageKey="package-manager"
      versions={[
        { value: "npm", label: "npm", code: "npm install motion" },
        { value: "pnpm", label: "pnpm", code: "pnpm add motion" },
        { value: "yarn", label: "yarn", code: "yarn add motion" },
        { value: "bun", label: "bun", code: "bun add motion" },
      ]}
    />
  );
}`}};export{e as default};