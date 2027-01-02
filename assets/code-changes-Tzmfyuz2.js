var e={texts:{inHand:`逐處決定是否採用`,inHandNote:`原因寫在修改上方，按鈕在下方。採用前可以自己改寫。`,floor:`只對合計捨去一次零頭。`,name:`替折扣比例取了名字。`,screen:`在修改畫面中查看`,beside:`左右對照兩個版本`,attempts:`重做後的修改與先前的寫法`,attemptsNote:`用 earlier 傳入先前的寫法，就能來回比較。先前的只能檢視，能採用的是最新一版。`,first:`對合計四捨五入。`,outcome:`住 3 晚會多 1 元`,second:`和收據一樣捨去零頭。`,working:`代理正在改寫`,workingReason:`正在換一種寫法。`,lines:`沒有修改的程式碼與醒目顯示的行`},code:{"in-hand":`import { ArrowRight } from "lucide-react";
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
    name: "替折扣比例取了名字。",
    down: "只對合計捨去一次零頭。",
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
          在修改畫面中查看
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
          reason: "和收據一樣捨去零頭。",
          earlier: [
            {
              edits: toNearest,
              reason: "對合計四捨五入。",
              outcome: "住 3 晚會多 1 元",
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
          reason: "正在換一種寫法。",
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