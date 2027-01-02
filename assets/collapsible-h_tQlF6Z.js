import{Br as e,Fo as t,Gr as n,Hr as r,Mo as i,No as a,Po as o,Qi as s,Vr as c,Zi as l,b as u,f as d,fu as f,m as p,nu as m,s as h,u as g,x as _}from"./index-DU5dCm-t.js";import{n as v,t as y}from"./timeline-DoR4wbZm.js";var b=f(),x={title:{ja:`折りたたみ`,zh:`折叠面板`,en:`Collapsible`},group:`layout`},S=s({ja:{groups:`基本`,counted:`件数付き`,disabled:`無効`,scene:`確認リスト`,groupsNote:``,own:`任意のボタンから開閉`,ownNote:`任意のボタンをトリガーにできます。CollapsibleIconを入れると、2つの矢印が開閉に合わせて向きを変えます。`,list:`確認リスト`,contract:`契約について`,c1:`開始日の確認`,c2:`支払い条件`,c3:`解約時の取り扱い`,running:`運用について`,r1:`問い合わせ窓口`,r2:`障害時の連絡手段`,other:`その他`,nothing:`項目はありません`,count:e=>`${e}件`,history:`変更履歴`,historyText:`12月17日に佐藤さんが開始日を変更しました。12月15日に鈴木さんが支払い条件を追加しました。`,file:`業務委託契約書`,fileState:`第4版、12月17日更新`,by1:`佐藤 美咲`,change1:`開始日を4月1日に変更`,at1:`12月17日`,by2:`鈴木 健太`,change2:`支払いを月末締めに変更`,at2:`12月15日`,by3:`高橋 直人`,change3:`解約の通知期限を60日前に変更`,at3:`12月11日`},zh:{groups:`基本用法`,counted:`带数量`,disabled:`禁用`,scene:`分组核对清单`,groupsNote:``,own:`自定义触发按钮`,ownNote:`可以用任意按钮触发。按钮里放上 CollapsibleIcon，两个箭头会随展开和收起转向。`,list:`分组核对清单`,contract:`关于合同`,c1:`合同生效日期`,c2:`付款条件`,c3:`提前解约约定`,running:`关于运营`,r1:`客服联系方式`,r2:`故障应急联系方式`,other:`其他`,nothing:`没有内容`,count:e=>`${e} 项`,history:`修改记录`,historyText:`12 月 17 日，林晓雯更改了开始日期。12 月 15 日，陈宇添加了付款条件。`,file:`服务合同`,fileState:`第4版，12月17日更新`,by1:`林晓雯`,change1:`把生效日期改为4月1日`,at1:`12月17日`,by2:`陈宇`,change2:`把付款方式改为每月月底结算`,at2:`12月15日`,by3:`王思远`,change3:`把解约通知期延长到60天`,at3:`12月11日`},en:{groups:`Basic`,counted:`With count`,disabled:`Disabled`,scene:`Checklist`,groupsNote:``,own:`Custom trigger`,ownNote:`Pass any button as the trigger. CollapsibleIcon turns its two arrows as the section opens and closes.`,list:`Checklist`,contract:`Contract`,c1:`Confirm the start date`,c2:`Payment terms`,c3:`Cancellation terms`,running:`Operations`,r1:`Who to contact`,r2:`How to report an outage`,other:`Other`,nothing:`No items yet`,count:e=>String(e),history:`History`,historyText:`Maya changed the start date on Dec 17. Owen added the payment terms on Dec 15.`,file:`Service agreement`,fileState:`Version 4, updated Dec 17`,by1:`Maya Chen`,change1:`moved the start date to April 1`,at1:`Dec 17`,by2:`Owen Hart`,change2:`switched to monthly billing`,at2:`Dec 15`,by3:`Daniel Reed`,change3:`set the notice period to 60 days`,at3:`Dec 11`}},`collapsible.texts`);function C(){let e=l(S);return(0,b.jsxs)(i,{style:{width:420},children:[(0,b.jsx)(t,{children:e.history}),(0,b.jsx)(o,{children:e.historyText})]})}function w(){let e=l(S);return(0,b.jsxs)(i,{defaultOpen:!0,style:{width:420},children:[(0,b.jsx)(t,{trailing:e.count(2),children:e.running}),(0,b.jsx)(o,{children:(0,b.jsxs)(h,{size:`compact`,children:[(0,b.jsx)(g,{children:(0,b.jsx)(d,{children:(0,b.jsx)(p,{title:e.r1})})}),(0,b.jsx)(g,{children:(0,b.jsx)(d,{children:(0,b.jsx)(p,{title:e.r2})})})]})})]})}function T(){let s=l(S);return(0,b.jsxs)(e,{style:{width:460},children:[(0,b.jsxs)(r,{children:[(0,b.jsx)(n,{children:s.file}),(0,b.jsx)(c,{children:s.fileState})]}),(0,b.jsxs)(i,{children:[(0,b.jsx)(t,{render:(0,b.jsx)(m,{tone:`ghost`,size:`small`,trailing:(0,b.jsx)(a,{})}),children:s.history}),(0,b.jsx)(o,{children:(0,b.jsxs)(y,{style:{paddingTop:`var(--space-5)`},children:[(0,b.jsx)(v,{by:s.by1,title:s.change1,at:s.at1}),(0,b.jsx)(v,{by:s.by2,title:s.change2,at:s.at2}),(0,b.jsx)(v,{by:s.by3,title:s.change3,at:s.at3})]})})]})]})}function E(){let e=l(S);return(0,b.jsxs)(i,{disabled:!0,style:{width:420},children:[(0,b.jsx)(t,{trailing:e.count(0),children:e.other}),(0,b.jsx)(o,{children:e.nothing})]})}function D(){let a=l(S);return(0,b.jsxs)(e,{style:{width:420},children:[(0,b.jsx)(r,{children:(0,b.jsx)(n,{children:a.list})}),(0,b.jsxs)(i,{defaultOpen:!0,children:[(0,b.jsx)(t,{trailing:a.count(3),children:a.contract}),(0,b.jsx)(o,{children:(0,b.jsxs)(h,{size:`compact`,children:[(0,b.jsx)(g,{children:(0,b.jsx)(d,{children:(0,b.jsx)(p,{title:a.c1})})}),(0,b.jsx)(g,{children:(0,b.jsx)(d,{children:(0,b.jsx)(p,{title:a.c2})})}),(0,b.jsx)(g,{children:(0,b.jsx)(d,{children:(0,b.jsx)(p,{title:a.c3})})})]})})]}),(0,b.jsxs)(i,{children:[(0,b.jsx)(t,{trailing:a.count(2),children:a.running}),(0,b.jsx)(o,{children:(0,b.jsxs)(h,{size:`compact`,children:[(0,b.jsx)(g,{children:(0,b.jsx)(d,{children:(0,b.jsx)(p,{title:a.r1})})}),(0,b.jsx)(g,{children:(0,b.jsx)(d,{children:(0,b.jsx)(p,{title:a.r2})})})]})})]})]})}function O(){let e=l(S);return(0,b.jsxs)(_,{children:[(0,b.jsx)(u,{id:`basic`,code:{ja:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";

export function Basic() {
  return (
    <Collapsible style={{ width: 420 }}>
      <CollapsibleTrigger>変更履歴</CollapsibleTrigger>
      <CollapsiblePanel>
        12月17日に佐藤さんが開始日を変更しました。12月15日に鈴木さんが支払い条件を追加しました。
      </CollapsiblePanel>
    </Collapsible>
  );
}`,zh:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";

export function Basic() {
  return (
    <Collapsible style={{ width: 420 }}>
      <CollapsibleTrigger>修改记录</CollapsibleTrigger>
      <CollapsiblePanel>
        12 月 17 日，林晓雯更改了开始日期。12 月 15 日，陈宇添加了付款条件。
      </CollapsiblePanel>
    </Collapsible>
  );
}`,en:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";

export function Basic() {
  return (
    <Collapsible style={{ width: 420 }}>
      <CollapsibleTrigger>History</CollapsibleTrigger>
      <CollapsiblePanel>
        Maya changed the start date on Dec 17. Owen added the payment terms on
        Dec 15.
      </CollapsiblePanel>
    </Collapsible>
  );
}`,key:`collapsible.code.basic`},needs:{parts:[],packages:[]},title:e.groups,note:e.groupsNote,of:C}),(0,b.jsx)(u,{id:`with-count`,code:{ja:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function WithCount() {
  return (
    <Collapsible defaultOpen style={{ width: 420 }}>
      <CollapsibleTrigger trailing="2件">運用について</CollapsibleTrigger>
      <CollapsiblePanel>
        <List size="compact">
          <ListItem>
            <ListRow>
              <ListText title="問い合わせ窓口" />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText title="障害時の連絡手段" />
            </ListRow>
          </ListItem>
        </List>
      </CollapsiblePanel>
    </Collapsible>
  );
}`,zh:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function WithCount() {
  return (
    <Collapsible defaultOpen style={{ width: 420 }}>
      <CollapsibleTrigger trailing="2 项">关于运营</CollapsibleTrigger>
      <CollapsiblePanel>
        <List size="compact">
          <ListItem>
            <ListRow>
              <ListText title="客服联系方式" />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText title="故障应急联系方式" />
            </ListRow>
          </ListItem>
        </List>
      </CollapsiblePanel>
    </Collapsible>
  );
}`,en:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function WithCount() {
  return (
    <Collapsible defaultOpen style={{ width: 420 }}>
      <CollapsibleTrigger trailing="2">Operations</CollapsibleTrigger>
      <CollapsiblePanel>
        <List size="compact">
          <ListItem>
            <ListRow>
              <ListText title="Who to contact" />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText title="How to report an outage" />
            </ListRow>
          </ListItem>
        </List>
      </CollapsiblePanel>
    </Collapsible>
  );
}`,key:`collapsible.code.with-count`},needs:{parts:[`list`],packages:[]},title:e.counted,of:w}),(0,b.jsx)(u,{id:`own-button`,code:{ja:`import { Button } from "./ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import {
  Collapsible,
  CollapsibleIcon,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { Timeline, TimelineItem } from "./ui/timeline";

export function OwnButton() {
  return (
    <Card style={{ width: 460 }}>
      <CardHeader>
        <CardTitle>業務委託契約書</CardTitle>
        <CardDescription>第4版、12月17日更新</CardDescription>
      </CardHeader>
      <Collapsible>
        <CollapsibleTrigger
          render={
            <Button tone="ghost" size="small" trailing={<CollapsibleIcon />} />
          }
        >
          変更履歴
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <Timeline style={{ paddingTop: "var(--space-5)" }}>
            <TimelineItem
              by="佐藤 美咲"
              title="開始日を4月1日に変更"
              at="12月17日"
            />
            <TimelineItem
              by="鈴木 健太"
              title="支払いを月末締めに変更"
              at="12月15日"
            />
            <TimelineItem
              by="高橋 直人"
              title="解約の通知期限を60日前に変更"
              at="12月11日"
            />
          </Timeline>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
}`,zh:`import { Button } from "./ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import {
  Collapsible,
  CollapsibleIcon,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { Timeline, TimelineItem } from "./ui/timeline";

export function OwnButton() {
  return (
    <Card style={{ width: 460 }}>
      <CardHeader>
        <CardTitle>服务合同</CardTitle>
        <CardDescription>第4版，12月17日更新</CardDescription>
      </CardHeader>
      <Collapsible>
        <CollapsibleTrigger
          render={
            <Button tone="ghost" size="small" trailing={<CollapsibleIcon />} />
          }
        >
          修改记录
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <Timeline style={{ paddingTop: "var(--space-5)" }}>
            <TimelineItem
              by="林晓雯"
              title="把生效日期改为4月1日"
              at="12月17日"
            />
            <TimelineItem
              by="陈宇"
              title="把付款方式改为每月月底结算"
              at="12月15日"
            />
            <TimelineItem
              by="王思远"
              title="把解约通知期延长到60天"
              at="12月11日"
            />
          </Timeline>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
}`,en:`import { Button } from "./ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import {
  Collapsible,
  CollapsibleIcon,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { Timeline, TimelineItem } from "./ui/timeline";

export function OwnButton() {
  return (
    <Card style={{ width: 460 }}>
      <CardHeader>
        <CardTitle>Service agreement</CardTitle>
        <CardDescription>Version 4, updated Dec 17</CardDescription>
      </CardHeader>
      <Collapsible>
        <CollapsibleTrigger
          render={
            <Button tone="ghost" size="small" trailing={<CollapsibleIcon />} />
          }
        >
          History
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <Timeline style={{ paddingTop: "var(--space-5)" }}>
            <TimelineItem
              by="Maya Chen"
              title="moved the start date to April 1"
              at="Dec 17"
            />
            <TimelineItem
              by="Owen Hart"
              title="switched to monthly billing"
              at="Dec 15"
            />
            <TimelineItem
              by="Daniel Reed"
              title="set the notice period to 60 days"
              at="Dec 11"
            />
          </Timeline>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
}`,key:`collapsible.code.own-button`},needs:{parts:[`button`,`card`,`timeline`],packages:[]},title:e.own,note:e.ownNote,ground:`desk`,of:T}),(0,b.jsx)(u,{id:`disabled`,code:{ja:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";

export function Disabled() {
  return (
    <Collapsible disabled style={{ width: 420 }}>
      <CollapsibleTrigger trailing="0件">その他</CollapsibleTrigger>
      <CollapsiblePanel>項目はありません</CollapsiblePanel>
    </Collapsible>
  );
}`,zh:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";

export function Disabled() {
  return (
    <Collapsible disabled style={{ width: 420 }}>
      <CollapsibleTrigger trailing="0 项">其他</CollapsibleTrigger>
      <CollapsiblePanel>没有内容</CollapsiblePanel>
    </Collapsible>
  );
}`,en:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";

export function Disabled() {
  return (
    <Collapsible disabled style={{ width: 420 }}>
      <CollapsibleTrigger trailing="0">Other</CollapsibleTrigger>
      <CollapsiblePanel>No items yet</CollapsiblePanel>
    </Collapsible>
  );
}`,key:`collapsible.code.disabled`},needs:{parts:[],packages:[]},title:e.disabled,of:E}),(0,b.jsx)(u,{id:`checklist`,code:{ja:`import { Card, CardHeader, CardTitle } from "./ui/card";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Checklist() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>確認リスト</CardTitle>
      </CardHeader>
      <Collapsible defaultOpen>
        <CollapsibleTrigger trailing="3件">契約について</CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            <ListItem>
              <ListRow>
                <ListText title="開始日の確認" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="支払い条件" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="解約時の取り扱い" />
              </ListRow>
            </ListItem>
          </List>
        </CollapsiblePanel>
      </Collapsible>
      <Collapsible>
        <CollapsibleTrigger trailing="2件">運用について</CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            <ListItem>
              <ListRow>
                <ListText title="問い合わせ窓口" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="障害時の連絡手段" />
              </ListRow>
            </ListItem>
          </List>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
}`,zh:`import { Card, CardHeader, CardTitle } from "./ui/card";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Checklist() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>分组核对清单</CardTitle>
      </CardHeader>
      <Collapsible defaultOpen>
        <CollapsibleTrigger trailing="3 项">关于合同</CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            <ListItem>
              <ListRow>
                <ListText title="合同生效日期" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="付款条件" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="提前解约约定" />
              </ListRow>
            </ListItem>
          </List>
        </CollapsiblePanel>
      </Collapsible>
      <Collapsible>
        <CollapsibleTrigger trailing="2 项">关于运营</CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            <ListItem>
              <ListRow>
                <ListText title="客服联系方式" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="故障应急联系方式" />
              </ListRow>
            </ListItem>
          </List>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
}`,en:`import { Card, CardHeader, CardTitle } from "./ui/card";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Checklist() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>Checklist</CardTitle>
      </CardHeader>
      <Collapsible defaultOpen>
        <CollapsibleTrigger trailing="3">Contract</CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            <ListItem>
              <ListRow>
                <ListText title="Confirm the start date" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="Payment terms" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="Cancellation terms" />
              </ListRow>
            </ListItem>
          </List>
        </CollapsiblePanel>
      </Collapsible>
      <Collapsible>
        <CollapsibleTrigger trailing="2">Operations</CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            <ListItem>
              <ListRow>
                <ListText title="Who to contact" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="How to report an outage" />
              </ListRow>
            </ListItem>
          </List>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
}`,key:`collapsible.code.checklist`},needs:{parts:[`card`,`list`],packages:[]},title:e.scene,ground:`desk`,of:D})]})}export{O as default,x as meta,S as texts};