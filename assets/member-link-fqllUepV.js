import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Cr as t,Kd as n,S as r,T as i,Vr as a,Wr as o,Xi as s,Yi as c,b as l,eu as u,f as d,m as f,qr as p,s as m,u as h,uu as g,w as _,x as v,xr as y,y as b}from"./index-BuHgqjt0.js";import{t as x}from"./member-card-DShmoYyu.js";import{t as S}from"./member-link-BFmOga4D.js";var C=e(n(),1),w=g(),T={title:{ja:`会員証の連携`,zh:`绑定会员卡`,en:`Link a member card`},group:`shopping`},E=s({ja:{link:`会員証を連携する`,linkNote:`任意の15桁を入力するか読み取りボタンを押してください。桁数がそろうとonCheckが呼ばれます。`,problems:`連携できないとき`,problemsNote:`エラー時も入力した番号は消えないため、入れ直す必要がありません。`,checkDigit:`入力ミスの検出`,checkDigitNote:`チェックデジットの計算式が公開されている場合のみ、ruleのcheckを設定します。この例では末尾が8なら正解です。`,unlinking:`連携の解除と取り消し`,advice:`原因を具体的に伝える`,adviceDo:`連携できない理由を示し、入力された番号はそのまま残します。`,adviceDont:`曖昧なエラー文で入力欄まで空になると、何が悪かったのかわかりません。`,vague:`エラーが発生しました。`,heading:`会員証を連携`,programme:`ヤオトモポイント`,second:`セガワ薬局`,shop:`ヤオトモ`,linkIt:`この会員証を連携`,linkedCards:`連携済みの会員証`,linkedSince:`2026年5月12日に連携`,linkedLater:`2026年9月3日に連携`,unlinked:`連携を解除しました`,unlink:`連携解除`,undo:`元に戻す`,digits:15,number:`290071385642017`,currency:`JPY`,points:1240,worth:1240},zh:{link:`绑定会员卡`,linkNote:`输入任意 16 位数字，或点击扫码按钮。输满位数后会自动触发 onCheck。`,problems:`绑定失败`,problemsNote:`出错时卡号会保留在输入框中，无需重新输入。`,checkDigit:`校验位查错`,checkDigitNote:`仅当积分计划公开了校验位算法时，才在 rule 中配置 check。此例最后一位应为 8。`,unlinking:`解绑与撤销`,advice:`写明具体原因`,adviceDo:`说明无法绑定的原因，并保留已输入的卡号。`,adviceDont:`提示含糊又清空输入框，只会让人无从下手。`,vague:`出错了。`,heading:`绑定会员卡`,programme:`民丰超市积分`,second:`九点咖啡`,shop:`民丰超市`,linkIt:`绑定此卡`,linkedCards:`已绑定的会员卡`,linkedSince:`2026年5月12日绑定`,linkedLater:`2026年9月3日绑定`,unlinked:`已解绑`,unlink:`解绑`,undo:`撤销`,digits:16,number:`2908610374925186`,currency:`CNY`,points:2300,worth:23},en:{link:`Link a card`,linkNote:`Enter any 12 digits or use the scan button. onCheck runs as soon as the number is complete.`,problems:`Error states`,problemsNote:`The number stays in the field so nobody has to retype it.`,checkDigit:`Check-digit typos`,checkDigitNote:`Set check in rule only when the program publishes its check-digit formula. Here, the last digit must be 8.`,unlinking:`Unlink and undo`,advice:`Say what went wrong`,adviceDo:`State the reason and keep the number in the field.`,adviceDont:`A vague error and a cleared field leave people guessing.`,vague:`Something went wrong.`,heading:`Link a member card`,programme:`Mabry's Points`,second:`Sutton Drugs`,shop:`Mabry's Market`,linkIt:`Link this card`,linkedCards:`Linked cards`,linkedSince:`Linked May 12, 2026`,linkedLater:`Linked Sep 3, 2026`,unlinked:`Unlinked`,unlink:`Unlink`,undo:`Undo`,digits:12,number:`441820365517`,currency:`USD`,points:1240,worth:12.4}},`member-link.texts`),D=()=>void 0;function O(){let e=c(E),[n,r]=(0,C.useState)(``),[i,s]=(0,C.useState)(`idle`),l=(0,C.useRef)(0),{state:u,run:d}=t(),f=()=>{l.current+=1;let e=l.current;s(`checking`),setTimeout(()=>{e===l.current&&s(`found`)},1100)};return(0,w.jsxs)(a,{style:{width:400},children:[(0,w.jsx)(o,{children:(0,w.jsx)(p,{children:e.heading})}),(0,w.jsxs)(S,{name:e.programme,value:n,rule:{digits:e.digits},state:i,onValueChange:e=>{l.current+=1,r(e),s(`idle`)},onCheck:f,onScan:()=>{r(e.number),f()},children:[(0,w.jsx)(x,{name:e.programme,color:`var(--color-warning)`,number:n,points:e.points,worth:e.worth,currency:e.currency}),(0,w.jsx)(y,{tone:`primary`,feedback:u,onClick:()=>void d(()=>new Promise(e=>setTimeout(e,900))),children:e.linkIt})]})]})}function k(){let e=c(E);return(0,w.jsxs)(r,{by:`state`,wide:!0,children:[(0,w.jsx)(S,{state:`taken`,name:e.programme,value:e.number,rule:{digits:e.digits},onValueChange:D,onCheck:D,style:{minHeight:198}}),(0,w.jsx)(S,{state:`missing`,name:e.programme,value:e.number,rule:{digits:e.digits},onValueChange:D,onCheck:D,style:{minHeight:198}}),(0,w.jsx)(S,{state:`down`,name:e.programme,value:e.number,rule:{digits:e.digits},onValueChange:D,onCheck:D,style:{minHeight:198}})]})}function A(){let e=c(E),[t,n]=(0,C.useState)(`2938105746091`);return(0,w.jsx)(S,{name:e.shop,value:t,rule:{digits:13,groups:[1,6,6],check:`ean`},state:`idle`,onValueChange:n,onCheck:D,style:{width:360}})}function j(){let e=c(E),[t,n]=(0,C.useState)([`second`]),r=[{id:`first`,name:e.programme,note:e.linkedSince},{id:`second`,name:e.second,note:e.linkedLater}];return(0,w.jsx)(m,{divided:!0,"aria-label":e.linkedCards,style:{width:400},children:r.map(({id:r,name:i,note:a})=>{let o=t.includes(r);return(0,w.jsx)(h,{children:(0,w.jsxs)(d,{render:(0,w.jsx)(`div`,{}),children:[(0,w.jsx)(f,{title:i,description:o?e.unlinked:a}),(0,w.jsx)(u,{tone:o?`secondary`:`ghost`,size:`small`,style:{minWidth:88},onClick:()=>n(o?t.filter(e=>e!==r):[...t,r]),children:o?e.undo:e.unlink})]})},r)})})}function M(){let e=c(E),[t,n]=(0,C.useState)(e.number),[r,i]=(0,C.useState)(`taken`);return(0,w.jsx)(S,{state:r,name:e.programme,value:t,rule:{digits:e.digits},onValueChange:e=>{n(e),i(`idle`)},onCheck:()=>i(`taken`)})}function N(){let e=c(E),[t,n]=(0,C.useState)(``),[r,i]=(0,C.useState)(`missing`);return(0,w.jsx)(S,{state:r,name:e.programme,value:t,rule:{digits:e.digits},texts:{missing:e.vague},onValueChange:e=>{n(e),i(`idle`)},onCheck:()=>{n(``),i(`missing`)}})}function P(){let e=c(E);return(0,w.jsxs)(v,{showsMarks:!0,children:[(0,w.jsx)(l,{id:`link-a-card`,code:{ja:`import { useRef, useState } from "react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { MemberCard } from "./ui/member-card";
import { MemberLink, type MemberLinkState } from "./ui/member-link";

export function LinkACard() {
  const [number, setNumber] = useState("");
  const [state, setState] = useState<MemberLinkState>("idle");
  const asked = useRef(0);
  const { state: linking, run } = useFeedback();
  const check = () => {
    asked.current += 1;
    const question = asked.current;
    setState("checking");
    setTimeout(() => {
      if (question === asked.current) setState("found");
    }, 1100);
  };
  return (
    <Card style={{ width: 400 }}>
      <CardHeader>
        <CardTitle>会員証を連携</CardTitle>
      </CardHeader>
      <MemberLink
        name="ヤオトモポイント"
        value={number}
        rule={{ digits: 15 }}
        state={state}
        onValueChange={(next) => {
          asked.current += 1;
          setNumber(next);
          setState("idle");
        }}
        onCheck={check}
        onScan={() => {
          setNumber("290071385642017");
          check();
        }}
      >
        <MemberCard
          name="ヤオトモポイント"
          color="var(--color-warning)"
          number={number}
          points={1240}
          worth={1240}
          currency="JPY"
        />
        <FeedbackButton
          tone="primary"
          feedback={linking}
          onClick={() =>
            void run(() => new Promise<void>((done) => setTimeout(done, 900)))
          }
        >
          この会員証を連携
        </FeedbackButton>
      </MemberLink>
    </Card>
  );
}`,zh:`import { useRef, useState } from "react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { MemberCard } from "./ui/member-card";
import { MemberLink, type MemberLinkState } from "./ui/member-link";

export function LinkACard() {
  const [number, setNumber] = useState("");
  const [state, setState] = useState<MemberLinkState>("idle");
  const asked = useRef(0);
  const { state: linking, run } = useFeedback();
  const check = () => {
    asked.current += 1;
    const question = asked.current;
    setState("checking");
    setTimeout(() => {
      if (question === asked.current) setState("found");
    }, 1100);
  };
  return (
    <Card style={{ width: 400 }}>
      <CardHeader>
        <CardTitle>绑定会员卡</CardTitle>
      </CardHeader>
      <MemberLink
        name="民丰超市积分"
        value={number}
        rule={{ digits: 16 }}
        state={state}
        onValueChange={(next) => {
          asked.current += 1;
          setNumber(next);
          setState("idle");
        }}
        onCheck={check}
        onScan={() => {
          setNumber("2908610374925186");
          check();
        }}
      >
        <MemberCard
          name="民丰超市积分"
          color="var(--color-warning)"
          number={number}
          points={2300}
          worth={23}
          currency="CNY"
        />
        <FeedbackButton
          tone="primary"
          feedback={linking}
          onClick={() =>
            void run(() => new Promise<void>((done) => setTimeout(done, 900)))
          }
        >
          绑定此卡
        </FeedbackButton>
      </MemberLink>
    </Card>
  );
}`,en:`import { useRef, useState } from "react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { MemberCard } from "./ui/member-card";
import { MemberLink, type MemberLinkState } from "./ui/member-link";

export function LinkACard() {
  const [number, setNumber] = useState("");
  const [state, setState] = useState<MemberLinkState>("idle");
  const asked = useRef(0);
  const { state: linking, run } = useFeedback();
  const check = () => {
    asked.current += 1;
    const question = asked.current;
    setState("checking");
    setTimeout(() => {
      if (question === asked.current) setState("found");
    }, 1100);
  };
  return (
    <Card style={{ width: 400 }}>
      <CardHeader>
        <CardTitle>Link a member card</CardTitle>
      </CardHeader>
      <MemberLink
        name="Mabry's Points"
        value={number}
        rule={{ digits: 12 }}
        state={state}
        onValueChange={(next) => {
          asked.current += 1;
          setNumber(next);
          setState("idle");
        }}
        onCheck={check}
        onScan={() => {
          setNumber("441820365517");
          check();
        }}
      >
        <MemberCard
          name="Mabry's Points"
          color="var(--color-warning)"
          number={number}
          points={1240}
          worth={12.4}
          currency="USD"
        />
        <FeedbackButton
          tone="primary"
          feedback={linking}
          onClick={() =>
            void run(() => new Promise<void>((done) => setTimeout(done, 900)))
          }
        >
          Link this card
        </FeedbackButton>
      </MemberLink>
    </Card>
  );
}`,key:`member-link.code.link-a-card`},needs:{parts:[`card`,`member-card`],packages:[]},title:e.link,note:e.linkNote,ground:`desk`,of:O}),(0,w.jsx)(l,{id:`problems`,code:{ja:`import { MemberLink } from "./ui/member-link";

const nothing = () => undefined;

export function Problems() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <MemberLink
        state="taken"
        name="ヤオトモポイント"
        value="290071385642017"
        rule={{ digits: 15 }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
      <MemberLink
        state="missing"
        name="ヤオトモポイント"
        value="290071385642017"
        rule={{ digits: 15 }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
      <MemberLink
        state="down"
        name="ヤオトモポイント"
        value="290071385642017"
        rule={{ digits: 15 }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
    </div>
  );
}`,zh:`import { MemberLink } from "./ui/member-link";

const nothing = () => undefined;

export function Problems() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <MemberLink
        state="taken"
        name="民丰超市积分"
        value="2908610374925186"
        rule={{ digits: 16 }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
      <MemberLink
        state="missing"
        name="民丰超市积分"
        value="2908610374925186"
        rule={{ digits: 16 }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
      <MemberLink
        state="down"
        name="民丰超市积分"
        value="2908610374925186"
        rule={{ digits: 16 }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
    </div>
  );
}`,en:`import { MemberLink } from "./ui/member-link";

const nothing = () => undefined;

export function Problems() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <MemberLink
        state="taken"
        name="Mabry's Points"
        value="441820365517"
        rule={{ digits: 12 }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
      <MemberLink
        state="missing"
        name="Mabry's Points"
        value="441820365517"
        rule={{ digits: 12 }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
      <MemberLink
        state="down"
        name="Mabry's Points"
        value="441820365517"
        rule={{ digits: 12 }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
    </div>
  );
}`,key:`member-link.code.problems`},needs:{parts:[],packages:[]},title:e.problems,note:e.problemsNote,of:k}),(0,w.jsx)(l,{id:`check-digit`,code:{ja:`import { useState } from "react";
import { MemberLink } from "./ui/member-link";

const nothing = () => undefined;

export function CheckDigit() {
  const [number, setNumber] = useState("2938105746091");
  return (
    <MemberLink
      name="ヤオトモ"
      value={number}
      rule={{ digits: 13, groups: [1, 6, 6], check: "ean" }}
      state="idle"
      onValueChange={setNumber}
      onCheck={nothing}
      style={{ width: 360 }}
    />
  );
}`,zh:`import { useState } from "react";
import { MemberLink } from "./ui/member-link";

const nothing = () => undefined;

export function CheckDigit() {
  const [number, setNumber] = useState("2938105746091");
  return (
    <MemberLink
      name="民丰超市"
      value={number}
      rule={{ digits: 13, groups: [1, 6, 6], check: "ean" }}
      state="idle"
      onValueChange={setNumber}
      onCheck={nothing}
      style={{ width: 360 }}
    />
  );
}`,en:`import { useState } from "react";
import { MemberLink } from "./ui/member-link";

const nothing = () => undefined;

export function CheckDigit() {
  const [number, setNumber] = useState("2938105746091");
  return (
    <MemberLink
      name="Mabry's Market"
      value={number}
      rule={{ digits: 13, groups: [1, 6, 6], check: "ean" }}
      state="idle"
      onValueChange={setNumber}
      onCheck={nothing}
      style={{ width: 360 }}
    />
  );
}`,key:`member-link.code.check-digit`},needs:{parts:[],packages:[]},title:e.checkDigit,note:e.checkDigitNote,of:A}),(0,w.jsx)(l,{id:`unlink`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Unlink() {
  const [unlinked, setUnlinked] = useState<readonly string[]>(["second"]);
  const cards = [
    { id: "first", name: "ヤオトモポイント", note: "2026年5月12日に連携" },
    { id: "second", name: "セガワ薬局", note: "2026年9月3日に連携" },
  ];
  return (
    <List divided aria-label="連携済みの会員証" style={{ width: 400 }}>
      {cards.map(({ id, name, note }) => {
        const isUnlinked = unlinked.includes(id);
        return (
          <ListItem key={id}>
            <ListRow render={<div />}>
              <ListText
                title={name}
                description={isUnlinked ? "連携を解除しました" : note}
              />
              <Button
                tone={isUnlinked ? "secondary" : "ghost"}
                size="small"
                style={{ minWidth: 88 }}
                onClick={() =>
                  setUnlinked(
                    isUnlinked
                      ? unlinked.filter((each) => each !== id)
                      : [...unlinked, id],
                  )
                }
              >
                {isUnlinked ? "元に戻す" : "連携解除"}
              </Button>
            </ListRow>
          </ListItem>
        );
      })}
    </List>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Unlink() {
  const [unlinked, setUnlinked] = useState<readonly string[]>(["second"]);
  const cards = [
    { id: "first", name: "民丰超市积分", note: "2026年5月12日绑定" },
    { id: "second", name: "九点咖啡", note: "2026年9月3日绑定" },
  ];
  return (
    <List divided aria-label="已绑定的会员卡" style={{ width: 400 }}>
      {cards.map(({ id, name, note }) => {
        const isUnlinked = unlinked.includes(id);
        return (
          <ListItem key={id}>
            <ListRow render={<div />}>
              <ListText
                title={name}
                description={isUnlinked ? "已解绑" : note}
              />
              <Button
                tone={isUnlinked ? "secondary" : "ghost"}
                size="small"
                style={{ minWidth: 88 }}
                onClick={() =>
                  setUnlinked(
                    isUnlinked
                      ? unlinked.filter((each) => each !== id)
                      : [...unlinked, id],
                  )
                }
              >
                {isUnlinked ? "撤销" : "解绑"}
              </Button>
            </ListRow>
          </ListItem>
        );
      })}
    </List>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Unlink() {
  const [unlinked, setUnlinked] = useState<readonly string[]>(["second"]);
  const cards = [
    { id: "first", name: "Mabry's Points", note: "Linked May 12, 2026" },
    { id: "second", name: "Sutton Drugs", note: "Linked Sep 3, 2026" },
  ];
  return (
    <List divided aria-label="Linked cards" style={{ width: 400 }}>
      {cards.map(({ id, name, note }) => {
        const isUnlinked = unlinked.includes(id);
        return (
          <ListItem key={id}>
            <ListRow render={<div />}>
              <ListText
                title={name}
                description={isUnlinked ? "Unlinked" : note}
              />
              <Button
                tone={isUnlinked ? "secondary" : "ghost"}
                size="small"
                style={{ minWidth: 88 }}
                onClick={() =>
                  setUnlinked(
                    isUnlinked
                      ? unlinked.filter((each) => each !== id)
                      : [...unlinked, id],
                  )
                }
              >
                {isUnlinked ? "Undo" : "Unlink"}
              </Button>
            </ListRow>
          </ListItem>
        );
      })}
    </List>
  );
}`,key:`member-link.code.unlink`},needs:{parts:[`list`],packages:[]},title:e.unlinking,of:j}),(0,w.jsxs)(b,{title:e.advice,children:[(0,w.jsx)(_,{note:e.adviceDo,children:(0,w.jsx)(M,{})}),(0,w.jsx)(i,{note:e.adviceDont,children:(0,w.jsx)(N,{})})]})]})}export{P as default,T as meta,E as texts};