import{n as e,t}from"./code-block-DQo4UQNU.js";import{n,t as r}from"./code-versions-B3hVKk5v.js";import{Xi as i,Zi as a,b as o,du as s,x as c}from"./index-eVpQbN2Q.js";var l=s(),u={title:{ja:`コードブロック`,zh:`代码块`,en:`Code block`},group:`text`},d=a({ja:{basic:`基本`,longCommand:`長いコマンド`,file:`ファイル名付き`,fileNote:`長い行は折り返さず、横にスクロールします。`,painted:`シンタックスハイライト`,paintedNote:`ハイライト済みの要素を渡すと、テーマの配色で表示されます。`,long:`長いコード`,longNote:`maxRows を指定すると、超えた行は内部でスクロールします。`,command:`1行のコマンド`,commandNote:`折り返さず1行で表示します。`,query:`未払いの請求書.sql`,comment:`-- 支払期日を30日以上過ぎた請求書を、金額の大きい順に`,versions:`複数言語の切り替え`,versionsNote:`コードブロックの高さは最も長いコードに揃うため、下のコンテンツが動きません。`,managers:`パッケージマネージャー`,managersNote:`同じ storageKey を持つコードブロック同士で選択状態が共有され、次回も保持されます。`},zh:{basic:`基本用法`,longCommand:`超长命令`,file:`带文件名`,fileNote:`超长代码保持单行，可横向滚动查看。`,painted:`语法高亮`,paintedNote:`可传入语法高亮节点，代码颜色会自动跟随当前主题 Token。`,long:`限制最大行数`,longNote:`超过 maxRows 行后转为代码块内部滚动。`,command:`单行命令`,commandNote:`始终单行显示，不换行。`,query:`逾期未付发票.sql`,comment:`-- 逾期超过 30 天的发票，按金额从大到小`,versions:`多语言代码`,versionsNote:`代码块高度始终与最长的一段保持一致，下方内容不会跳动。`,managers:`包管理器`,managersNote:`带有相同 storageKey 的代码块会共享并记住当前选择。`},en:{basic:`Basic`,longCommand:`Long command`,file:`With filename`,fileNote:`Long lines scroll horizontally without wrapping.`,painted:`Syntax highlighting`,paintedNote:`Run your own syntax highlighter and pass the highlighted nodes as children.`,long:`Max rows`,longNote:`Content taller than maxRows scrolls vertically.`,command:`Single-line command`,commandNote:`Long commands scroll horizontally on a single line.`,query:`overdue-invoices.sql`,comment:`-- Invoices over 30 days past due, largest first`,versions:`Multiple languages`,versionsNote:`The block stays as tall as its longest version, so content below has no layout shift.`,managers:`Package managers`,managersNote:`Blocks with the same storageKey share the selection and remember it.`}},`code-block.texts`);function f(){return(0,l.jsx)(t,{style:{width:640},code:`{
  "schedule": "0 9 * * 1",
  "remindAfterDays": 30
}`})}var p=`SELECT invoices.number, customers.name, invoices.amount, invoices.due_on, current_date - invoices.due_on AS days_overdue
FROM invoices
JOIN customers ON customers.id = invoices.customer_id
WHERE invoices.paid_on IS NULL
  AND invoices.due_on < current_date - 30
ORDER BY invoices.amount DESC;`;function m(){let e=i(d);return(0,l.jsx)(t,{style:{width:640},fileName:e.query,code:`${e.comment}\n${p}`})}function h(){return(0,l.jsxs)(t,{style:{width:640},fileName:`reminder.json`,code:`{
  "schedule": "0 9 * * 1",
  "remindAfterDays": 30
}`,children:[`{
  `,(0,l.jsx)(`span`,{"data-kind":`keyword`,children:`"schedule"`}),`:`,` `,(0,l.jsx)(`span`,{"data-kind":`string`,children:`"0 9 * * 1"`}),`,
  `,(0,l.jsx)(`span`,{"data-kind":`keyword`,children:`"remindAfterDays"`}),`:`,` `,(0,l.jsx)(`span`,{"data-kind":`constant`,children:`30`}),`
}`]})}var g=[`date,number,amount`,...Array.from({length:24},(e,t)=>`2026-12-${String(t+1).padStart(2,`0`)},INV-${4100+t*7},${(t*3700+18200)%96e3}`)].join(`
`);function _(){return(0,l.jsx)(t,{style:{width:640},fileName:`overdue-invoices-2026-12.csv`,maxRows:8,code:g})}function v(){let e=i(d);return(0,l.jsx)(r,{style:{width:640},label:e.versions,storageKey:`code-language`,versions:[{value:`curl`,label:`cURL`,code:`curl https://api.example.com/v1/invoices \\
  -H "Authorization: Bearer $API_KEY" \\
  -d customer=cus_4182 \\
  -d amount=12400`},{value:`typescript`,label:`TypeScript`,code:`const invoice = await client.invoices.create({
  customer: "cus_4182",
  amount: 12400,
});`},{value:`python`,label:`Python`,code:`invoice = client.invoices.create(
    customer="cus_4182",
    amount=12400,
)
print(invoice.id)`}]})}function y(){let e=i(d);return(0,l.jsx)(n,{style:{width:640},label:e.managers,storageKey:`package-manager`,versions:[{value:`npm`,label:`npm`,code:`npm install motion`},{value:`pnpm`,label:`pnpm`,code:`pnpm add motion`},{value:`yarn`,label:`yarn`,code:`yarn add motion`},{value:`bun`,label:`bun`,code:`bun add motion`}]})}function b(){return(0,l.jsx)(e,{style:{width:640},command:`git switch -c overdue-report`})}function x(){return(0,l.jsx)(e,{style:{width:640},command:`psql --host db.internal --dbname accounting --csv --file overdue-invoices.sql --output overdue-invoices-2026-12.csv`})}function S(){let e=i(d);return(0,l.jsxs)(c,{children:[(0,l.jsx)(o,{id:`basic`,code:{ja:`import { CodeBlock } from "./ui/code-block";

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
}`,zh:`import { CodeBlock } from "./ui/code-block";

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
}`,en:`import { CodeBlock } from "./ui/code-block";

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
}`,key:`code-block.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:f}),(0,l.jsx)(o,{id:`with-file-name`,code:{ja:`import { CodeBlock } from "./ui/code-block";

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
      fileName="未払いの請求書.sql"
      code={\`\${"-- 支払期日を30日以上過ぎた請求書を、金額の大きい順に"}\\n\${query}\`}
    />
  );
}`,zh:`import { CodeBlock } from "./ui/code-block";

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
      fileName="逾期未付发票.sql"
      code={\`\${"-- 逾期超过 30 天的发票，按金额从大到小"}\\n\${query}\`}
    />
  );
}`,en:`import { CodeBlock } from "./ui/code-block";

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
      code={\`\${"-- Invoices over 30 days past due, largest first"}\\n\${query}\`}
    />
  );
}`,key:`code-block.code.with-file-name`},needs:{parts:[],packages:[]},title:e.file,note:e.fileNote,of:m}),(0,l.jsx)(o,{id:`painted`,code:{ja:`import { CodeBlock } from "./ui/code-block";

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
}`,zh:`import { CodeBlock } from "./ui/code-block";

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
}`,en:`import { CodeBlock } from "./ui/code-block";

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
}`,key:`code-block.code.painted`},needs:{parts:[],packages:[]},title:e.painted,note:e.paintedNote,of:h}),(0,l.jsx)(o,{id:`long-code`,code:{ja:`import { CodeBlock } from "./ui/code-block";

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
}`,zh:`import { CodeBlock } from "./ui/code-block";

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
}`,en:`import { CodeBlock } from "./ui/code-block";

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
}`,key:`code-block.code.long-code`},needs:{parts:[],packages:[]},title:e.long,note:e.longNote,of:_}),(0,l.jsx)(o,{id:`languages`,code:{ja:`import { CodeVersions } from "./ui/code-versions";

export function Languages() {
  return (
    <CodeVersions
      style={{ width: 640 }}
      label="複数言語の切り替え"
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
}`,zh:`import { CodeVersions } from "./ui/code-versions";

export function Languages() {
  return (
    <CodeVersions
      style={{ width: 640 }}
      label="多语言代码"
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
}`,en:`import { CodeVersions } from "./ui/code-versions";

export function Languages() {
  return (
    <CodeVersions
      style={{ width: 640 }}
      label="Multiple languages"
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
}`,key:`code-block.code.languages`},needs:{parts:[`code-versions`],packages:[]},title:e.versions,note:e.versionsNote,of:v}),(0,l.jsx)(o,{id:`command`,code:{ja:`import { CodeCommand } from "./ui/code-block";

export function Command() {
  return (
    <CodeCommand
      style={{ width: 640 }}
      command="git switch -c overdue-report"
    />
  );
}`,zh:`import { CodeCommand } from "./ui/code-block";

export function Command() {
  return (
    <CodeCommand
      style={{ width: 640 }}
      command="git switch -c overdue-report"
    />
  );
}`,en:`import { CodeCommand } from "./ui/code-block";

export function Command() {
  return (
    <CodeCommand
      style={{ width: 640 }}
      command="git switch -c overdue-report"
    />
  );
}`,key:`code-block.code.command`},needs:{parts:[],packages:[]},title:e.command,of:b}),(0,l.jsx)(o,{id:`long-command`,code:{ja:`import { CodeCommand } from "./ui/code-block";

export function LongCommand() {
  return (
    <CodeCommand
      style={{ width: 640 }}
      command="psql --host db.internal --dbname accounting --csv --file overdue-invoices.sql --output overdue-invoices-2026-12.csv"
    />
  );
}`,zh:`import { CodeCommand } from "./ui/code-block";

export function LongCommand() {
  return (
    <CodeCommand
      style={{ width: 640 }}
      command="psql --host db.internal --dbname accounting --csv --file overdue-invoices.sql --output overdue-invoices-2026-12.csv"
    />
  );
}`,en:`import { CodeCommand } from "./ui/code-block";

export function LongCommand() {
  return (
    <CodeCommand
      style={{ width: 640 }}
      command="psql --host db.internal --dbname accounting --csv --file overdue-invoices.sql --output overdue-invoices-2026-12.csv"
    />
  );
}`,key:`code-block.code.long-command`},needs:{parts:[],packages:[]},title:e.longCommand,note:e.commandNote,of:x}),(0,l.jsx)(o,{id:`package-managers`,code:{ja:`import { CommandVersions } from "./ui/code-versions";

export function PackageManagers() {
  return (
    <CommandVersions
      style={{ width: 640 }}
      label="パッケージマネージャー"
      storageKey="package-manager"
      versions={[
        { value: "npm", label: "npm", code: "npm install motion" },
        { value: "pnpm", label: "pnpm", code: "pnpm add motion" },
        { value: "yarn", label: "yarn", code: "yarn add motion" },
        { value: "bun", label: "bun", code: "bun add motion" },
      ]}
    />
  );
}`,zh:`import { CommandVersions } from "./ui/code-versions";

export function PackageManagers() {
  return (
    <CommandVersions
      style={{ width: 640 }}
      label="包管理器"
      storageKey="package-manager"
      versions={[
        { value: "npm", label: "npm", code: "npm install motion" },
        { value: "pnpm", label: "pnpm", code: "pnpm add motion" },
        { value: "yarn", label: "yarn", code: "yarn add motion" },
        { value: "bun", label: "bun", code: "bun add motion" },
      ]}
    />
  );
}`,en:`import { CommandVersions } from "./ui/code-versions";

export function PackageManagers() {
  return (
    <CommandVersions
      style={{ width: 640 }}
      label="Package managers"
      storageKey="package-manager"
      versions={[
        { value: "npm", label: "npm", code: "npm install motion" },
        { value: "pnpm", label: "pnpm", code: "pnpm add motion" },
        { value: "yarn", label: "yarn", code: "yarn add motion" },
        { value: "bun", label: "bun", code: "bun add motion" },
      ]}
    />
  );
}`,key:`code-block.code.package-managers`},needs:{parts:[`code-versions`],packages:[]},title:e.managers,note:e.managersNote,of:y})]})}export{S as default,u as meta,d as texts};