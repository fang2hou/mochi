import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Xi as t,Zi as n,b as r,du as i,qd as a,x as o}from"./index-eVpQbN2Q.js";import{t as s}from"./agent-field-CV3znb-D.js";var c=e(a(),1),l=i(),u={title:{ja:`AI抽出フィールド`,zh:`AI 提取字段`,en:`AI-extracted field`},group:`evidence`},d=n({ja:{readings:`読み取り候補の選択`,readingsNote:`判断がつかない項目には readings で候補を渡します。クリックひとつで値が確定し、編集が閉じます。`,long:`長い番号の比較`,longNote:`長い番号は数桁ずつ区切り、候補間で異なる数字を強調します。`,tax:`登録番号`,taxValue:`T8180001062418`,taxOther:`T3180001062418`,taxAsks:`この番号での登録が見当たりません。証明書のフッターには別の数字が印字されています。`,found:`登録あり`,notFound:`登録なし`,footer:`証明書のフッター`,table:`証明書の表`,changed:`登録情報の更新`,changedNote:`before と source を渡すと、以前の登録値と新しい値の抽出元を並べて表示します。`,certain:`確度の高い値`,certainNote:`asks を渡さない項目は控えめに表示されます。クリックすれば手動で修正できます。`,empty:`該当なし`,choice:`選択肢のみに限定`,choiceNote:`onlyReadings を指定すると自由入力欄を非表示にします。`,checked:`確認済みと修正済み`,readOnly:`読み取り専用`,amount:`金額`,amountValue:`¥3,880`,amountOther:`¥3,380`,amountAsks:`レシートの合計欄とカード支払額が一致しません。明細の合計はカード支払額と同じ3,880円です。`,amountNote:`明細の合計と一致`,street:`番地・建物名`,streetValue:`錦2-14-8 錦ビル5F`,streetBefore:`栄3-8-12 栄南ビル3F`,streetAsks:`6月に移転しています。マスタは旧住所のままです。`,streetSource:`履歴事項全部証明書`,changedFlag:`変更あり`,city:`市区町村`,cityValue:`名古屋市中区`,phone:`電話番号`,phoneAsks:`提出書類から電話番号が見つかりませんでした。`,missingFlag:`未記載`,category:`経費科目`,client:`接待交際費`,travel:`会議費`,categoryAsks:`2名分の昼食です。直前に取引先との打ち合わせが入っています。`,contact:`担当者`,contactValue:`高橋 健一`,contactCorrection:`佐々木 美咲`},zh:{readings:`从候选值中选择`,readingsNote:`无法确定字段值时，将候选值传给 readings。选中一项后，字段采用该值并收起。`,long:`分组比对长编号`,longNote:`长编号会分段显示，并标出存在差异的数字。`,tax:`纳税人识别号`,taxValue:`913304026971418275`,taxOther:`913304026971413275`,taxAsks:`未查到该编号对应的企业，营业执照页脚印的是另一个数字。`,found:`已查到登记`,notFound:`未查到登记`,footer:`营业执照页脚`,table:`营业执照表格`,changed:`对比变更内容`,changedNote:`用 before 显示修改前的内容，用 source 标注新内容的来源。`,certain:`已确定的值`,certainNote:`未传入 asks 时，不显示待核对提示。提供 onCheck 后，可展开字段并手动修改。`,empty:`未提取到内容`,choice:`固定候选项`,choiceNote:`开启 onlyReadings 后不显示自由输入框。`,checked:`已核对与已修改`,readOnly:`只读状态`,amount:`金额`,amountValue:`¥128.00`,amountOther:`¥123.00`,amountAsks:`小票合计行与刷卡金额不一致。明细相加为 128 元，与刷卡金额一致。`,amountNote:`与明细一致`,street:`详细地址`,streetValue:`南湖区凌公塘路 215 号`,streetBefore:`秀洲区洪兴路 88 号`,streetAsks:`对方今年 6 月搬迁了，系统里还是旧地址。`,streetSource:`营业执照`,changedFlag:`已变更`,city:`城市`,cityValue:`嘉兴市`,phone:`电话`,phoneAsks:`材料中未找到电话号码。`,missingFlag:`缺失`,category:`费用类别`,client:`业务招待`,travel:`差旅餐费`,categoryAsks:`双人午餐，餐前刚结束一场客户会议。`,contact:`联系人`,contactValue:`周明远`,contactCorrection:`林舒雅`},en:{readings:`Pick from likely readings`,readingsNote:`Pass readings when the agent isn't sure. Clicking one accepts it and closes the field.`,long:`Compare long numbers`,longNote:`Long numbers are shown in groups, with the differing digit highlighted.`,tax:`EIN`,taxValue:`93-0418276`,taxOther:`93-0413276`,taxAsks:`No company is registered under this number. The certificate footer shows a different digit.`,found:`Found in registry`,notFound:`Not in registry`,footer:`Certificate footer`,table:`Certificate table`,changed:`Flag a changed value`,changedNote:`Pass before and source to show the previous value and where the new one came from.`,certain:`Confident value`,certainNote:`Without asks, the field stays quiet until opened to edit by hand.`,empty:`Missing value`,choice:`Fixed choices`,choiceNote:`Set onlyReadings to hide the custom text input.`,checked:`Checked and corrected`,readOnly:`Read-only`,amount:`Amount`,amountValue:`$42.80`,amountOther:`$42.30`,amountAsks:`The total line and the card payment on the receipt don't match. The line items add up to $42.80, matching the card payment.`,amountNote:`Matches line items`,street:`Street`,streetValue:`2150 Mill Street`,streetBefore:`88 Harbor Road`,streetAsks:`They moved in June, and our record still shows the old address.`,streetSource:`Articles of incorporation`,changedFlag:`Changed`,city:`City`,cityValue:`Salem`,phone:`Phone`,phoneAsks:`No phone number appeared in the uploaded documents.`,missingFlag:`Missing`,category:`Category`,client:`Client meal`,travel:`Travel meal`,categoryAsks:`Lunch for two right after a client meeting on your calendar.`,contact:`Contact`,contactValue:`Mark Dunn`,contactCorrection:`Rachel Ortiz`}},`agent-field.texts`);function f(){let e=t(d),[n,r]=(0,c.useState)(!1),[i,a]=(0,c.useState)();return(0,l.jsx)(s,{label:e.amount,value:e.amountValue,correction:i,asks:e.amountAsks,readings:[{value:e.amountValue,note:e.amountNote,fits:!0},{value:e.amountOther}],checked:n,defaultOpen:!0,onCheck:e=>{a(e),r(!0)},onReopen:()=>{a(void 0),r(!1)},style:{width:420}})}function p(){let e=t(d),[n,r]=(0,c.useState)(!1),[i,a]=(0,c.useState)();return(0,l.jsx)(s,{label:e.tax,value:e.taxValue,correction:i,asks:e.taxAsks,readings:[{value:e.taxOther,note:e.found,source:e.footer,fits:!0},{value:e.taxValue,note:e.notFound,source:e.table,fits:!1}],checked:n,defaultOpen:!0,onCheck:e=>{a(e),r(!0)},onReopen:()=>{a(void 0),r(!1)},style:{width:420}})}function m(){let e=t(d),[n,r]=(0,c.useState)(!1),[i,a]=(0,c.useState)();return(0,l.jsx)(s,{label:e.street,value:e.streetValue,correction:i,before:e.streetBefore,source:e.streetSource,asks:e.streetAsks,flag:e.changedFlag,checked:n,defaultOpen:!0,onCheck:e=>{a(e),r(!0)},onReopen:()=>{a(void 0),r(!1)},style:{width:420}})}function h(){let e=t(d),[n,r]=(0,c.useState)();return(0,l.jsx)(s,{label:e.city,value:e.cityValue,correction:n,source:e.streetSource,onCheck:r,style:{width:420}})}function g(){let e=t(d),[n,r]=(0,c.useState)();return(0,l.jsx)(s,{label:e.phone,value:``,correction:n,asks:e.phoneAsks,flag:e.missingFlag,checked:n!==void 0,onCheck:r,onReopen:()=>r(void 0),style:{width:420}})}function _(){let e=t(d),[n,r]=(0,c.useState)(!1),[i,a]=(0,c.useState)();return(0,l.jsx)(s,{label:e.category,value:e.client,correction:i,asks:e.categoryAsks,readings:[{value:e.client},{value:e.travel}],onlyReadings:!0,checked:n,onCheck:e=>{a(e),r(!0)},onReopen:()=>{a(void 0),r(!1)},style:{width:420}})}function v(){let e=t(d),[n,r]=(0,c.useState)(e.contactCorrection);return(0,l.jsx)(s,{label:e.contact,value:e.contactValue,correction:n,checked:!0,onCheck:r,style:{width:420}})}function y(){let e=t(d);return(0,l.jsx)(s,{label:e.street,value:e.streetValue,checked:!0,style:{width:420}})}function b(){let e=t(d);return(0,l.jsxs)(o,{children:[(0,l.jsx)(r,{id:`readings`,code:{ja:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Readings() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="金額"
      value="¥3,880"
      correction={correction}
      asks="レシートの合計欄とカード支払額が一致しません。明細の合計はカード支払額と同じ3,880円です。"
      readings={[
        { value: "¥3,880", note: "明細の合計と一致", fits: true },
        { value: "¥3,380" },
      ]}
      checked={checked}
      defaultOpen
      onCheck={(next) => {
        setCorrection(next);
        setChecked(true);
      }}
      onReopen={() => {
        setCorrection(undefined);
        setChecked(false);
      }}
      style={{ width: 420 }}
    />
  );
}`,zh:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Readings() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="金额"
      value="¥128.00"
      correction={correction}
      asks="小票合计行与刷卡金额不一致。明细相加为 128 元，与刷卡金额一致。"
      readings={[
        { value: "¥128.00", note: "与明细一致", fits: true },
        { value: "¥123.00" },
      ]}
      checked={checked}
      defaultOpen
      onCheck={(next) => {
        setCorrection(next);
        setChecked(true);
      }}
      onReopen={() => {
        setCorrection(undefined);
        setChecked(false);
      }}
      style={{ width: 420 }}
    />
  );
}`,en:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Readings() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="Amount"
      value="$42.80"
      correction={correction}
      asks="The total line and the card payment on the receipt don't match. The line items add up to $42.80, matching the card payment."
      readings={[
        { value: "$42.80", note: "Matches line items", fits: true },
        { value: "$42.30" },
      ]}
      checked={checked}
      defaultOpen
      onCheck={(next) => {
        setCorrection(next);
        setChecked(true);
      }}
      onReopen={() => {
        setCorrection(undefined);
        setChecked(false);
      }}
      style={{ width: 420 }}
    />
  );
}`,key:`agent-field.code.readings`},needs:{parts:[],packages:[]},title:e.readings,note:e.readingsNote,of:f}),(0,l.jsx)(r,{id:`long-number`,code:{ja:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function LongNumber() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="登録番号"
      value="T8180001062418"
      correction={correction}
      asks="この番号での登録が見当たりません。証明書のフッターには別の数字が印字されています。"
      readings={[
        {
          value: "T3180001062418",
          note: "登録あり",
          source: "証明書のフッター",
          fits: true,
        },
        {
          value: "T8180001062418",
          note: "登録なし",
          source: "証明書の表",
          fits: false,
        },
      ]}
      checked={checked}
      defaultOpen
      onCheck={(next) => {
        setCorrection(next);
        setChecked(true);
      }}
      onReopen={() => {
        setCorrection(undefined);
        setChecked(false);
      }}
      style={{ width: 420 }}
    />
  );
}`,zh:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function LongNumber() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="纳税人识别号"
      value="913304026971418275"
      correction={correction}
      asks="未查到该编号对应的企业，营业执照页脚印的是另一个数字。"
      readings={[
        {
          value: "913304026971413275",
          note: "已查到登记",
          source: "营业执照页脚",
          fits: true,
        },
        {
          value: "913304026971418275",
          note: "未查到登记",
          source: "营业执照表格",
          fits: false,
        },
      ]}
      checked={checked}
      defaultOpen
      onCheck={(next) => {
        setCorrection(next);
        setChecked(true);
      }}
      onReopen={() => {
        setCorrection(undefined);
        setChecked(false);
      }}
      style={{ width: 420 }}
    />
  );
}`,en:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function LongNumber() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="EIN"
      value="93-0418276"
      correction={correction}
      asks="No company is registered under this number. The certificate footer shows a different digit."
      readings={[
        {
          value: "93-0413276",
          note: "Found in registry",
          source: "Certificate footer",
          fits: true,
        },
        {
          value: "93-0418276",
          note: "Not in registry",
          source: "Certificate table",
          fits: false,
        },
      ]}
      checked={checked}
      defaultOpen
      onCheck={(next) => {
        setCorrection(next);
        setChecked(true);
      }}
      onReopen={() => {
        setCorrection(undefined);
        setChecked(false);
      }}
      style={{ width: 420 }}
    />
  );
}`,key:`agent-field.code.long-number`},needs:{parts:[],packages:[]},title:e.long,note:e.longNote,of:p}),(0,l.jsx)(r,{id:`changed-value`,code:{ja:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function ChangedValue() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="番地・建物名"
      value="錦2-14-8 錦ビル5F"
      correction={correction}
      before="栄3-8-12 栄南ビル3F"
      source="履歴事項全部証明書"
      asks="6月に移転しています。マスタは旧住所のままです。"
      flag="変更あり"
      checked={checked}
      defaultOpen
      onCheck={(next) => {
        setCorrection(next);
        setChecked(true);
      }}
      onReopen={() => {
        setCorrection(undefined);
        setChecked(false);
      }}
      style={{ width: 420 }}
    />
  );
}`,zh:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function ChangedValue() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="详细地址"
      value="南湖区凌公塘路 215 号"
      correction={correction}
      before="秀洲区洪兴路 88 号"
      source="营业执照"
      asks="对方今年 6 月搬迁了，系统里还是旧地址。"
      flag="已变更"
      checked={checked}
      defaultOpen
      onCheck={(next) => {
        setCorrection(next);
        setChecked(true);
      }}
      onReopen={() => {
        setCorrection(undefined);
        setChecked(false);
      }}
      style={{ width: 420 }}
    />
  );
}`,en:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function ChangedValue() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="Street"
      value="2150 Mill Street"
      correction={correction}
      before="88 Harbor Road"
      source="Articles of incorporation"
      asks="They moved in June, and our record still shows the old address."
      flag="Changed"
      checked={checked}
      defaultOpen
      onCheck={(next) => {
        setCorrection(next);
        setChecked(true);
      }}
      onReopen={() => {
        setCorrection(undefined);
        setChecked(false);
      }}
      style={{ width: 420 }}
    />
  );
}`,key:`agent-field.code.changed-value`},needs:{parts:[],packages:[]},title:e.changed,note:e.changedNote,of:m}),(0,l.jsx)(r,{id:`certain`,code:{ja:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Certain() {
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="市区町村"
      value="名古屋市中区"
      correction={correction}
      source="履歴事項全部証明書"
      onCheck={setCorrection}
      style={{ width: 420 }}
    />
  );
}`,zh:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Certain() {
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="城市"
      value="嘉兴市"
      correction={correction}
      source="营业执照"
      onCheck={setCorrection}
      style={{ width: 420 }}
    />
  );
}`,en:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Certain() {
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="City"
      value="Salem"
      correction={correction}
      source="Articles of incorporation"
      onCheck={setCorrection}
      style={{ width: 420 }}
    />
  );
}`,key:`agent-field.code.certain`},needs:{parts:[],packages:[]},title:e.certain,note:e.certainNote,of:h}),(0,l.jsx)(r,{id:`empty`,code:{ja:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Empty() {
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="電話番号"
      value=""
      correction={correction}
      asks="提出書類から電話番号が見つかりませんでした。"
      flag="未記載"
      checked={correction !== undefined}
      onCheck={setCorrection}
      onReopen={() => setCorrection(undefined)}
      style={{ width: 420 }}
    />
  );
}`,zh:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Empty() {
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="电话"
      value=""
      correction={correction}
      asks="材料中未找到电话号码。"
      flag="缺失"
      checked={correction !== undefined}
      onCheck={setCorrection}
      onReopen={() => setCorrection(undefined)}
      style={{ width: 420 }}
    />
  );
}`,en:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Empty() {
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="Phone"
      value=""
      correction={correction}
      asks="No phone number appeared in the uploaded documents."
      flag="Missing"
      checked={correction !== undefined}
      onCheck={setCorrection}
      onReopen={() => setCorrection(undefined)}
      style={{ width: 420 }}
    />
  );
}`,key:`agent-field.code.empty`},needs:{parts:[],packages:[]},title:e.empty,of:g}),(0,l.jsx)(r,{id:`fixed-choices`,code:{ja:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function FixedChoices() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="経費科目"
      value="接待交際費"
      correction={correction}
      asks="2名分の昼食です。直前に取引先との打ち合わせが入っています。"
      readings={[{ value: "接待交際費" }, { value: "会議費" }]}
      onlyReadings
      checked={checked}
      onCheck={(next) => {
        setCorrection(next);
        setChecked(true);
      }}
      onReopen={() => {
        setCorrection(undefined);
        setChecked(false);
      }}
      style={{ width: 420 }}
    />
  );
}`,zh:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function FixedChoices() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="费用类别"
      value="业务招待"
      correction={correction}
      asks="双人午餐，餐前刚结束一场客户会议。"
      readings={[{ value: "业务招待" }, { value: "差旅餐费" }]}
      onlyReadings
      checked={checked}
      onCheck={(next) => {
        setCorrection(next);
        setChecked(true);
      }}
      onReopen={() => {
        setCorrection(undefined);
        setChecked(false);
      }}
      style={{ width: 420 }}
    />
  );
}`,en:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function FixedChoices() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="Category"
      value="Client meal"
      correction={correction}
      asks="Lunch for two right after a client meeting on your calendar."
      readings={[{ value: "Client meal" }, { value: "Travel meal" }]}
      onlyReadings
      checked={checked}
      onCheck={(next) => {
        setCorrection(next);
        setChecked(true);
      }}
      onReopen={() => {
        setCorrection(undefined);
        setChecked(false);
      }}
      style={{ width: 420 }}
    />
  );
}`,key:`agent-field.code.fixed-choices`},needs:{parts:[],packages:[]},title:e.choice,note:e.choiceNote,of:_}),(0,l.jsx)(r,{id:`checked`,code:{ja:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Checked() {
  const [correction, setCorrection] = useState<string | undefined>(
    "佐々木 美咲",
  );
  return (
    <AgentField
      label="担当者"
      value="高橋 健一"
      correction={correction}
      checked
      onCheck={setCorrection}
      style={{ width: 420 }}
    />
  );
}`,zh:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Checked() {
  const [correction, setCorrection] = useState<string | undefined>("林舒雅");
  return (
    <AgentField
      label="联系人"
      value="周明远"
      correction={correction}
      checked
      onCheck={setCorrection}
      style={{ width: 420 }}
    />
  );
}`,en:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Checked() {
  const [correction, setCorrection] = useState<string | undefined>(
    "Rachel Ortiz",
  );
  return (
    <AgentField
      label="Contact"
      value="Mark Dunn"
      correction={correction}
      checked
      onCheck={setCorrection}
      style={{ width: 420 }}
    />
  );
}`,key:`agent-field.code.checked`},needs:{parts:[],packages:[]},title:e.checked,of:v}),(0,l.jsx)(r,{id:`read-only`,code:{ja:`import { AgentField } from "./ui/agent-field";

export function ReadOnly() {
  return (
    <AgentField
      label="番地・建物名"
      value="錦2-14-8 錦ビル5F"
      checked
      style={{ width: 420 }}
    />
  );
}`,zh:`import { AgentField } from "./ui/agent-field";

export function ReadOnly() {
  return (
    <AgentField
      label="详细地址"
      value="南湖区凌公塘路 215 号"
      checked
      style={{ width: 420 }}
    />
  );
}`,en:`import { AgentField } from "./ui/agent-field";

export function ReadOnly() {
  return (
    <AgentField
      label="Street"
      value="2150 Mill Street"
      checked
      style={{ width: 420 }}
    />
  );
}`,key:`agent-field.code.read-only`},needs:{parts:[],packages:[]},title:e.readOnly,of:y})]})}export{b as default,u as meta,d as texts};