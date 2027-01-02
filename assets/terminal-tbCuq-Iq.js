var e={texts:{scene:`Sortie en direct`,sceneNote:`La sortie défile avec les nouvelles lignes tant que vous ne remontez pas.`,failed:`Échec`,done:`Terminé`,doneNote:`Une commande terminée se replie sur une ligne ; cliquez dessus pour lire toute la sortie.`,running:`En cours`,again:`Rejouer`,quiet:`Sans sortie`,importing:`Import des notes de frais de décembre dans la comptabilité`,imported:`Notes de frais de décembre importées dans la comptabilité`,checked:`Le total des justificatifs ne correspond pas aux montants importés`,cleaned:`Fichiers temporaires supprimés`},code:{done:`import { Terminal } from "./ui/terminal";

const output = \`Reading expenses-2026-12.csv
  214 rows, 9 columns
Matching receipts
Writing entries
  214 entries, total 3,482,160
Finished\`;

export function Done() {
  return (
    <Terminal
      command="ledger import expenses-2026-12.csv --match-receipts"
      output={output}
      state="done"
      text="Notes de frais de décembre importées dans la comptabilité"
      durationMs={5500}
      exitCode={0}
      style={{ width: 560 }}
    />
  );
}`,running:`import { useState } from "react";
import { Terminal } from "./ui/terminal";

export function Running() {
  const [since] = useState(() => Date.now() - 3000);
  return (
    <Terminal
      command="ledger import expenses-2026-12.csv --match-receipts"
      output={\`Reading expenses-2026-12.csv
  214 rows, 9 columns
Matching receipts\`}
      state="running"
      text="Import des notes de frais de décembre dans la comptabilité"
      since={since}
      style={{ width: 560 }}
    />
  );
}`,failed:`import { Terminal } from "./ui/terminal";

export function Failed() {
  return (
    <Terminal
      command="ledger verify --period 2026-12"
      output={\`Comparing 214 entries with 212 receipts

  row  88   entry 12,400   receipt  1,240
  row 131   entry  8,900   receipt missing
  row 132   entry  8,900   receipt missing

3 entries differ\`}
      state="failed"
      text="Le total des justificatifs ne correspond pas aux montants importés"
      durationMs={1800}
      exitCode={1}
      style={{ width: 560 }}
    />
  );
}`,quiet:`import { Terminal } from "./ui/terminal";

export function Quiet() {
  return (
    <Terminal
      defaultOpen
      command="rm -r tmp/receipts-2026-12"
      state="done"
      text="Fichiers temporaires supprimés"
      durationMs={300}
      exitCode={0}
      style={{ width: 560 }}
    />
  );
}`,"coming-in":`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Terminal } from "./ui/terminal";

const rows = [
  "Reading expenses-2026-12.csv",
  "  214 rows, 9 columns",
  "Matching receipts",
  "  rows   1 to  30   ok",
  "  rows  31 to  60   ok",
  "  rows  61 to  90   ok",
  "  rows  91 to 120   ok",
  "  rows 121 to 150   ok",
  "  rows 151 to 180   ok",
  "  rows 181 to 214   ok",
  "Writing entries",
  "  214 entries, total 3,482,160",
  "Finished",
];

export function ComingIn() {
  const [shown, setShown] = useState(0);
  const [since, setSince] = useState(Date.now);
  const done = shown === rows.length;
  useEffect(() => {
    if (done) return undefined;
    const timer = window.setTimeout(() => setShown(shown + 1), 300);
    return () => window.clearTimeout(timer);
  }, [shown, done]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setShown(0);
          setSince(Date.now());
        }}
      >
        Rejouer
      </Button>
      <Terminal
        key={since}
        command="ledger import expenses-2026-12.csv --match-receipts"
        output={rows.slice(0, shown).join("\\n")}
        state={done ? "done" : "running"}
        text={
          done
            ? "Notes de frais de décembre importées dans la comptabilité"
            : "Import des notes de frais de décembre dans la comptabilité"
        }
        since={since}
        durationMs={done ? 3900 : undefined}
        exitCode={done ? 0 : undefined}
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}`}};export{e as default};