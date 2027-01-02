var e={texts:{inHand:`Une modification à la fois`,inHandNote:`La raison se trouve au-dessus de la modification, les boutons en dessous. On peut la retoucher avant de l’accepter.`,floor:`Arrondit le total vers le bas, une seule fois.`,name:`Donne un nom au pourcentage.`,screen:`Voir dans un écran complet`,beside:`Deux versions côte à côte`,attempts:`Un deuxième essai et le premier`,attemptsNote:`Passez les essais précédents dans earlier pour passer de l’un à l’autre. Ils sont en lecture seule : seul le dernier peut être accepté.`,first:`Arrondit au centime le plus proche.`,outcome:`1 centime de trop pour 3 nuits`,second:`Arrondit vers le bas, comme sur le reçu.`,working:`Pendant que l’agent réécrit`,workingReason:`Une autre version est en cours d’écriture.`,lines:`Code inchangé et lignes en évidence`},code:{"in-hand":`import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { changeKeys } from "./ui/change-context";
import { type CodeChange, CodeChanges, editsBetween } from "./ui/code-changes";
import { Icon } from "./ui/icon";

const code = \`import { rateOn } from "./rates";

export function discountOf(nights: readonly string[]): number {
  return nights
    .map((night) => Math.round(rateOn(night) * 0.15))
    .reduce((all, discount) => all + discount, 0);
}

export function totalOf(nights: readonly string[]): number {
  const rates = nights.map(rateOn);
  const subtotal = rates.reduce((all, rate) => all + rate, 0);
  return subtotal - discountOf(nights);
}
\`;

const named = code.replace(
  "export function discountOf",
  "const memberShare = 0.15;\\n\\nexport function discountOf",
);

const rounded = \`  const subtotal = nights.reduce((all, night) => all + rateOn(night), 0);
  return Math.round(subtotal * 0.15);
}
\`;

const old = code.slice(
  code.indexOf("  return nights"),
  code.indexOf("\\nexport function totalOf"),
);

const down = editsBetween(
  code,
  code.replace(old, rounded.replace("round", "floor")),
);

export function InHand() {
  const [current, setCurrent] = useState<string | undefined>("down");
  const [changes, setChanges] = useState<readonly CodeChange[]>([
    { id: "name", edits: editsBetween(code, named) },
    { id: "down", edits: down },
  ]);
  const reasons: Readonly<Record<string, string>> = {
    name: "Donne un nom au pourcentage.",
    down: "Arrondit le total vers le bas, une seule fois.",
  };
  const open = changes.filter(({ state = "open" }) => state === "open");
  const settle = (
    id: string,
    state: "taken" | "left",
    edits?: CodeChange["edits"],
  ) => {
    setChanges(
      changes.map((change) =>
        change.id === id
          ? { ...change, state, edits: edits ?? change.edits }
          : change,
      ),
    );
    setCurrent(open.find((change) => change.id !== id)?.id);
  };
  const step = (by: 1 | -1) => {
    const at = open.findIndex(({ id }) => id === current);
    setCurrent(open[(Math.max(at, 0) + by + open.length) % open.length]?.id);
  };
  return (
    <div
      style={{ display: "grid", gap: "var(--space-10)", width: 640 }}
      onKeyDown={changeKeys({
        onNext: () => step(1),
        onPrevious: () => step(-1),
        onTake: () => current !== undefined && settle(current, "taken"),
        onLeave: () => current !== undefined && settle(current, "left"),
      })}
    >
      <CodeChanges
        showsKeys
        label="price.ts"
        code={code}
        changes={changes.map((change) => ({
          ...change,
          reason: reasons[change.id],
        }))}
        current={current}
        onCurrentChange={setCurrent}
        onTake={(id, edits) => settle(id, "taken", edits)}
        onLeave={(id) => settle(id, "left")}
      />
      <div>
        <Button
          tone="secondary"
          size="small"
          trailing={<Icon icon={ArrowRight} />}
          nativeButton={false}
          render={<a href="#/coding-with-agent" />}
        >
          Voir dans un écran complet
        </Button>
      </div>
    </div>
  );
}`,beside:`import { CodeChanges, editsBetween } from "./ui/code-changes";

const code = \`import { rateOn } from "./rates";

export function discountOf(nights: readonly string[]): number {
  return nights
    .map((night) => Math.round(rateOn(night) * 0.15))
    .reduce((all, discount) => all + discount, 0);
}

export function totalOf(nights: readonly string[]): number {
  const rates = nights.map(rateOn);
  const subtotal = rates.reduce((all, rate) => all + rate, 0);
  return subtotal - discountOf(nights);
}
\`;

const rounded = \`  const subtotal = nights.reduce((all, night) => all + rateOn(night), 0);
  return Math.round(subtotal * 0.15);
}
\`;

const old = code.slice(
  code.indexOf("  return nights"),
  code.indexOf("\\nexport function totalOf"),
);

const down = editsBetween(
  code,
  code.replace(old, rounded.replace("round", "floor")),
);

export function Beside() {
  return (
    <CodeChanges
      view="beside"
      label="price.ts"
      code={code}
      changes={[{ id: "down", edits: down }]}
      style={{ width: 860 }}
    />
  );
}`,attempts:`import { useState } from "react";
import { type CodeChange, CodeChanges, editsBetween } from "./ui/code-changes";

const code = \`import { rateOn } from "./rates";

export function discountOf(nights: readonly string[]): number {
  return nights
    .map((night) => Math.round(rateOn(night) * 0.15))
    .reduce((all, discount) => all + discount, 0);
}

export function totalOf(nights: readonly string[]): number {
  const rates = nights.map(rateOn);
  const subtotal = rates.reduce((all, rate) => all + rate, 0);
  return subtotal - discountOf(nights);
}
\`;

const rounded = \`  const subtotal = nights.reduce((all, night) => all + rateOn(night), 0);
  return Math.round(subtotal * 0.15);
}
\`;

const old = code.slice(
  code.indexOf("  return nights"),
  code.indexOf("\\nexport function totalOf"),
);

const toNearest = editsBetween(code, code.replace(old, rounded));

const down = editsBetween(
  code,
  code.replace(old, rounded.replace("round", "floor")),
);

export function Attempts() {
  const [current, setCurrent] = useState<string | undefined>("down");
  const [state, setState] = useState<"open" | "taken" | "left">("open");
  const [edits, setEdits] = useState<CodeChange["edits"]>(down);
  return (
    <CodeChanges
      label="price.ts"
      code={code}
      changes={[
        {
          id: "down",
          state,
          edits,
          reason: "Arrondit vers le bas, comme sur le reçu.",
          earlier: [
            {
              edits: toNearest,
              reason: "Arrondit au centime le plus proche.",
              outcome: "1 centime de trop pour 3 nuits",
            },
          ],
        },
      ]}
      current={current}
      onCurrentChange={setCurrent}
      onTake={(_, taken) => {
        if (taken !== undefined) setEdits(taken);
        setState("taken");
      }}
      onLeave={() => setState("left")}
      style={{ width: 640 }}
    />
  );
}`,working:`import { CodeChanges, editsBetween } from "./ui/code-changes";

const code = \`import { rateOn } from "./rates";

export function discountOf(nights: readonly string[]): number {
  return nights
    .map((night) => Math.round(rateOn(night) * 0.15))
    .reduce((all, discount) => all + discount, 0);
}

export function totalOf(nights: readonly string[]): number {
  const rates = nights.map(rateOn);
  const subtotal = rates.reduce((all, rate) => all + rate, 0);
  return subtotal - discountOf(nights);
}
\`;

const rounded = \`  const subtotal = nights.reduce((all, night) => all + rateOn(night), 0);
  return Math.round(subtotal * 0.15);
}
\`;

const old = code.slice(
  code.indexOf("  return nights"),
  code.indexOf("\\nexport function totalOf"),
);

const toNearest = editsBetween(code, code.replace(old, rounded));

export function Working() {
  return (
    <CodeChanges
      label="price.ts"
      code={code}
      changes={[
        {
          id: "down",
          edits: toNearest,
          reason: "Une autre version est en cours d’écriture.",
          working: true,
        },
      ]}
      style={{ width: 640 }}
    />
  );
}`,lines:`import { CodeChanges, codeWith, editsBetween } from "./ui/code-changes";

const code = \`import { rateOn } from "./rates";

export function discountOf(nights: readonly string[]): number {
  return nights
    .map((night) => Math.round(rateOn(night) * 0.15))
    .reduce((all, discount) => all + discount, 0);
}

export function totalOf(nights: readonly string[]): number {
  const rates = nights.map(rateOn);
  const subtotal = rates.reduce((all, rate) => all + rate, 0);
  return subtotal - discountOf(nights);
}
\`;

const rounded = \`  const subtotal = nights.reduce((all, night) => all + rateOn(night), 0);
  return Math.round(subtotal * 0.15);
}
\`;

const old = code.slice(
  code.indexOf("  return nights"),
  code.indexOf("\\nexport function totalOf"),
);

const down = editsBetween(
  code,
  code.replace(old, rounded.replace("round", "floor")),
);

export function Lines() {
  return (
    <CodeChanges
      label="price.ts"
      code={codeWith(code, [{ id: "down", edits: down }])}
      shownLines={[4, 5]}
      style={{ width: 640 }}
    />
  );
}`}};export{e as default};