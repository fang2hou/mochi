import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { changeKeys } from "../../registry/ui/change-context";
import {
  type CodeChange,
  CodeChanges,
  codeWith,
  editsBetween,
} from "../../registry/ui/code-changes";
import { Icon } from "../../registry/ui/icon";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "コードの変更", zh: "代码改动", en: "Code changes" },
  group: "agents",
};

export const texts = defineTexts({
  ja: {
    inHand: "変更を1か所ずつ選ぶ",
    inHandNote:
      "理由は変更の上、ボタンは下にあります。反映する前に書き直すこともできます。",
    floor: "切り捨てを、合計に対して1回だけにしました。",
    name: "割引率に名前をつけました。",
    screen: "修正の画面で見る",
    beside: "2つの版を左右に並べる",
    attempts: "やり直した変更と前の案",
    attemptsNote:
      "前の案を earlier に渡すと、切り替えて見比べられます。前の案は読むだけで、反映できるのは最新の案です。",
    first: "合計を四捨五入します。",
    outcome: "3泊で1円多くなりました",
    second: "領収書と同じく切り捨てます。",
    working: "エージェントが直している間",
    workingReason: "別の案を書いています。",
    lines: "変更のないコードと行の強調",
  },
  zh: {
    inHand: "逐处决定是否采纳",
    inHandNote: "原因写在改动上方，按钮在下方。采纳前可以自己改写。",
    floor: "只对合计舍去一次零头。",
    name: "给折扣比例起了名字。",
    screen: "在修改页面中查看",
    beside: "左右对照两个版本",
    attempts: "重做后的改动与之前的写法",
    attemptsNote:
      "用 earlier 传入之前的写法，就能来回对比。之前的只能查看，能采纳的是最新一版。",
    first: "对合计四舍五入。",
    outcome: "住 3 晚会多 1 分钱",
    second: "和收据一样舍去零头。",
    working: "智能体正在改写",
    workingReason: "正在换一种写法。",
    lines: "没有改动的代码和高亮行",
  },
  en: {
    inHand: "One change at a time",
    inHandNote:
      "The reason stands above the change and the buttons below it. You can edit it before you accept it.",
    floor: "Rounds the total down, and only once.",
    name: "Gives the percentage a name.",
    screen: "See it on a whole screen",
    beside: "Both versions side by side",
    attempts: "A second attempt and the first",
    attemptsNote:
      "Pass what was tried before as earlier to switch between the attempts. Earlier ones are for reading, only the latest can be accepted.",
    first: "Rounds to the nearest cent.",
    outcome: "1 cent too much for 3 nights",
    second: "Rounds down, as on the receipt.",
    working: "While the agent rewrites it",
    workingReason: "Writing another version.",
    lines: "Unchanged code with highlighted lines",
  },
});

const code = `import { rateOn } from "./rates";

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
`;

const named = code.replace(
  "export function discountOf",
  "const memberShare = 0.15;\n\nexport function discountOf",
);

const rounded = `  const subtotal = nights.reduce((all, night) => all + rateOn(night), 0);
  return Math.round(subtotal * 0.15);
}
`;
const old = code.slice(
  code.indexOf("  return nights"),
  code.indexOf("\nexport function totalOf"),
);
const toNearest = editsBetween(code, code.replace(old, rounded));
const down = editsBetween(
  code,
  code.replace(old, rounded.replace("round", "floor")),
);

function InHand() {
  const t = useTexts(texts);
  const [current, setCurrent] = useState<string | undefined>("down");
  const [changes, setChanges] = useState<readonly CodeChange[]>([
    { id: "name", edits: editsBetween(code, named) },
    { id: "down", edits: down },
  ]);
  const reasons: Readonly<Record<string, string>> = {
    name: t.name,
    down: t.floor,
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
          {t.screen}
        </Button>
      </div>
    </div>
  );
}

function Beside() {
  return (
    <CodeChanges
      view="beside"
      label="price.ts"
      code={code}
      changes={[{ id: "down", edits: down }]}
      style={{ width: 860 }}
    />
  );
}

function Attempts() {
  const t = useTexts(texts);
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
          reason: t.second,
          earlier: [{ edits: toNearest, reason: t.first, outcome: t.outcome }],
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
}

function Working() {
  const t = useTexts(texts);
  return (
    <CodeChanges
      label="price.ts"
      code={code}
      changes={[
        {
          id: "down",
          edits: toNearest,
          reason: t.workingReason,
          working: true,
        },
      ]}
      style={{ width: 640 }}
    />
  );
}

function Lines() {
  return (
    <CodeChanges
      label="price.ts"
      code={codeWith(code, [{ id: "down", edits: down }])}
      shownLines={[4, 5]}
      style={{ width: 640 }}
    />
  );
}

export default function CodeChangesDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.inHand} note={t.inHandNote} of={InHand} />
      <Example title={t.beside} of={Beside} />
      <Example title={t.attempts} note={t.attemptsNote} of={Attempts} />
      <Example title={t.working} of={Working} />
      <Example title={t.lines} of={Lines} />
    </Examples>
  );
}
