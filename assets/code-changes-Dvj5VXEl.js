var e={texts:{inHand:`변경을 하나씩 고르기`,inHandNote:`이유는 변경 위에, 버튼은 아래에 있습니다. 반영하기 전에 직접 고칠 수 있습니다.`,floor:`합계에서 한 번만 버림합니다.`,name:`할인율에 이름을 붙였습니다.`,screen:`전체 화면으로 보기`,beside:`두 버전을 나란히 보기`,attempts:`다시 고친 변경과 이전 안`,attemptsNote:`이전 안을 earlier로 넘기면 서로 바꿔 가며 비교할 수 있습니다. 이전 안은 읽기만 하고, 반영할 수 있는 것은 최신 안입니다.`,first:`합계를 반올림합니다.`,outcome:`3박에서 1원이 많아졌습니다`,second:`영수증처럼 버림합니다.`,working:`에이전트가 고치는 동안`,workingReason:`다른 안을 쓰고 있습니다.`,lines:`변경 없는 코드와 강조된 줄`},code:{"in-hand":`import { ArrowRight } from "lucide-react";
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
    name: "할인율에 이름을 붙였습니다.",
    down: "합계에서 한 번만 버림합니다.",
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
          전체 화면으로 보기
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
          reason: "영수증처럼 버림합니다.",
          earlier: [
            {
              edits: toNearest,
              reason: "합계를 반올림합니다.",
              outcome: "3박에서 1원이 많아졌습니다",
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
          reason: "다른 안을 쓰고 있습니다.",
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