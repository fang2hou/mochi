import{Gn as e,Hl as t,Kn as n,No as r,Po as i,T as a,Xi as o,Xr as s,Zi as c,b as l,du as u,f as d,jd as f,jo as p,lr as m,m as h,qn as g,s as _,u as v,w as y,x as b,y as x}from"./index-eVpQbN2Q.js";import{t as S}from"./separator-aWPLYgmO.js";var C=u(),w={title:{ja:`メタデータ`,zh:`元信息`,en:`Metadata`},group:`data`},T=c({ja:{basic:`基本`,even:`同じ太さで並べる`,evenNote:`uniform を指定すると、先頭の項目を太字にせずすべて同じフォントウェイトで並べます。`,counts:`件数や数値の並び`,kindsNote:`区切り記号は使わず、余白とフォントウェイトだけで項目を分けます。`,person:`佐藤 美咲`,team:`企画部`,place:`東京`,meetings:`会議`,hours:`時間`,tasks:`タスク`,compare:`区切り記号を使わない`,spaced:`余白とフォントウェイトで項目を区切ります。`,barred:`縦線や中黒で区切りません。記号が文字より先に目に入ってしまいます。`,scene:`リスト内のメタデータ`,rows:[[`来期の事業計画`,`佐藤 美咲`,`12月17日`,`3ページ`],[`顧客アンケートの集計`,`鈴木 健太`,`12月16日`,`12ページ`],[`研修資料`,`高橋 彩`,`12月12日`,`28ページ`]],documents:`文書`,comments:`コメント`,open:`未対応`,stacked:`API パラメーター`,stackedNote:`長い値には layout="stacked" を使い、ネストした項目は Collapsible に収めます。`,required:`必須`,customer:`請求書を受け取る顧客`,due:`支払期日（省略時は請求日の30日後）`,address:`請求先住所（省略時は顧客の住所を使用）`,fields:`住所の各項目`,city:`市区町村`,postal:`スペースやハイフンなしの郵便番号`},zh:{basic:`基本用法`,even:`统一字重`,evenNote:`适合放在标题下方作辅助说明，各项粗细一致。`,counts:`带数字`,kindsNote:`不用圆点或竖线，只靠间距和字重区分。`,person:`林晓雯`,team:`策划部`,place:`上海`,meetings:`会议`,hours:`时长`,tasks:`待办`,compare:`用间距代替分割符`,spaced:`只靠间距和字重就能分清各项信息。`,barred:`不要在中间加竖线，比文字本身还显眼。`,scene:`最近文档`,rows:[[`下季度业务计划`,`林晓雯`,`12 月 17 日`,`3 页`],[`客户问卷统计`,`陈宇`,`12 月 16 日`,`12 页`],[`培训资料`,`赵一帆`,`12 月 12 日`,`28 页`]],documents:`文档`,comments:`评论`,open:`待处理`,stacked:`API 参数`,stackedNote:`较长的值可使用 layout="stacked"，并将嵌套字段放入 Collapsible 中。`,required:`必填`,customer:`接收账单的客户`,due:`最后付款日，未填时为开票后 30 天`,address:`账单地址，未填时使用客户地址`,fields:`地址字段`,city:`城市或区县`,postal:`不含空格或连字符的邮政编码`},en:{basic:`Basic`,even:`Uniform weight`,evenNote:`Pass uniform to render every item at the same weight, useful for a quiet byline under a title.`,counts:`With counts`,kindsNote:`Use InlineMeta for short facts, InlineCounts for figures with labels, and DescriptionList for key-value pairs.`,person:`Maya Reed`,team:`Planning`,place:`Boston`,meetings:`Meetings`,hours:`Hours`,tasks:`Follow-ups`,compare:`Guidelines`,spaced:`Separate items with space and weight.`,barred:`Don’t use bars or dots that compete with the values.`,scene:`Recent documents`,rows:[[`Q2 operating plan`,`Maya Reed`,`Dec 17`,`3 pages`],[`Customer survey results`,`Owen Clarke`,`Dec 16`,`12 pages`],[`Onboarding guide`,`Ines Duarte`,`Dec 12`,`28 pages`]],documents:`Documents`,comments:`Comments`,open:`Open`,stacked:`API parameters`,stackedNote:`Use layout="stacked" for longer values, and place nested fields inside a Collapsible.`,required:`Required`,customer:`Customer who receives the invoice`,due:`Payment due date; defaults to 30 days after the invoice date`,address:`Billing address; defaults to the customer’s address`,fields:`Address fields`,city:`City or town`,postal:`Postal code without spaces or hyphens`}},`metadata.texts`);function E(){let e=o(T);return(0,C.jsx)(g,{items:[e.person,e.team,e.place]})}function D(){let e=o(T);return(0,C.jsx)(g,{uniform:!0,items:[e.person,e.team,e.place]})}function O(){let e=o(T);return(0,C.jsx)(n,{items:[[e.meetings,24],[e.hours,18],[e.tasks,5]]})}function k(){let t=o(T);return(0,C.jsx)(e,{layout:`stacked`,style:{width:480},items:[[`customer`,t.customer,(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`code`,{children:`string`}),(0,C.jsx)(m,{leading:null,children:t.required})]})],[`due_on`,t.due,(0,C.jsx)(`code`,{children:`date`},`type`)],[`address`,(0,C.jsxs)(C.Fragment,{children:[t.address,(0,C.jsxs)(p,{children:[(0,C.jsx)(i,{children:t.fields}),(0,C.jsx)(r,{framed:!0,children:(0,C.jsx)(e,{layout:`stacked`,items:[[`city`,t.city,(0,C.jsx)(`code`,{children:`string`},`type`)],[`postal_code`,t.postal,(0,C.jsx)(`code`,{children:`string`},`type`)]]})})]})]}),(0,C.jsx)(`code`,{children:`object`},`type`)]]})}function A(){let e=o(T),r=e.rows;return(0,C.jsxs)(s,{style:{width:520,padding:`var(--space-4)`},children:[(0,C.jsx)(_,{children:r.map(([e,...n])=>(0,C.jsx)(v,{children:(0,C.jsxs)(d,{render:(0,C.jsx)(`div`,{}),children:[(0,C.jsx)(t,{icon:f,sign:!0}),(0,C.jsx)(h,{title:e,description:(0,C.jsx)(g,{items:n})})]})},e))}),(0,C.jsx)(n,{items:[[e.documents,3],[e.comments,14],[e.open,2]],style:{display:`block`,padding:`var(--space-5) var(--space-6)`,color:`var(--color-text-2)`,fontSize:`var(--text-note)`}})]})}function j(){let e=o(T);return(0,C.jsxs)(b,{children:[(0,C.jsx)(l,{id:`basic`,code:{ja:`import { InlineMeta } from "./ui/metadata";

export function Basic() {
  return <InlineMeta items={["佐藤 美咲", "企画部", "東京"]} />;
}`,zh:`import { InlineMeta } from "./ui/metadata";

export function Basic() {
  return <InlineMeta items={["林晓雯", "策划部", "上海"]} />;
}`,en:`import { InlineMeta } from "./ui/metadata";

export function Basic() {
  return <InlineMeta items={["Maya Reed", "Planning", "Boston"]} />;
}`,key:`metadata.code.basic`},needs:{parts:[],packages:[]},title:e.basic,note:e.kindsNote,of:E}),(0,C.jsx)(l,{id:`even`,code:{ja:`import { InlineMeta } from "./ui/metadata";

export function Even() {
  return <InlineMeta uniform items={["佐藤 美咲", "企画部", "東京"]} />;
}`,zh:`import { InlineMeta } from "./ui/metadata";

export function Even() {
  return <InlineMeta uniform items={["林晓雯", "策划部", "上海"]} />;
}`,en:`import { InlineMeta } from "./ui/metadata";

export function Even() {
  return <InlineMeta uniform items={["Maya Reed", "Planning", "Boston"]} />;
}`,key:`metadata.code.even`},needs:{parts:[],packages:[]},title:e.even,note:e.evenNote,of:D}),(0,C.jsx)(l,{id:`counts`,code:{ja:`import { InlineCounts } from "./ui/metadata";

export function Counts() {
  return (
    <InlineCounts
      items={[
        ["会議", 24],
        ["時間", 18],
        ["タスク", 5],
      ]}
    />
  );
}`,zh:`import { InlineCounts } from "./ui/metadata";

export function Counts() {
  return (
    <InlineCounts
      items={[
        ["会议", 24],
        ["时长", 18],
        ["待办", 5],
      ]}
    />
  );
}`,en:`import { InlineCounts } from "./ui/metadata";

export function Counts() {
  return (
    <InlineCounts
      items={[
        ["Meetings", 24],
        ["Hours", 18],
        ["Follow-ups", 5],
      ]}
    />
  );
}`,key:`metadata.code.counts`},needs:{parts:[],packages:[]},title:e.counts,of:O}),(0,C.jsx)(l,{id:`parameters`,code:{ja:`import { Badge } from "./ui/badge";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { DescriptionList } from "./ui/metadata";

export function Parameters() {
  return (
    <DescriptionList
      layout="stacked"
      style={{ width: 480 }}
      items={[
        [
          "customer",
          "請求書を受け取る顧客",
          <>
            <code>string</code>
            <Badge leading={null}>必須</Badge>
          </>,
        ],
        [
          "due_on",
          "支払期日（省略時は請求日の30日後）",
          <code key="type">date</code>,
        ],
        [
          "address",
          <>
            請求先住所（省略時は顧客の住所を使用）
            <Collapsible>
              <CollapsibleTrigger>住所の各項目</CollapsibleTrigger>
              <CollapsiblePanel framed>
                <DescriptionList
                  layout="stacked"
                  items={[
                    ["city", "市区町村", <code key="type">string</code>],
                    [
                      "postal_code",
                      "スペースやハイフンなしの郵便番号",
                      <code key="type">string</code>,
                    ],
                  ]}
                />
              </CollapsiblePanel>
            </Collapsible>
          </>,
          <code key="type">object</code>,
        ],
      ]}
    />
  );
}`,zh:`import { Badge } from "./ui/badge";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { DescriptionList } from "./ui/metadata";

export function Parameters() {
  return (
    <DescriptionList
      layout="stacked"
      style={{ width: 480 }}
      items={[
        [
          "customer",
          "接收账单的客户",
          <>
            <code>string</code>
            <Badge leading={null}>必填</Badge>
          </>,
        ],
        [
          "due_on",
          "最后付款日，未填时为开票后 30 天",
          <code key="type">date</code>,
        ],
        [
          "address",
          <>
            账单地址，未填时使用客户地址
            <Collapsible>
              <CollapsibleTrigger>地址字段</CollapsibleTrigger>
              <CollapsiblePanel framed>
                <DescriptionList
                  layout="stacked"
                  items={[
                    ["city", "城市或区县", <code key="type">string</code>],
                    [
                      "postal_code",
                      "不含空格或连字符的邮政编码",
                      <code key="type">string</code>,
                    ],
                  ]}
                />
              </CollapsiblePanel>
            </Collapsible>
          </>,
          <code key="type">object</code>,
        ],
      ]}
    />
  );
}`,en:`import { Badge } from "./ui/badge";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { DescriptionList } from "./ui/metadata";

export function Parameters() {
  return (
    <DescriptionList
      layout="stacked"
      style={{ width: 480 }}
      items={[
        [
          "customer",
          "Customer who receives the invoice",
          <>
            <code>string</code>
            <Badge leading={null}>Required</Badge>
          </>,
        ],
        [
          "due_on",
          "Payment due date; defaults to 30 days after the invoice date",
          <code key="type">date</code>,
        ],
        [
          "address",
          <>
            Billing address; defaults to the customer’s address
            <Collapsible>
              <CollapsibleTrigger>Address fields</CollapsibleTrigger>
              <CollapsiblePanel framed>
                <DescriptionList
                  layout="stacked"
                  items={[
                    ["city", "City or town", <code key="type">string</code>],
                    [
                      "postal_code",
                      "Postal code without spaces or hyphens",
                      <code key="type">string</code>,
                    ],
                  ]}
                />
              </CollapsiblePanel>
            </Collapsible>
          </>,
          <code key="type">object</code>,
        ],
      ]}
    />
  );
}`,key:`metadata.code.parameters`},needs:{parts:[`badge`,`collapsible`],packages:[]},title:e.stacked,note:e.stackedNote,of:k}),(0,C.jsx)(l,{id:`in-a-list`,code:{ja:`import { FileText } from "lucide-react";
import { InlineCounts, InlineMeta } from "./ui/metadata";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { Surface } from "./ui/surface";

export function InAList() {
  const documents = [
    ["来期の事業計画", "佐藤 美咲", "12月17日", "3ページ"],
    ["顧客アンケートの集計", "鈴木 健太", "12月16日", "12ページ"],
    ["研修資料", "高橋 彩", "12月12日", "28ページ"],
  ];
  return (
    <Surface style={{ width: 520, padding: "var(--space-4)" }}>
      <List>
        {documents.map(([title, ...facts]) => (
          <ListItem key={title}>
            <ListRow render={<div />}>
              <Icon icon={FileText} sign />
              <ListText
                title={title}
                description={<InlineMeta items={facts} />}
              />
            </ListRow>
          </ListItem>
        ))}
      </List>
      <InlineCounts
        items={[
          ["文書", 3],
          ["コメント", 14],
          ["未対応", 2],
        ]}
        style={{
          display: "block",
          padding: "var(--space-5) var(--space-6)",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
        }}
      />
    </Surface>
  );
}`,zh:`import { FileText } from "lucide-react";
import { InlineCounts, InlineMeta } from "./ui/metadata";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { Surface } from "./ui/surface";

export function InAList() {
  const documents = [
    ["下季度业务计划", "林晓雯", "12 月 17 日", "3 页"],
    ["客户问卷统计", "陈宇", "12 月 16 日", "12 页"],
    ["培训资料", "赵一帆", "12 月 12 日", "28 页"],
  ];
  return (
    <Surface style={{ width: 520, padding: "var(--space-4)" }}>
      <List>
        {documents.map(([title, ...facts]) => (
          <ListItem key={title}>
            <ListRow render={<div />}>
              <Icon icon={FileText} sign />
              <ListText
                title={title}
                description={<InlineMeta items={facts} />}
              />
            </ListRow>
          </ListItem>
        ))}
      </List>
      <InlineCounts
        items={[
          ["文档", 3],
          ["评论", 14],
          ["待处理", 2],
        ]}
        style={{
          display: "block",
          padding: "var(--space-5) var(--space-6)",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
        }}
      />
    </Surface>
  );
}`,en:`import { FileText } from "lucide-react";
import { InlineCounts, InlineMeta } from "./ui/metadata";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { Surface } from "./ui/surface";

export function InAList() {
  const documents = [
    ["Q2 operating plan", "Maya Reed", "Dec 17", "3 pages"],
    ["Customer survey results", "Owen Clarke", "Dec 16", "12 pages"],
    ["Onboarding guide", "Ines Duarte", "Dec 12", "28 pages"],
  ];
  return (
    <Surface style={{ width: 520, padding: "var(--space-4)" }}>
      <List>
        {documents.map(([title, ...facts]) => (
          <ListItem key={title}>
            <ListRow render={<div />}>
              <Icon icon={FileText} sign />
              <ListText
                title={title}
                description={<InlineMeta items={facts} />}
              />
            </ListRow>
          </ListItem>
        ))}
      </List>
      <InlineCounts
        items={[
          ["Documents", 3],
          ["Comments", 14],
          ["Open", 2],
        ]}
        style={{
          display: "block",
          padding: "var(--space-5) var(--space-6)",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
        }}
      />
    </Surface>
  );
}`,key:`metadata.code.in-a-list`},needs:{parts:[`icon`,`list`,`surface`],packages:[]},title:e.scene,of:A}),(0,C.jsxs)(x,{title:e.compare,children:[(0,C.jsx)(y,{note:e.spaced,children:(0,C.jsx)(g,{items:[e.person,e.team,e.place]})}),(0,C.jsx)(a,{note:e.barred,children:(0,C.jsxs)(`div`,{style:{display:`flex`,gap:`var(--space-4)`,height:16,lineHeight:`var(--leading-tiny)`},children:[e.person,(0,C.jsx)(S,{orientation:`vertical`}),e.team,(0,C.jsx)(S,{orientation:`vertical`}),e.place]})})]})]})}export{j as default,w as meta,T as texts};