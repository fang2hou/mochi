import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Ji as t,Ld as n,Nn as r,Yi as i,b as a,ju as o,y as s}from"./index-glnm_Mig.js";import{n as c,r as l,t as u}from"./document-view-B1kh_aFf.js";import{t as d}from"./finding-list-DUuWzBP9.js";var f=e(n(),1),p=o(),m={title:{ja:`抽出リスト`,zh:`要点列表`,en:`Finding list`},group:`evidence`},h=i({ja:{document:`文書から抜き出した要点`,documentNote:`項目を押すと、文書内の該当箇所が開きます。`,kinds:`要望と条件と未確認事項`,kindsNote:`録音の該当位置を再生する項目には plays を、まだ答えが出ていない項目には open を指定します。`,plain:`参照先を開かない一覧`,lease:`神田ビル賃貸借契約書.pdf`,leaseTitle:`賃貸借契約書`,rent:`賃料は月額24万円`,rentPlace:`1ページ`,rentWords:`月額賃料 240,000円`,notice:`解約予告は3か月前`,noticePlace:`3ページ`,noticeWords:`解約予告期間 3か月前`,found:`契約書より`,call:`通話より`,wish:`要望`,limit:`条件`,question:`未確認`,light:`机を2つ置ける明るい部屋`,budget:`月額25万円以内`,parking:`駐車場を借りられるか`},zh:{document:`从文档提取要点`,documentNote:`点击条目可查看原文位置。`,kinds:`需求、限制与疑问`,kindsNote:`plays 用于关联录音片段，open 表示尚未得到答复的问题。`,plain:`不带原文跳转`,lease:`文昌路办公室租赁合同.pdf`,leaseTitle:`房屋租赁合同`,rent:`月租 6,800 元`,rentPlace:`第 1 页`,rentWords:`月租金：人民币 6,800 元`,notice:`退租需提前三个月通知`,noticePlace:`第 3 页`,noticeWords:`提前通知期：3 个月`,found:`摘自租赁合同`,call:`摘自通话记录`,wish:`需求`,limit:`限制`,question:`疑问`,light:`采光好，放得下两张办公桌`,budget:`月租不超过 7,000 元`,parking:`园区有停车位吗？`},en:{document:`Findings from a document`,documentNote:`Select an item to jump to its place in the source.`,kinds:`Wishes, limits, and open questions`,kindsNote:`Set plays when an item points to a moment in a recording, and open when a question is still unanswered.`,plain:`Without source links`,lease:`Mill Street Lease.pdf`,leaseTitle:`Lease agreement`,rent:`Rent of $2,400 a month`,rentPlace:`Page 1`,rentWords:`Monthly rent: $2,400`,notice:`Three months’ notice`,noticePlace:`Page 3`,noticeWords:`Notice period: 3 months`,found:`From the lease`,call:`From the call`,wish:`Wish`,limit:`Limit`,question:`Open`,light:`Bright room with space for two desks`,budget:`Up to $2,500 a month`,parking:`Is parking included?`}},`finding-list.texts`);function g(){let e=t(h),[n,i]=(0,f.useState)(`rent`);return(0,p.jsxs)(`div`,{style:{display:`grid`,gap:`var(--space-6)`,width:400},children:[(0,p.jsx)(l,{label:e.lease,place:n,style:{height:200},children:(0,p.jsxs)(u,{children:[(0,p.jsx)(`strong`,{children:e.leaseTitle}),(0,p.jsx)(`p`,{children:(0,p.jsx)(c,{id:`rent`,children:e.rentWords})}),(0,p.jsx)(`p`,{children:(0,p.jsx)(c,{id:`notice`,children:e.noticeWords})})]})}),(0,p.jsx)(r,{size:`compact`,name:e.lease,style:{width:`100%`}}),(0,p.jsx)(d,{label:e.found,current:n,onSelect:i,findings:[{id:`rent`,text:e.rent,place:e.rentPlace},{id:`notice`,text:e.notice,place:e.noticePlace}]})]})}function _(){let e=t(h),[n,r]=(0,f.useState)();return(0,p.jsx)(`div`,{style:{width:440},children:(0,p.jsx)(d,{label:e.call,current:n,onSelect:r,findings:[{id:`light`,kind:e.wish,text:e.light,place:`01:12`,plays:!0},{id:`budget`,kind:e.limit,text:e.budget,place:`03:40`,plays:!0},{id:`parking`,kind:e.question,text:e.parking,place:`05:05`,plays:!0,open:!0}]})})}function v(){let e=t(h);return(0,p.jsx)(`div`,{style:{width:400},children:(0,p.jsx)(d,{label:e.found,findings:[{id:`rent`,text:e.rent},{id:`notice`,text:e.notice}]})})}function y(){let e=t(h);return(0,p.jsxs)(a,{children:[(0,p.jsx)(s,{id:`from-document`,code:{ja:`import { useState } from "react";
import { Attachment } from "./ui/attachment";
import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { FindingList } from "./ui/finding-list";

export function FromDocument() {
  const [place, setPlace] = useState("rent");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 400 }}>
      <DocumentView
        label="神田ビル賃貸借契約書.pdf"
        place={place}
        style={{ height: 200 }}
      >
        <DocumentPage>
          <strong>賃貸借契約書</strong>
          <p>
            <DocumentRegion id="rent">月額賃料 240,000円</DocumentRegion>
          </p>
          <p>
            <DocumentRegion id="notice">解約予告期間 3か月前</DocumentRegion>
          </p>
        </DocumentPage>
      </DocumentView>
      <Attachment
        size="compact"
        name="神田ビル賃貸借契約書.pdf"
        style={{ width: "100%" }}
      />
      <FindingList
        label="契約書より"
        current={place}
        onSelect={setPlace}
        findings={[
          { id: "rent", text: "賃料は月額24万円", place: "1ページ" },
          { id: "notice", text: "解約予告は3か月前", place: "3ページ" },
        ]}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Attachment } from "./ui/attachment";
import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { FindingList } from "./ui/finding-list";

export function FromDocument() {
  const [place, setPlace] = useState("rent");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 400 }}>
      <DocumentView
        label="文昌路办公室租赁合同.pdf"
        place={place}
        style={{ height: 200 }}
      >
        <DocumentPage>
          <strong>房屋租赁合同</strong>
          <p>
            <DocumentRegion id="rent">月租金：人民币 6,800 元</DocumentRegion>
          </p>
          <p>
            <DocumentRegion id="notice">提前通知期：3 个月</DocumentRegion>
          </p>
        </DocumentPage>
      </DocumentView>
      <Attachment
        size="compact"
        name="文昌路办公室租赁合同.pdf"
        style={{ width: "100%" }}
      />
      <FindingList
        label="摘自租赁合同"
        current={place}
        onSelect={setPlace}
        findings={[
          { id: "rent", text: "月租 6,800 元", place: "第 1 页" },
          { id: "notice", text: "退租需提前三个月通知", place: "第 3 页" },
        ]}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Attachment } from "./ui/attachment";
import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { FindingList } from "./ui/finding-list";

export function FromDocument() {
  const [place, setPlace] = useState("rent");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 400 }}>
      <DocumentView
        label="Mill Street Lease.pdf"
        place={place}
        style={{ height: 200 }}
      >
        <DocumentPage>
          <strong>Lease agreement</strong>
          <p>
            <DocumentRegion id="rent">Monthly rent: $2,400</DocumentRegion>
          </p>
          <p>
            <DocumentRegion id="notice">Notice period: 3 months</DocumentRegion>
          </p>
        </DocumentPage>
      </DocumentView>
      <Attachment
        size="compact"
        name="Mill Street Lease.pdf"
        style={{ width: "100%" }}
      />
      <FindingList
        label="From the lease"
        current={place}
        onSelect={setPlace}
        findings={[
          { id: "rent", text: "Rent of $2,400 a month", place: "Page 1" },
          { id: "notice", text: "Three months’ notice", place: "Page 3" },
        ]}
      />
    </div>
  );
}`,key:`finding-list.code.from-document`},needs:{parts:[`attachment`,`document-view`],packages:[]},title:e.document,note:e.documentNote,of:g}),(0,p.jsx)(s,{id:`kinds`,code:{ja:`import { useState } from "react";
import { FindingList } from "./ui/finding-list";

export function Kinds() {
  const [current, setCurrent] = useState<string>();
  return (
    <div style={{ width: 440 }}>
      <FindingList
        label="通話より"
        current={current}
        onSelect={setCurrent}
        findings={[
          {
            id: "light",
            kind: "要望",
            text: "机を2つ置ける明るい部屋",
            place: "01:12",
            plays: true,
          },
          {
            id: "budget",
            kind: "条件",
            text: "月額25万円以内",
            place: "03:40",
            plays: true,
          },
          {
            id: "parking",
            kind: "未確認",
            text: "駐車場を借りられるか",
            place: "05:05",
            plays: true,
            open: true,
          },
        ]}
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { FindingList } from "./ui/finding-list";

export function Kinds() {
  const [current, setCurrent] = useState<string>();
  return (
    <div style={{ width: 440 }}>
      <FindingList
        label="摘自通话记录"
        current={current}
        onSelect={setCurrent}
        findings={[
          {
            id: "light",
            kind: "需求",
            text: "采光好，放得下两张办公桌",
            place: "01:12",
            plays: true,
          },
          {
            id: "budget",
            kind: "限制",
            text: "月租不超过 7,000 元",
            place: "03:40",
            plays: true,
          },
          {
            id: "parking",
            kind: "疑问",
            text: "园区有停车位吗？",
            place: "05:05",
            plays: true,
            open: true,
          },
        ]}
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { FindingList } from "./ui/finding-list";

export function Kinds() {
  const [current, setCurrent] = useState<string>();
  return (
    <div style={{ width: 440 }}>
      <FindingList
        label="From the call"
        current={current}
        onSelect={setCurrent}
        findings={[
          {
            id: "light",
            kind: "Wish",
            text: "Bright room with space for two desks",
            place: "01:12",
            plays: true,
          },
          {
            id: "budget",
            kind: "Limit",
            text: "Up to $2,500 a month",
            place: "03:40",
            plays: true,
          },
          {
            id: "parking",
            kind: "Open",
            text: "Is parking included?",
            place: "05:05",
            plays: true,
            open: true,
          },
        ]}
      />
    </div>
  );
}`,key:`finding-list.code.kinds`},needs:{parts:[],packages:[]},title:e.kinds,note:e.kindsNote,of:_}),(0,p.jsx)(s,{id:`plain`,code:{ja:`import { FindingList } from "./ui/finding-list";

export function Plain() {
  return (
    <div style={{ width: 400 }}>
      <FindingList
        label="契約書より"
        findings={[
          { id: "rent", text: "賃料は月額24万円" },
          { id: "notice", text: "解約予告は3か月前" },
        ]}
      />
    </div>
  );
}`,zh:`import { FindingList } from "./ui/finding-list";

export function Plain() {
  return (
    <div style={{ width: 400 }}>
      <FindingList
        label="摘自租赁合同"
        findings={[
          { id: "rent", text: "月租 6,800 元" },
          { id: "notice", text: "退租需提前三个月通知" },
        ]}
      />
    </div>
  );
}`,en:`import { FindingList } from "./ui/finding-list";

export function Plain() {
  return (
    <div style={{ width: 400 }}>
      <FindingList
        label="From the lease"
        findings={[
          { id: "rent", text: "Rent of $2,400 a month" },
          { id: "notice", text: "Three months’ notice" },
        ]}
      />
    </div>
  );
}`,key:`finding-list.code.plain`},needs:{parts:[],packages:[]},title:e.plain,of:v})]})}export{y as default,m as meta,h as texts};