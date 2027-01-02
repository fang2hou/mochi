import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Hl as t,Xi as n,Zi as r,b as i,du as a,nu as o,qd as s,td as c,ut as l,x as u,xo as d}from"./index-eVpQbN2Q.js";import{t as f}from"./sortable-list-mrFc3tA2.js";var p=e(s(),1),m=a(),h={title:{ja:`並べ替えリスト`,zh:`可排序列表`,en:`Sortable list`},group:`data`},g=r({ja:{agenda:`会議の議題`,agendaNote:`つまみをドラッグするか、つまみにフォーカスして矢印キーで動かします。`,fixedRow:`動かせない行`,fixedRowNote:`固定した行はその場に残り、ほかの行だけが入れ替わります。`,controls:`高さの違う行と操作ボタン`,scrolling:`スクロールする一覧`,scrollingNote:`端の近くまでドラッグすると、一覧が続けてスクロールします。`,agendaName:`議題`,budget:`来期の予算`,hiring:`採用の進み具合`,office:`オフィスの移転`,questions:`質疑応答`,min5:`5分`,min10:`10分`,min15:`15分`,min20:`20分`,columnsName:`書き出す列`,name:`氏名`,team:`部署`,mail:`メールアドレス`,joined:`入社日`,firstDayName:`初日の準備`,laptop:`パソコンの受け取り`,laptopNote:`3階の窓口で`,tour:`社内の案内`,lunch:`チームでランチ`,lunchNote:`正午に1階で集合`,required:e=>`「${e}」を必須にする`,remove:e=>`「${e}」を削除`,visitName:`今日の訪問先`,station:`駅前の書店`,bakery:`坂の上のパン屋`,clinic:`中央クリニック`,school:`みどり小学校`,library:`市立図書館`,florist:`角の花屋`,museum:`郷土資料館`,cafe:`川沿いの喫茶店`},zh:{agenda:`会议议程`,agendaNote:`拖动把手调整顺序，也可以选中把手后用方向键移动。`,fixedRow:`固定的行`,fixedRowNote:`固定的行留在原位，只有其他行会互换位置。`,controls:`高度不同、带操作的行`,scrolling:`可滚动的列表`,scrollingNote:`拖到边缘附近时，列表会继续滚动。`,agendaName:`议程`,budget:`下季度预算`,hiring:`招聘进展`,office:`办公室搬迁`,questions:`提问环节`,min5:`5 分钟`,min10:`10 分钟`,min15:`15 分钟`,min20:`20 分钟`,columnsName:`导出的列`,name:`姓名`,team:`部门`,mail:`邮箱`,joined:`入职日期`,firstDayName:`入职第一天`,laptop:`领取电脑`,laptopNote:`在三楼服务台`,tour:`参观办公室`,lunch:`和团队吃午饭`,lunchNote:`中午在一楼集合`,required:e=>`将“${e}”设为必做`,remove:e=>`删除“${e}”`,visitName:`今天的拜访顺序`,station:`车站旁的书店`,bakery:`坡上的面包房`,clinic:`中心诊所`,school:`绿地小学`,library:`市图书馆`,florist:`街角花店`,museum:`地方博物馆`,cafe:`河边咖啡馆`},en:{agenda:`Meeting agenda`,agendaNote:`Drag a grip, or focus it and use the arrow keys.`,fixedRow:`Fixed row`,fixedRowNote:`A fixed row stays put while the others trade places.`,controls:`Controls and rows of different heights`,scrolling:`In a scrolling list`,scrollingNote:`Drag a row near the edge and the list keeps scrolling.`,agendaName:`Agenda`,budget:`Budget for next quarter`,hiring:`Hiring update`,office:`Office move`,questions:`Questions`,min5:`5 min`,min10:`10 min`,min15:`15 min`,min20:`20 min`,columnsName:`Columns to export`,name:`Name`,team:`Team`,mail:`Email address`,joined:`Start date`,firstDayName:`First day`,laptop:`Pick up the laptop`,laptopNote:`At the desk on floor 3`,tour:`Tour of the office`,lunch:`Lunch with the team`,lunchNote:`Meet downstairs at noon`,required:e=>`Make “${e}” required`,remove:e=>`Remove “${e}”`,visitName:`Today’s visits`,station:`Bookshop by the station`,bakery:`Hilltop bakery`,clinic:`Central clinic`,school:`Green Lane school`,library:`City library`,florist:`Corner florist`,museum:`Local history museum`,cafe:`Riverside café`}},`sortable-list.texts`);function _(){let e=n(g),[t,r]=(0,p.useState)([{id:`budget`,title:e.budget,length:e.min20},{id:`hiring`,title:e.hiring,length:e.min10},{id:`office`,title:e.office,length:e.min15},{id:`questions`,title:e.questions,length:e.min5}]);return(0,m.jsx)(f,{label:e.agendaName,items:t,itemKey:({id:e})=>e,itemName:({title:e})=>e,onItemsChange:r,style:{width:360},children:({title:e,length:t})=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`span`,{style:{flex:1,minWidth:0},children:e}),(0,m.jsx)(`span`,{className:`ui-tabular`,style:{color:`var(--color-text-3)`,fontSize:`var(--text-note)`,whiteSpace:`nowrap`},children:t})]})})}function v(){let e=n(g),[t,r]=(0,p.useState)([{id:`name`,title:e.name},{id:`team`,title:e.team},{id:`mail`,title:e.mail},{id:`joined`,title:e.joined}]);return(0,m.jsx)(f,{label:e.columnsName,items:t,itemKey:({id:e})=>e,itemName:({title:e})=>e,isFixed:({id:e})=>e===`name`,onItemsChange:r,style:{width:280},children:({title:e})=>e})}function y(){let e=n(g),[r,i]=(0,p.useState)([{id:`laptop`,title:e.laptop,note:e.laptopNote,isRequired:!0},{id:`tour`,title:e.tour,isRequired:!1},{id:`lunch`,title:e.lunch,note:e.lunchNote,isRequired:!1}]);return(0,m.jsx)(f,{label:e.firstDayName,items:r,itemKey:({id:e})=>e,itemName:({title:e})=>e,onItemsChange:i,style:{width:360},children:({id:n,title:a,note:s,isRequired:u})=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(`span`,{className:`ui-ink-box`,style:{flex:1,minWidth:0},children:[(0,m.jsx)(`span`,{children:a}),s!==void 0&&(0,m.jsx)(`span`,{style:{color:`var(--color-text-2)`,fontSize:`var(--text-note)`,lineHeight:`var(--leading-note)`},children:s})]}),(0,m.jsx)(l,{size:`small`,label:e.required(a),checked:u,onCheckedChange:e=>i(t=>t.map(t=>t.id===n?{...t,isRequired:e}:t))}),(0,m.jsx)(o,{label:e.remove(a),size:`compact`,tone:`plain`,tooltip:!1,disabled:r.length===1,onClick:()=>i(e=>e.filter(e=>e.id!==n)),children:(0,m.jsx)(t,{icon:c})})]})})}function b(){let e=n(g),[t,r]=(0,p.useState)([{id:`station`,title:e.station},{id:`bakery`,title:e.bakery},{id:`clinic`,title:e.clinic},{id:`school`,title:e.school},{id:`library`,title:e.library},{id:`florist`,title:e.florist},{id:`museum`,title:e.museum},{id:`cafe`,title:e.cafe}]);return(0,m.jsx)(d,{style:{width:320,height:240},children:(0,m.jsx)(f,{label:e.visitName,items:t,itemKey:({id:e})=>e,itemName:({title:e})=>e,onItemsChange:r,style:{padding:`var(--space-4) var(--space-8) var(--space-8)`},children:({title:e},t)=>(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(`span`,{className:`ui-tabular`,style:{minWidth:`1.2em`,color:`var(--color-text-3)`},children:t+1}),(0,m.jsx)(`span`,{style:{flex:1,minWidth:0},children:e})]})})})}function x(){let e=n(g);return(0,m.jsxs)(u,{children:[(0,m.jsx)(i,{id:`agenda`,code:{ja:`import { useState } from "react";
import { SortableList } from "./ui/sortable-list";

export function Agenda() {
  const [topics, setTopics] = useState([
    { id: "budget", title: "来期の予算", length: "20分" },
    { id: "hiring", title: "採用の進み具合", length: "10分" },
    { id: "office", title: "オフィスの移転", length: "15分" },
    { id: "questions", title: "質疑応答", length: "5分" },
  ]);
  return (
    <SortableList
      label="議題"
      items={topics}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      onItemsChange={setTopics}
      style={{ width: 360 }}
    >
      {({ title, length }) => (
        <>
          <span style={{ flex: 1, minWidth: 0 }}>{title}</span>
          <span
            className="ui-tabular"
            style={{
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
              whiteSpace: "nowrap",
            }}
          >
            {length}
          </span>
        </>
      )}
    </SortableList>
  );
}`,zh:`import { useState } from "react";
import { SortableList } from "./ui/sortable-list";

export function Agenda() {
  const [topics, setTopics] = useState([
    { id: "budget", title: "下季度预算", length: "20 分钟" },
    { id: "hiring", title: "招聘进展", length: "10 分钟" },
    { id: "office", title: "办公室搬迁", length: "15 分钟" },
    { id: "questions", title: "提问环节", length: "5 分钟" },
  ]);
  return (
    <SortableList
      label="议程"
      items={topics}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      onItemsChange={setTopics}
      style={{ width: 360 }}
    >
      {({ title, length }) => (
        <>
          <span style={{ flex: 1, minWidth: 0 }}>{title}</span>
          <span
            className="ui-tabular"
            style={{
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
              whiteSpace: "nowrap",
            }}
          >
            {length}
          </span>
        </>
      )}
    </SortableList>
  );
}`,en:`import { useState } from "react";
import { SortableList } from "./ui/sortable-list";

export function Agenda() {
  const [topics, setTopics] = useState([
    { id: "budget", title: "Budget for next quarter", length: "20 min" },
    { id: "hiring", title: "Hiring update", length: "10 min" },
    { id: "office", title: "Office move", length: "15 min" },
    { id: "questions", title: "Questions", length: "5 min" },
  ]);
  return (
    <SortableList
      label="Agenda"
      items={topics}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      onItemsChange={setTopics}
      style={{ width: 360 }}
    >
      {({ title, length }) => (
        <>
          <span style={{ flex: 1, minWidth: 0 }}>{title}</span>
          <span
            className="ui-tabular"
            style={{
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
              whiteSpace: "nowrap",
            }}
          >
            {length}
          </span>
        </>
      )}
    </SortableList>
  );
}`,key:`sortable-list.code.agenda`},needs:{parts:[],packages:[]},title:e.agenda,note:e.agendaNote,of:_}),(0,m.jsx)(i,{id:`fixed-row`,code:{ja:`import { useState } from "react";
import { SortableList } from "./ui/sortable-list";

export function FixedRow() {
  const [columns, setColumns] = useState([
    { id: "name", title: "氏名" },
    { id: "team", title: "部署" },
    { id: "mail", title: "メールアドレス" },
    { id: "joined", title: "入社日" },
  ]);
  return (
    <SortableList
      label="書き出す列"
      items={columns}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      isFixed={({ id }) => id === "name"}
      onItemsChange={setColumns}
      style={{ width: 280 }}
    >
      {({ title }) => title}
    </SortableList>
  );
}`,zh:`import { useState } from "react";
import { SortableList } from "./ui/sortable-list";

export function FixedRow() {
  const [columns, setColumns] = useState([
    { id: "name", title: "姓名" },
    { id: "team", title: "部门" },
    { id: "mail", title: "邮箱" },
    { id: "joined", title: "入职日期" },
  ]);
  return (
    <SortableList
      label="导出的列"
      items={columns}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      isFixed={({ id }) => id === "name"}
      onItemsChange={setColumns}
      style={{ width: 280 }}
    >
      {({ title }) => title}
    </SortableList>
  );
}`,en:`import { useState } from "react";
import { SortableList } from "./ui/sortable-list";

export function FixedRow() {
  const [columns, setColumns] = useState([
    { id: "name", title: "Name" },
    { id: "team", title: "Team" },
    { id: "mail", title: "Email address" },
    { id: "joined", title: "Start date" },
  ]);
  return (
    <SortableList
      label="Columns to export"
      items={columns}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      isFixed={({ id }) => id === "name"}
      onItemsChange={setColumns}
      style={{ width: 280 }}
    >
      {({ title }) => title}
    </SortableList>
  );
}`,key:`sortable-list.code.fixed-row`},needs:{parts:[],packages:[]},title:e.fixedRow,note:e.fixedRowNote,of:v}),(0,m.jsx)(i,{id:`with-controls`,code:{ja:`import { Trash2 } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { SortableList } from "./ui/sortable-list";
import { Switch } from "./ui/switch";

export function WithControls() {
  const [steps, setSteps] = useState([
    {
      id: "laptop",
      title: "パソコンの受け取り",
      note: "3階の窓口で",
      isRequired: true,
    },
    { id: "tour", title: "社内の案内", isRequired: false },
    {
      id: "lunch",
      title: "チームでランチ",
      note: "正午に1階で集合",
      isRequired: false,
    },
  ]);
  return (
    <SortableList
      label="初日の準備"
      items={steps}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      onItemsChange={setSteps}
      style={{ width: 360 }}
    >
      {({ id, title, note, isRequired }) => (
        <>
          <span className="ui-ink-box" style={{ flex: 1, minWidth: 0 }}>
            <span>{title}</span>
            {note !== undefined && (
              <span
                style={{
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                  lineHeight: "var(--leading-note)",
                }}
              >
                {note}
              </span>
            )}
          </span>
          <Switch
            size="small"
            label={\`「\${title}」を必須にする\`}
            checked={isRequired}
            onCheckedChange={(checked) =>
              setSteps((all) =>
                all.map((each) =>
                  each.id === id ? { ...each, isRequired: checked } : each,
                ),
              )
            }
          />
          <IconButton
            label={\`「\${title}」を削除\`}
            size="compact"
            tone="plain"
            tooltip={false}
            disabled={steps.length === 1}
            onClick={() =>
              setSteps((all) => all.filter((each) => each.id !== id))
            }
          >
            <Icon icon={Trash2} />
          </IconButton>
        </>
      )}
    </SortableList>
  );
}`,zh:`import { Trash2 } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { SortableList } from "./ui/sortable-list";
import { Switch } from "./ui/switch";

export function WithControls() {
  const [steps, setSteps] = useState([
    { id: "laptop", title: "领取电脑", note: "在三楼服务台", isRequired: true },
    { id: "tour", title: "参观办公室", isRequired: false },
    {
      id: "lunch",
      title: "和团队吃午饭",
      note: "中午在一楼集合",
      isRequired: false,
    },
  ]);
  return (
    <SortableList
      label="入职第一天"
      items={steps}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      onItemsChange={setSteps}
      style={{ width: 360 }}
    >
      {({ id, title, note, isRequired }) => (
        <>
          <span className="ui-ink-box" style={{ flex: 1, minWidth: 0 }}>
            <span>{title}</span>
            {note !== undefined && (
              <span
                style={{
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                  lineHeight: "var(--leading-note)",
                }}
              >
                {note}
              </span>
            )}
          </span>
          <Switch
            size="small"
            label={\`将“\${title}”设为必做\`}
            checked={isRequired}
            onCheckedChange={(checked) =>
              setSteps((all) =>
                all.map((each) =>
                  each.id === id ? { ...each, isRequired: checked } : each,
                ),
              )
            }
          />
          <IconButton
            label={\`删除“\${title}”\`}
            size="compact"
            tone="plain"
            tooltip={false}
            disabled={steps.length === 1}
            onClick={() =>
              setSteps((all) => all.filter((each) => each.id !== id))
            }
          >
            <Icon icon={Trash2} />
          </IconButton>
        </>
      )}
    </SortableList>
  );
}`,en:`import { Trash2 } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { SortableList } from "./ui/sortable-list";
import { Switch } from "./ui/switch";

export function WithControls() {
  const [steps, setSteps] = useState([
    {
      id: "laptop",
      title: "Pick up the laptop",
      note: "At the desk on floor 3",
      isRequired: true,
    },
    { id: "tour", title: "Tour of the office", isRequired: false },
    {
      id: "lunch",
      title: "Lunch with the team",
      note: "Meet downstairs at noon",
      isRequired: false,
    },
  ]);
  return (
    <SortableList
      label="First day"
      items={steps}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      onItemsChange={setSteps}
      style={{ width: 360 }}
    >
      {({ id, title, note, isRequired }) => (
        <>
          <span className="ui-ink-box" style={{ flex: 1, minWidth: 0 }}>
            <span>{title}</span>
            {note !== undefined && (
              <span
                style={{
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                  lineHeight: "var(--leading-note)",
                }}
              >
                {note}
              </span>
            )}
          </span>
          <Switch
            size="small"
            label={\`Make “\${title}” required\`}
            checked={isRequired}
            onCheckedChange={(checked) =>
              setSteps((all) =>
                all.map((each) =>
                  each.id === id ? { ...each, isRequired: checked } : each,
                ),
              )
            }
          />
          <IconButton
            label={\`Remove “\${title}”\`}
            size="compact"
            tone="plain"
            tooltip={false}
            disabled={steps.length === 1}
            onClick={() =>
              setSteps((all) => all.filter((each) => each.id !== id))
            }
          >
            <Icon icon={Trash2} />
          </IconButton>
        </>
      )}
    </SortableList>
  );
}`,key:`sortable-list.code.with-controls`},needs:{parts:[`switch`],packages:[]},title:e.controls,of:y}),(0,m.jsx)(i,{id:`scrolling`,code:{ja:`import { useState } from "react";
import { ScrollArea } from "./ui/scroll-area";
import { SortableList } from "./ui/sortable-list";

export function Scrolling() {
  const [visits, setVisits] = useState([
    { id: "station", title: "駅前の書店" },
    { id: "bakery", title: "坂の上のパン屋" },
    { id: "clinic", title: "中央クリニック" },
    { id: "school", title: "みどり小学校" },
    { id: "library", title: "市立図書館" },
    { id: "florist", title: "角の花屋" },
    { id: "museum", title: "郷土資料館" },
    { id: "cafe", title: "川沿いの喫茶店" },
  ]);
  return (
    <ScrollArea style={{ width: 320, height: 240 }}>
      <SortableList
        label="今日の訪問先"
        items={visits}
        itemKey={({ id }) => id}
        itemName={({ title }) => title}
        onItemsChange={setVisits}
        style={{ padding: "var(--space-4) var(--space-8) var(--space-8)" }}
      >
        {({ title }, index) => (
          <>
            <span
              className="ui-tabular"
              style={{ minWidth: "1.2em", color: "var(--color-text-3)" }}
            >
              {index + 1}
            </span>
            <span style={{ flex: 1, minWidth: 0 }}>{title}</span>
          </>
        )}
      </SortableList>
    </ScrollArea>
  );
}`,zh:`import { useState } from "react";
import { ScrollArea } from "./ui/scroll-area";
import { SortableList } from "./ui/sortable-list";

export function Scrolling() {
  const [visits, setVisits] = useState([
    { id: "station", title: "车站旁的书店" },
    { id: "bakery", title: "坡上的面包房" },
    { id: "clinic", title: "中心诊所" },
    { id: "school", title: "绿地小学" },
    { id: "library", title: "市图书馆" },
    { id: "florist", title: "街角花店" },
    { id: "museum", title: "地方博物馆" },
    { id: "cafe", title: "河边咖啡馆" },
  ]);
  return (
    <ScrollArea style={{ width: 320, height: 240 }}>
      <SortableList
        label="今天的拜访顺序"
        items={visits}
        itemKey={({ id }) => id}
        itemName={({ title }) => title}
        onItemsChange={setVisits}
        style={{ padding: "var(--space-4) var(--space-8) var(--space-8)" }}
      >
        {({ title }, index) => (
          <>
            <span
              className="ui-tabular"
              style={{ minWidth: "1.2em", color: "var(--color-text-3)" }}
            >
              {index + 1}
            </span>
            <span style={{ flex: 1, minWidth: 0 }}>{title}</span>
          </>
        )}
      </SortableList>
    </ScrollArea>
  );
}`,en:`import { useState } from "react";
import { ScrollArea } from "./ui/scroll-area";
import { SortableList } from "./ui/sortable-list";

export function Scrolling() {
  const [visits, setVisits] = useState([
    { id: "station", title: "Bookshop by the station" },
    { id: "bakery", title: "Hilltop bakery" },
    { id: "clinic", title: "Central clinic" },
    { id: "school", title: "Green Lane school" },
    { id: "library", title: "City library" },
    { id: "florist", title: "Corner florist" },
    { id: "museum", title: "Local history museum" },
    { id: "cafe", title: "Riverside café" },
  ]);
  return (
    <ScrollArea style={{ width: 320, height: 240 }}>
      <SortableList
        label="Today’s visits"
        items={visits}
        itemKey={({ id }) => id}
        itemName={({ title }) => title}
        onItemsChange={setVisits}
        style={{ padding: "var(--space-4) var(--space-8) var(--space-8)" }}
      >
        {({ title }, index) => (
          <>
            <span
              className="ui-tabular"
              style={{ minWidth: "1.2em", color: "var(--color-text-3)" }}
            >
              {index + 1}
            </span>
            <span style={{ flex: 1, minWidth: 0 }}>{title}</span>
          </>
        )}
      </SortableList>
    </ScrollArea>
  );
}`,key:`sortable-list.code.scrolling`},needs:{parts:[`scroll-area`],packages:[]},title:e.scrolling,note:e.scrollingNote,of:b})]})}export{x as default,h as meta,g as texts};