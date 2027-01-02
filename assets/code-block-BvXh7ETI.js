var e={texts:{basic:`기본`,longCommand:`긴 명령어`,file:`파일 이름 표시`,fileNote:`긴 줄은 줄바꿈되지 않고 가로로 스크롤됩니다.`,painted:`구문 강조`,paintedNote:`별도의 구문 강조기로 처리한 노드를 children으로 전달하세요.`,long:`최대 줄 수`,longNote:`내용이 maxRows보다 길면 세로 스크롤이 생깁니다.`,command:`한 줄 명령어`,commandNote:`긴 명령어는 한 줄을 유지한 채 가로로 스크롤됩니다.`,query:`overdue-invoices.sql`,comment:`-- 30일 넘게 연체된 세금계산서, 금액 큰 순`,versions:`여러 프로그래밍 언어`,versionsNote:`코드 블록 높이가 가장 긴 버전에 맞춰 유지되므로 아래 콘텐츠에 레이아웃 밀림이 생기지 않습니다.`,managers:`패키지 매니저`,managersNote:`같은 storageKey를 쓰는 코드 블록끼리 선택 값을 공유하고 기억합니다.`},code:{basic:`import { CodeBlock } from "./ui/code-block";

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
      code={\`\${"-- 30일 넘게 연체된 세금계산서, 금액 큰 순"}\\n\${query}\`}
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
      label="여러 프로그래밍 언어"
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
      label="패키지 매니저"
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