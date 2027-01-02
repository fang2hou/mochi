var e={texts:{basic:`Exemple de base`,longCommand:`Commande longue`,file:`Avec nom de fichier`,fileNote:`Les lignes longues défilent à l’horizontale sans retour à la ligne.`,painted:`Coloration syntaxique`,paintedNote:`Appliquez votre propre coloration syntaxique et passez les nœuds obtenus en children.`,long:`Nombre maximal de lignes`,longNote:`Au-delà de maxRows, le contenu défile verticalement.`,command:`Commande sur une ligne`,commandNote:`Une commande longue reste sur une seule ligne et défile horizontalement.`,query:`factures-echues.sql`,comment:`-- Factures échues depuis plus de 30 jours, montants décroissants`,versions:`Plusieurs langages`,versionsNote:`Le bloc garde la hauteur de sa version la plus longue pour éviter tout décalage de mise en page.`,managers:`Gestionnaires de paquets`,managersNote:`Les blocs partageant la même storageKey synchronisent et mémorisent le choix.`},code:{basic:`import { CodeBlock } from "./ui/code-block";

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
      fileName="factures-echues.sql"
      code={\`\${"-- Factures échues depuis plus de 30 jours, montants décroissants"}\\n\${query}\`}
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
      label="Plusieurs langages"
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
      label="Gestionnaires de paquets"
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