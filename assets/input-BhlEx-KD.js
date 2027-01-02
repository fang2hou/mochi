import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./at-sign-l4KdD6Wv.js";import{Cd as n,Kd as r,Nd as i,S as a,Vl as o,Xi as s,Yi as c,b as l,ka as u,tu as d,uu as f,x as p}from"./index-BuHgqjt0.js";import{n as m,t as h}from"./eye-D9rdAbEr.js";import{t as g}from"./plus-h80Gur3-.js";import{t as _}from"./form-Dd6DWBi5.js";var v=e(r(),1),y=f(),b={title:{ja:`テキストフィールド`,zh:`输入框`,en:`Input`},group:`fields`},x=s({ja:{basic:`基本`,withIcon:`アイコン付き`,withUnit:`単位付き`,withButton:`ボタン付き`,passwordField:`パスワード`,emailWrong:`tanaka@`,mail:`name@example.jp`,number:`会議番号`,sizesNote:`高さは40px、36px、32px、28pxの4段階です。角丸も高さに合わせて変わります。`,scene:`議題の追加`,sizes:`サイズ`,meeting:`会議名`,review:`四半期の振り返り`,enterName:`会議名を入力`,invalid:`エラー`,readOnly:`読み取り専用`,disabled:`無効`,email:`メールアドレス`,room:`会議室`,room2:`第2会議室`,budget:`予算`,tax:`税込`,password:`パスワード`,hide:`隠す`,show:`表示する`,invite:`招待リンク`,copy:`コピー`,sceneNote:`Enter で追加します。変換確定の Enter では追加されません。`,lastTime:`前回のタスクの確認`,nextTerm:`来期の体制について`,addAgenda:`議題を追加`,add:`追加`,sign:`¥`},zh:{basic:`基本用法`,withIcon:`带图标`,withUnit:`带单位`,withButton:`带按钮`,passwordField:`密码`,emailWrong:`chen@`,mail:`name@example.cn`,number:`会议号`,sizesNote:`高度分别为 40、36、32、28 px，圆角随尺寸调整。`,scene:`连续添加议题`,sizes:`尺寸`,meeting:`会议名称`,review:`季度回顾`,enterName:`输入会议名称`,invalid:`校验未通过`,readOnly:`只读`,disabled:`禁用`,email:`邮箱地址`,room:`会议室`,room2:`第二会议室`,budget:`预算`,tax:`含税`,password:`密码`,hide:`隐藏`,show:`显示`,invite:`邀请链接`,copy:`复制`,sceneNote:`按 Enter 添加；输入法打字期间按 Enter 不会误触。`,lastTime:`确认上次的待办`,nextTerm:`下一季度的分工`,addAgenda:`添加议题`,add:`添加`,sign:`¥`},en:{basic:`Basic`,withIcon:`With icon`,withUnit:`With unit`,withButton:`With button`,passwordField:`Password`,emailWrong:`james@`,mail:`name@example.com`,number:`Meeting ID`,sizesNote:`Inputs come in 40, 36, 32, and 28 px heights, with corner radius scaled to match.`,scene:`Adding items on Enter`,sizes:`Sizes`,meeting:`Meeting name`,review:`Quarterly review`,enterName:`Enter meeting name`,invalid:`Invalid`,readOnly:`Read-only`,disabled:`Disabled`,email:`Email address`,room:`Room`,room2:`Room 2`,budget:`Budget`,tax:`incl. tax`,password:`Password`,hide:`Hide`,show:`Show`,invite:`Invite link`,copy:`Copy`,sceneNote:`Pressing Enter adds the item, while pressing Enter to confirm IME text is ignored.`,lastTime:`Action items from last meeting`,nextTerm:`Next quarter’s team roles`,addAgenda:`Add item`,add:`Add`,sign:`¥`}},`input.texts`);function S(){let e=c(x);return(0,y.jsx)(u,{"aria-label":e.meeting,placeholder:e.enterName,style:{width:280}})}function C(){let e=c(x);return(0,y.jsx)(u,{type:`email`,"aria-label":e.email,placeholder:e.mail,leading:(0,y.jsx)(o,{icon:t}),style:{width:280}})}function w(){let e=c(x);return(0,y.jsx)(u,{inputMode:`numeric`,"aria-label":e.budget,defaultValue:`1,280,000`,leading:e.sign,trailing:e.tax,inputClassName:`ui-tabular`,style:{width:280}})}function T(){let e=c(x),t=`https://meet.example.com/r/4821-7703`;return(0,y.jsx)(u,{readOnly:!0,"aria-label":e.invite,value:t,leading:(0,y.jsx)(o,{icon:n}),trailing:(0,y.jsx)(d,{label:e.copy,tone:`plain`,size:`compact`,onClick:()=>void navigator.clipboard.writeText(t),children:(0,y.jsx)(o,{icon:i})}),style:{width:360}})}function E(){let e=c(x),[t,n]=(0,v.useState)(!1);return(0,y.jsx)(_,{onFormSubmit:()=>n(!1),style:{width:280},children:(0,y.jsx)(u,{type:t?`text`:`password`,"aria-label":e.password,defaultValue:`asagao-2048`,trailing:(0,y.jsx)(d,{label:t?e.hide:e.show,tone:`plain`,size:`compact`,onClick:()=>n(!t),children:(0,y.jsx)(o,{icon:t?m:h})})})})}function D(){let e=c(x);return(0,y.jsx)(u,{"aria-invalid":!0,"aria-label":e.email,defaultValue:e.emailWrong,style:{width:280}})}function O(){let e=c(x);return(0,y.jsx)(u,{readOnly:!0,"aria-label":e.number,defaultValue:`4821-7703`,style:{width:280}})}function k(){let e=c(x);return(0,y.jsx)(u,{disabled:!0,"aria-label":e.room,defaultValue:e.room2,style:{width:280}})}function A(){let e=c(x);return(0,y.jsxs)(a,{by:`size`,wide:!0,children:[(0,y.jsx)(u,{size:`large`,"aria-label":e.meeting,defaultValue:e.review}),(0,y.jsx)(u,{size:`regular`,"aria-label":e.meeting,defaultValue:e.review}),(0,y.jsx)(u,{size:`small`,"aria-label":e.meeting,defaultValue:e.review}),(0,y.jsx)(u,{size:`compact`,"aria-label":e.meeting,defaultValue:e.review})]})}function j(){let e=c(x),[t,n]=(0,v.useState)([e.lastTime,e.nextTerm]),[r,i]=(0,v.useState)(``),a=()=>{r.trim()!==``&&(n([...t,r.trim()]),i(``))};return(0,y.jsxs)(`div`,{style:{width:360},children:[(0,y.jsx)(`ul`,{style:{margin:`0 0 var(--space-6)`,paddingInlineStart:`1.4em`},children:t.map((e,t)=>(0,y.jsx)(`li`,{children:e},t))}),(0,y.jsx)(u,{"aria-label":e.addAgenda,placeholder:e.addAgenda,value:r,onValueChange:i,onEnter:a,trailing:(0,y.jsx)(d,{label:e.add,tone:`plain`,size:`compact`,disabled:r.trim()===``,onClick:a,children:(0,y.jsx)(o,{icon:g})})})]})}function M(){let e=c(x);return(0,y.jsxs)(p,{children:[(0,y.jsx)(l,{id:`basic`,code:{ja:`import { Input } from "./ui/input";

export function Basic() {
  return (
    <Input
      aria-label="会議名"
      placeholder="会議名を入力"
      style={{ width: 280 }}
    />
  );
}`,zh:`import { Input } from "./ui/input";

export function Basic() {
  return (
    <Input
      aria-label="会议名称"
      placeholder="输入会议名称"
      style={{ width: 280 }}
    />
  );
}`,en:`import { Input } from "./ui/input";

export function Basic() {
  return (
    <Input
      aria-label="Meeting name"
      placeholder="Enter meeting name"
      style={{ width: 280 }}
    />
  );
}`,key:`input.code.basic`},needs:{parts:[],packages:[]},title:e.basic,of:S}),(0,y.jsx)(l,{id:`with-icon`,code:{ja:`import { AtSign } from "lucide-react";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function WithIcon() {
  return (
    <Input
      type="email"
      aria-label="メールアドレス"
      placeholder="name@example.jp"
      leading={<Icon icon={AtSign} />}
      style={{ width: 280 }}
    />
  );
}`,zh:`import { AtSign } from "lucide-react";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function WithIcon() {
  return (
    <Input
      type="email"
      aria-label="邮箱地址"
      placeholder="name@example.cn"
      leading={<Icon icon={AtSign} />}
      style={{ width: 280 }}
    />
  );
}`,en:`import { AtSign } from "lucide-react";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function WithIcon() {
  return (
    <Input
      type="email"
      aria-label="Email address"
      placeholder="name@example.com"
      leading={<Icon icon={AtSign} />}
      style={{ width: 280 }}
    />
  );
}`,key:`input.code.with-icon`},needs:{parts:[],packages:[]},title:e.withIcon,of:C}),(0,y.jsx)(l,{id:`with-unit`,code:{ja:`import { Input } from "./ui/input";

export function WithUnit() {
  return (
    <Input
      inputMode="numeric"
      aria-label="予算"
      defaultValue="1,280,000"
      leading="¥"
      trailing="税込"
      inputClassName="ui-tabular"
      style={{ width: 280 }}
    />
  );
}`,zh:`import { Input } from "./ui/input";

export function WithUnit() {
  return (
    <Input
      inputMode="numeric"
      aria-label="预算"
      defaultValue="1,280,000"
      leading="¥"
      trailing="含税"
      inputClassName="ui-tabular"
      style={{ width: 280 }}
    />
  );
}`,en:`import { Input } from "./ui/input";

export function WithUnit() {
  return (
    <Input
      inputMode="numeric"
      aria-label="Budget"
      defaultValue="1,280,000"
      leading="¥"
      trailing="incl. tax"
      inputClassName="ui-tabular"
      style={{ width: 280 }}
    />
  );
}`,key:`input.code.with-unit`},needs:{parts:[],packages:[]},title:e.withUnit,of:w}),(0,y.jsx)(l,{id:`with-button`,code:{ja:`import { Copy, Link } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function WithButton() {
  const link = "https://meet.example.com/r/4821-7703";
  return (
    <Input
      readOnly
      aria-label="招待リンク"
      value={link}
      leading={<Icon icon={Link} />}
      trailing={
        <IconButton
          label="コピー"
          tone="plain"
          size="compact"
          onClick={() => void navigator.clipboard.writeText(link)}
        >
          <Icon icon={Copy} />
        </IconButton>
      }
      style={{ width: 360 }}
    />
  );
}`,zh:`import { Copy, Link } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function WithButton() {
  const link = "https://meet.example.com/r/4821-7703";
  return (
    <Input
      readOnly
      aria-label="邀请链接"
      value={link}
      leading={<Icon icon={Link} />}
      trailing={
        <IconButton
          label="复制"
          tone="plain"
          size="compact"
          onClick={() => void navigator.clipboard.writeText(link)}
        >
          <Icon icon={Copy} />
        </IconButton>
      }
      style={{ width: 360 }}
    />
  );
}`,en:`import { Copy, Link } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function WithButton() {
  const link = "https://meet.example.com/r/4821-7703";
  return (
    <Input
      readOnly
      aria-label="Invite link"
      value={link}
      leading={<Icon icon={Link} />}
      trailing={
        <IconButton
          label="Copy"
          tone="plain"
          size="compact"
          onClick={() => void navigator.clipboard.writeText(link)}
        >
          <Icon icon={Copy} />
        </IconButton>
      }
      style={{ width: 360 }}
    />
  );
}`,key:`input.code.with-button`},needs:{parts:[`button`],packages:[]},title:e.withButton,of:T}),(0,y.jsx)(l,{id:`password`,code:{ja:`import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Form } from "./ui/form";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function Password() {
  const [shown, setShown] = useState(false);
  return (
    <Form onFormSubmit={() => setShown(false)} style={{ width: 280 }}>
      <Input
        type={shown ? "text" : "password"}
        aria-label="パスワード"
        defaultValue="asagao-2048"
        trailing={
          <IconButton
            label={shown ? "隠す" : "表示する"}
            tone="plain"
            size="compact"
            onClick={() => setShown(!shown)}
          >
            <Icon icon={shown ? EyeOff : Eye} />
          </IconButton>
        }
      />
    </Form>
  );
}`,zh:`import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Form } from "./ui/form";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function Password() {
  const [shown, setShown] = useState(false);
  return (
    <Form onFormSubmit={() => setShown(false)} style={{ width: 280 }}>
      <Input
        type={shown ? "text" : "password"}
        aria-label="密码"
        defaultValue="asagao-2048"
        trailing={
          <IconButton
            label={shown ? "隐藏" : "显示"}
            tone="plain"
            size="compact"
            onClick={() => setShown(!shown)}
          >
            <Icon icon={shown ? EyeOff : Eye} />
          </IconButton>
        }
      />
    </Form>
  );
}`,en:`import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Form } from "./ui/form";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function Password() {
  const [shown, setShown] = useState(false);
  return (
    <Form onFormSubmit={() => setShown(false)} style={{ width: 280 }}>
      <Input
        type={shown ? "text" : "password"}
        aria-label="Password"
        defaultValue="asagao-2048"
        trailing={
          <IconButton
            label={shown ? "Hide" : "Show"}
            tone="plain"
            size="compact"
            onClick={() => setShown(!shown)}
          >
            <Icon icon={shown ? EyeOff : Eye} />
          </IconButton>
        }
      />
    </Form>
  );
}`,key:`input.code.password`},needs:{parts:[`button`,`form`],packages:[]},title:e.passwordField,of:E}),(0,y.jsx)(l,{id:`invalid`,code:{ja:`import { Input } from "./ui/input";

export function Invalid() {
  return (
    <Input
      aria-invalid
      aria-label="メールアドレス"
      defaultValue="tanaka@"
      style={{ width: 280 }}
    />
  );
}`,zh:`import { Input } from "./ui/input";

export function Invalid() {
  return (
    <Input
      aria-invalid
      aria-label="邮箱地址"
      defaultValue="chen@"
      style={{ width: 280 }}
    />
  );
}`,en:`import { Input } from "./ui/input";

export function Invalid() {
  return (
    <Input
      aria-invalid
      aria-label="Email address"
      defaultValue="james@"
      style={{ width: 280 }}
    />
  );
}`,key:`input.code.invalid`},needs:{parts:[],packages:[]},title:e.invalid,of:D}),(0,y.jsx)(l,{id:`read-only`,code:{ja:`import { Input } from "./ui/input";

export function ReadOnly() {
  return (
    <Input
      readOnly
      aria-label="会議番号"
      defaultValue="4821-7703"
      style={{ width: 280 }}
    />
  );
}`,zh:`import { Input } from "./ui/input";

export function ReadOnly() {
  return (
    <Input
      readOnly
      aria-label="会议号"
      defaultValue="4821-7703"
      style={{ width: 280 }}
    />
  );
}`,en:`import { Input } from "./ui/input";

export function ReadOnly() {
  return (
    <Input
      readOnly
      aria-label="Meeting ID"
      defaultValue="4821-7703"
      style={{ width: 280 }}
    />
  );
}`,key:`input.code.read-only`},needs:{parts:[],packages:[]},title:e.readOnly,of:O}),(0,y.jsx)(l,{id:`disabled`,code:{ja:`import { Input } from "./ui/input";

export function Disabled() {
  return (
    <Input
      disabled
      aria-label="会議室"
      defaultValue="第2会議室"
      style={{ width: 280 }}
    />
  );
}`,zh:`import { Input } from "./ui/input";

export function Disabled() {
  return (
    <Input
      disabled
      aria-label="会议室"
      defaultValue="第二会议室"
      style={{ width: 280 }}
    />
  );
}`,en:`import { Input } from "./ui/input";

export function Disabled() {
  return (
    <Input
      disabled
      aria-label="Room"
      defaultValue="Room 2"
      style={{ width: 280 }}
    />
  );
}`,key:`input.code.disabled`},needs:{parts:[],packages:[]},title:e.disabled,of:k}),(0,y.jsx)(l,{id:`sizes`,code:{ja:`import { Input } from "./ui/input";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Input size="large" aria-label="会議名" defaultValue="四半期の振り返り" />
      <Input
        size="regular"
        aria-label="会議名"
        defaultValue="四半期の振り返り"
      />
      <Input size="small" aria-label="会議名" defaultValue="四半期の振り返り" />
      <Input
        size="compact"
        aria-label="会議名"
        defaultValue="四半期の振り返り"
      />
    </div>
  );
}`,zh:`import { Input } from "./ui/input";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Input size="large" aria-label="会议名称" defaultValue="季度回顾" />
      <Input size="regular" aria-label="会议名称" defaultValue="季度回顾" />
      <Input size="small" aria-label="会议名称" defaultValue="季度回顾" />
      <Input size="compact" aria-label="会议名称" defaultValue="季度回顾" />
    </div>
  );
}`,en:`import { Input } from "./ui/input";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Input
        size="large"
        aria-label="Meeting name"
        defaultValue="Quarterly review"
      />
      <Input
        size="regular"
        aria-label="Meeting name"
        defaultValue="Quarterly review"
      />
      <Input
        size="small"
        aria-label="Meeting name"
        defaultValue="Quarterly review"
      />
      <Input
        size="compact"
        aria-label="Meeting name"
        defaultValue="Quarterly review"
      />
    </div>
  );
}`,key:`input.code.sizes`},needs:{parts:[],packages:[]},title:e.sizes,note:e.sizesNote,of:A}),(0,y.jsx)(l,{id:`agenda`,code:{ja:`import { Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function Agenda() {
  const [items, setItems] = useState([
    "前回のタスクの確認",
    "来期の体制について",
  ]);
  const [text, setText] = useState("");
  const add = () => {
    if (text.trim() === "") return;
    setItems([...items, text.trim()]);
    setText("");
  };
  return (
    <div style={{ width: 360 }}>
      <ul style={{ margin: "0 0 var(--space-6)", paddingInlineStart: "1.4em" }}>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <Input
        aria-label="議題を追加"
        placeholder="議題を追加"
        value={text}
        onValueChange={setText}
        onEnter={add}
        trailing={
          <IconButton
            label="追加"
            tone="plain"
            size="compact"
            disabled={text.trim() === ""}
            onClick={add}
          >
            <Icon icon={Plus} />
          </IconButton>
        }
      />
    </div>
  );
}`,zh:`import { Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function Agenda() {
  const [items, setItems] = useState(["确认上次的待办", "下一季度的分工"]);
  const [text, setText] = useState("");
  const add = () => {
    if (text.trim() === "") return;
    setItems([...items, text.trim()]);
    setText("");
  };
  return (
    <div style={{ width: 360 }}>
      <ul style={{ margin: "0 0 var(--space-6)", paddingInlineStart: "1.4em" }}>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <Input
        aria-label="添加议题"
        placeholder="添加议题"
        value={text}
        onValueChange={setText}
        onEnter={add}
        trailing={
          <IconButton
            label="添加"
            tone="plain"
            size="compact"
            disabled={text.trim() === ""}
            onClick={add}
          >
            <Icon icon={Plus} />
          </IconButton>
        }
      />
    </div>
  );
}`,en:`import { Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function Agenda() {
  const [items, setItems] = useState([
    "Action items from last meeting",
    "Next quarter’s team roles",
  ]);
  const [text, setText] = useState("");
  const add = () => {
    if (text.trim() === "") return;
    setItems([...items, text.trim()]);
    setText("");
  };
  return (
    <div style={{ width: 360 }}>
      <ul style={{ margin: "0 0 var(--space-6)", paddingInlineStart: "1.4em" }}>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <Input
        aria-label="Add item"
        placeholder="Add item"
        value={text}
        onValueChange={setText}
        onEnter={add}
        trailing={
          <IconButton
            label="Add"
            tone="plain"
            size="compact"
            disabled={text.trim() === ""}
            onClick={add}
          >
            <Icon icon={Plus} />
          </IconButton>
        }
      />
    </div>
  );
}`,key:`input.code.agenda`},needs:{parts:[`button`],packages:[]},title:e.scene,note:e.sceneNote,of:j})]})}export{M as default,b as meta,x as texts};