import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Jd as t,Qi as n,Ul as r,Wd as i,Zi as a,b as o,fu as s,nu as c,x as l}from"./index-DU5dCm-t.js";import{f as u}from"./proposed-change-D7UKUTud.js";import{a as d,n as f,t as p}from"./code-changes-Dec5GdPW.js";var m=e(t(),1),h=s(),g={title:{ja:`コードの変更`,zh:`代码改动`,en:`Code changes`},group:`agents`},_=n({ja:{inHand:`変更を1か所ずつ選ぶ`,inHandNote:`理由は変更の上、ボタンは下にあります。反映する前に書き直すこともできます。`,floor:`切り捨てを、合計に対して1回だけにしました。`,name:`割引率に名前をつけました。`,screen:`修正の画面で見る`,beside:`2つの版を左右に並べる`,attempts:`やり直した変更と前の案`,attemptsNote:`前の案を earlier に渡すと、切り替えて見比べられます。前の案は読むだけで、反映できるのは最新の案です。`,first:`合計を四捨五入します。`,outcome:`3泊で1円多くなりました`,second:`領収書と同じく切り捨てます。`,working:`エージェントが直している間`,workingReason:`別の案を書いています。`,lines:`変更のないコードと行の強調`},zh:{inHand:`逐处决定是否采纳`,inHandNote:`原因写在改动上方，按钮在下方。采纳前可以自己改写。`,floor:`只对合计舍去一次零头。`,name:`给折扣比例起了名字。`,screen:`在修改页面中查看`,beside:`左右对照两个版本`,attempts:`重做后的改动与之前的写法`,attemptsNote:`用 earlier 传入之前的写法，就能来回对比。之前的只能查看，能采纳的是最新一版。`,first:`对合计四舍五入。`,outcome:`住 3 晚会多 1 分钱`,second:`和收据一样舍去零头。`,working:`智能体正在改写`,workingReason:`正在换一种写法。`,lines:`没有改动的代码和高亮行`},en:{inHand:`One change at a time`,inHandNote:`The reason stands above the change and the buttons below it. You can edit it before you accept it.`,floor:`Rounds the total down, and only once.`,name:`Gives the percentage a name.`,screen:`See it on a whole screen`,beside:`Both versions side by side`,attempts:`A second attempt and the first`,attemptsNote:`Pass what was tried before as earlier to switch between the attempts. Earlier ones are for reading, only the latest can be accepted.`,first:`Rounds to the nearest cent.`,outcome:`1 cent too much for 3 nights`,second:`Rounds down, as on the receipt.`,working:`While the agent rewrites it`,workingReason:`Writing another version.`,lines:`Unchanged code with highlighted lines`}},`code-changes.texts`),v=`import { rateOn } from "./rates";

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
`,y=v.replace(`export function discountOf`,`const memberShare = 0.15;

export function discountOf`),b=`  const subtotal = nights.reduce((all, night) => all + rateOn(night), 0);
  return Math.round(subtotal * 0.15);
}
`,x=v.slice(v.indexOf(`  return nights`),v.indexOf(`
export function totalOf`)),S=d(v,v.replace(x,b)),C=d(v,v.replace(x,b.replace(`round`,`floor`)));function w(){let e=a(_),[t,n]=(0,m.useState)(`down`),[o,s]=(0,m.useState)([{id:`name`,edits:d(v,y)},{id:`down`,edits:C}]),l={name:e.name,down:e.floor},f=o.filter(({state:e=`open`})=>e===`open`),g=(e,t,r)=>{s(o.map(n=>n.id===e?{...n,state:t,edits:r??n.edits}:n)),n(f.find(t=>t.id!==e)?.id)},b=e=>{let r=f.findIndex(({id:e})=>e===t);n(f[(Math.max(r,0)+e+f.length)%f.length]?.id)};return(0,h.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-10)`,width:640},onKeyDown:u({onNext:()=>b(1),onPrevious:()=>b(-1),onTake:()=>t!==void 0&&g(t,`taken`),onLeave:()=>t!==void 0&&g(t,`left`)}),children:[(0,h.jsx)(p,{showsKeys:!0,label:`price.ts`,code:v,changes:o.map(e=>({...e,reason:l[e.id]})),current:t,onCurrentChange:n,onTake:(e,t)=>g(e,`taken`,t),onLeave:e=>g(e,`left`)}),(0,h.jsx)(`div`,{children:(0,h.jsx)(c,{tone:`secondary`,size:`small`,trailing:(0,h.jsx)(r,{icon:i}),nativeButton:!1,render:(0,h.jsx)(`a`,{href:`#/coding-with-agent`}),children:e.screen})})]})}function T(){return(0,h.jsx)(p,{view:`beside`,label:`price.ts`,code:v,changes:[{id:`down`,edits:C}],style:{width:860}})}function E(){let e=a(_),[t,n]=(0,m.useState)(`down`),[r,i]=(0,m.useState)(`open`),[o,s]=(0,m.useState)(C);return(0,h.jsx)(p,{label:`price.ts`,code:v,changes:[{id:`down`,state:r,edits:o,reason:e.second,earlier:[{edits:S,reason:e.first,outcome:e.outcome}]}],current:t,onCurrentChange:n,onTake:(e,t)=>{t!==void 0&&s(t),i(`taken`)},onLeave:()=>i(`left`),style:{width:640}})}function D(){let e=a(_);return(0,h.jsx)(p,{label:`price.ts`,code:v,changes:[{id:`down`,edits:S,reason:e.workingReason,working:!0}],style:{width:640}})}function O(){return(0,h.jsx)(p,{label:`price.ts`,code:f(v,[{id:`down`,edits:C}]),shownLines:[4,5],style:{width:640}})}function k(){let e=a(_);return(0,h.jsxs)(l,{children:[(0,h.jsx)(o,{id:`in-hand`,code:{ja:`import { ArrowRight } from "lucide-react";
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
    name: "割引率に名前をつけました。",
    down: "切り捨てを、合計に対して1回だけにしました。",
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
          修正の画面で見る
        </Button>
      </div>
    </div>
  );
}`,zh:`import { ArrowRight } from "lucide-react";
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
    name: "给折扣比例起了名字。",
    down: "只对合计舍去一次零头。",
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
          在修改页面中查看
        </Button>
      </div>
    </div>
  );
}`,en:`import { ArrowRight } from "lucide-react";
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
    name: "Gives the percentage a name.",
    down: "Rounds the total down, and only once.",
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
          See it on a whole screen
        </Button>
      </div>
    </div>
  );
}`,key:`code-changes.code.in-hand`},needs:{parts:[],packages:[]},title:e.inHand,note:e.inHandNote,of:w}),(0,h.jsx)(o,{id:`beside`,code:{ja:`import { CodeChanges, editsBetween } from "./ui/code-changes";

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
}`,zh:`import { CodeChanges, editsBetween } from "./ui/code-changes";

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
}`,en:`import { CodeChanges, editsBetween } from "./ui/code-changes";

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
}`,key:`code-changes.code.beside`},needs:{parts:[],packages:[]},title:e.beside,of:T}),(0,h.jsx)(o,{id:`attempts`,code:{ja:`import { useState } from "react";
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
          reason: "領収書と同じく切り捨てます。",
          earlier: [
            {
              edits: toNearest,
              reason: "合計を四捨五入します。",
              outcome: "3泊で1円多くなりました",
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
}`,zh:`import { useState } from "react";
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
          reason: "和收据一样舍去零头。",
          earlier: [
            {
              edits: toNearest,
              reason: "对合计四舍五入。",
              outcome: "住 3 晚会多 1 分钱",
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
}`,en:`import { useState } from "react";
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
          reason: "Rounds down, as on the receipt.",
          earlier: [
            {
              edits: toNearest,
              reason: "Rounds to the nearest cent.",
              outcome: "1 cent too much for 3 nights",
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
}`,key:`code-changes.code.attempts`},needs:{parts:[],packages:[]},title:e.attempts,note:e.attemptsNote,of:E}),(0,h.jsx)(o,{id:`working`,code:{ja:`import { CodeChanges, editsBetween } from "./ui/code-changes";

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
          reason: "別の案を書いています。",
          working: true,
        },
      ]}
      style={{ width: 640 }}
    />
  );
}`,zh:`import { CodeChanges, editsBetween } from "./ui/code-changes";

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
          reason: "正在换一种写法。",
          working: true,
        },
      ]}
      style={{ width: 640 }}
    />
  );
}`,en:`import { CodeChanges, editsBetween } from "./ui/code-changes";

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
          reason: "Writing another version.",
          working: true,
        },
      ]}
      style={{ width: 640 }}
    />
  );
}`,key:`code-changes.code.working`},needs:{parts:[],packages:[]},title:e.working,of:D}),(0,h.jsx)(o,{id:`lines`,code:{ja:`import { CodeChanges, codeWith, editsBetween } from "./ui/code-changes";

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
}`,zh:`import { CodeChanges, codeWith, editsBetween } from "./ui/code-changes";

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
}`,en:`import { CodeChanges, codeWith, editsBetween } from "./ui/code-changes";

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
}`,key:`code-changes.code.lines`},needs:{parts:[],packages:[]},title:e.lines,of:O})]})}export{k as default,g as meta,_ as texts};