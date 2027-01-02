import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{$l as t,Bl as n,Id as r,Ji as i,Od as a,Wd as o,Yi as s,b as c,eu as l,lr as u,lu as d,x as f}from"./index-CM4ERr-A.js";import{t as p}from"./circle-question-mark-CKy8nJoV.js";import{t as m}from"./settings-DC5KtEjY.js";import{i as h,n as g,r as _,t as v}from"./page-header-BbtMvxko.js";var y=e(o(),1),b=d(),x={title:{ja:`ページヘッダー`,zh:`页头`,en:`Page header`},group:`layout`},S=s({ja:{basic:`基本`,emptyTitle:`未入力のとき`,loadingTitle:`読み込み中`,narrowTitle:`長いタイトルの省略`,places:`ナビゲーションとアクション`,placesNote:``,rename:`タイトルのインライン編集`,renameNote:`タイトルか編集ボタンをクリックして変更でき、Enter で保存、Esc でキャンセルします。`,narrow:`読み込み中と狭い画面`,narrowNote:`タイトルが先に省略され、バッジは常に全体が表示されます。`,help:`ヘルプ`,settings:`設定`,title:`導入に向けた打ち合わせ`,knowledge:`ナレッジ`,switch:`画面の切り替え`,all:`すべて`,preparing:`準備中`,untitled:`名称未設定`,long:`来期の採用計画と新入社員研修のスケジュール案`,check:`要確認`},zh:{basic:`基本用法`,emptyTitle:`空标题占位`,loadingTitle:`加载中`,narrowTitle:`窄屏`,places:`居中导航`,placesNote:`标题在左、操作在右，中间放切换视图的导航。`,rename:`行内重命名`,renameNote:`点击标题或编辑图标即可改名，按 Enter 保存，Esc 取消。`,narrow:`加载与窄屏`,narrowNote:`空间不够时优先省略标题，旁边的状态徽标完整保留。`,help:`帮助`,settings:`设置`,title:`上线准备会`,knowledge:`知识库`,switch:`切换页面`,all:`全部`,preparing:`准备中`,untitled:`未命名`,long:`下一季度各部门招聘名额与新员工培训安排讨论会`,check:`待确认`},en:{basic:`Basic`,emptyTitle:`Untitled state`,loadingTitle:`Loading`,narrowTitle:`Narrow`,places:`With navigation and actions`,placesNote:``,rename:`Inline rename`,renameNote:`Click the title or edit button to rename. Enter saves, Esc cancels.`,narrow:`Loading and narrow`,narrowNote:`In narrow spaces, the title truncates first so the status badge stays readable.`,help:`Help`,settings:`Settings`,title:`Launch plan`,knowledge:`Docs`,switch:`Switch view`,all:`All`,preparing:`Upcoming`,untitled:`Untitled`,long:`Q2 engineering hiring plan and onboarding schedule`,check:`Needs review`}},`page-header.texts`);function C(){let e=i(S);return(0,b.jsx)(`div`,{style:{width:`100%`},children:(0,b.jsx)(v,{children:(0,b.jsx)(h,{icon:r,title:e.knowledge})})})}function w(){let e=i(S);return(0,b.jsx)(`div`,{style:{width:`100%`},children:(0,b.jsxs)(v,{children:[(0,b.jsx)(h,{icon:r,title:e.knowledge}),(0,b.jsx)(_,{"aria-label":e.switch,children:(0,b.jsx)(t,{tone:`quiet`,size:`small`,children:e.all})}),(0,b.jsxs)(g,{children:[(0,b.jsx)(l,{label:e.help,tone:`ghost`,children:(0,b.jsx)(n,{icon:p,size:20})}),(0,b.jsx)(l,{label:e.settings,tone:`ghost`,tooltipAlign:`end`,children:(0,b.jsx)(n,{icon:m,size:20})})]})]})})}function T(){let e=i(S),[t,n]=(0,y.useState)(e.title);return(0,b.jsx)(`div`,{style:{width:`100%`},children:(0,b.jsx)(v,{children:(0,b.jsx)(h,{icon:a,title:t,status:(0,b.jsx)(u,{tone:`info`,children:e.preparing}),maxLength:100,onRename:n})})})}function E(){let e=i(S),[t,n]=(0,y.useState)(``);return(0,b.jsx)(`div`,{style:{width:`100%`},children:(0,b.jsx)(v,{children:(0,b.jsx)(h,{icon:a,title:t,placeholder:e.untitled,onRename:n})})})}function D(){return(0,b.jsx)(`div`,{style:{width:`100%`},children:(0,b.jsx)(v,{children:(0,b.jsx)(h,{icon:a,title:void 0})})})}function O(){let e=i(S);return(0,b.jsx)(`div`,{style:{width:520},children:(0,b.jsxs)(v,{children:[(0,b.jsx)(h,{icon:a,title:e.long,status:(0,b.jsx)(u,{tone:`warning`,children:e.check})}),(0,b.jsxs)(g,{children:[(0,b.jsx)(l,{label:e.help,tone:`ghost`,children:(0,b.jsx)(n,{icon:p,size:20})}),(0,b.jsx)(l,{label:e.settings,tone:`ghost`,tooltipAlign:`end`,children:(0,b.jsx)(n,{icon:m,size:20})})]})]})})}function k(){let e=i(S);return(0,b.jsxs)(f,{children:[(0,b.jsx)(c,{id:`basic`,code:{ja:`import { BookOpen } from "lucide-react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Basic() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={BookOpen} title="ナレッジ" />
      </PageHeader>
    </div>
  );
}`,zh:`import { BookOpen } from "lucide-react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Basic() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={BookOpen} title="知识库" />
      </PageHeader>
    </div>
  );
}`,en:`import { BookOpen } from "lucide-react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Basic() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={BookOpen} title="Docs" />
      </PageHeader>
    </div>
  );
}`,key:`page-header.code.basic`},needs:{parts:[],packages:[]},title:e.basic,flush:!0,of:C}),(0,b.jsx)(c,{id:`fixed-places`,code:{ja:`import { BookOpen, CircleQuestionMark, Settings } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "./ui/page-header";

export function FixedPlaces() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={BookOpen} title="ナレッジ" />
        <PageHeaderNav aria-label="画面の切り替え">
          <Button tone="quiet" size="small">
            すべて
          </Button>
        </PageHeaderNav>
        <PageHeaderActions>
          <IconButton label="ヘルプ" tone="ghost">
            <Icon icon={CircleQuestionMark} size={20} />
          </IconButton>
          <IconButton label="設定" tone="ghost" tooltipAlign="end">
            <Icon icon={Settings} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}`,zh:`import { BookOpen, CircleQuestionMark, Settings } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "./ui/page-header";

export function FixedPlaces() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={BookOpen} title="知识库" />
        <PageHeaderNav aria-label="切换页面">
          <Button tone="quiet" size="small">
            全部
          </Button>
        </PageHeaderNav>
        <PageHeaderActions>
          <IconButton label="帮助" tone="ghost">
            <Icon icon={CircleQuestionMark} size={20} />
          </IconButton>
          <IconButton label="设置" tone="ghost" tooltipAlign="end">
            <Icon icon={Settings} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}`,en:`import { BookOpen, CircleQuestionMark, Settings } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "./ui/page-header";

export function FixedPlaces() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={BookOpen} title="Docs" />
        <PageHeaderNav aria-label="Switch view">
          <Button tone="quiet" size="small">
            All
          </Button>
        </PageHeaderNav>
        <PageHeaderActions>
          <IconButton label="Help" tone="ghost">
            <Icon icon={CircleQuestionMark} size={20} />
          </IconButton>
          <IconButton label="Settings" tone="ghost" tooltipAlign="end">
            <Icon icon={Settings} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}`,key:`page-header.code.fixed-places`},needs:{parts:[],packages:[]},title:e.places,note:e.placesNote,flush:!0,of:w}),(0,b.jsx)(c,{id:`renaming`,code:{ja:`import { FileText } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Renaming() {
  const [title, setTitle] = useState("導入に向けた打ち合わせ");
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title={title}
          status={<Badge tone="info">準備中</Badge>}
          maxLength={100}
          onRename={setTitle}
        />
      </PageHeader>
    </div>
  );
}`,zh:`import { FileText } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Renaming() {
  const [title, setTitle] = useState("上线准备会");
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title={title}
          status={<Badge tone="info">准备中</Badge>}
          maxLength={100}
          onRename={setTitle}
        />
      </PageHeader>
    </div>
  );
}`,en:`import { FileText } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Renaming() {
  const [title, setTitle] = useState("Launch plan");
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title={title}
          status={<Badge tone="info">Upcoming</Badge>}
          maxLength={100}
          onRename={setTitle}
        />
      </PageHeader>
    </div>
  );
}`,key:`page-header.code.renaming`},needs:{parts:[`badge`],packages:[]},title:e.rename,note:e.renameNote,flush:!0,of:T}),(0,b.jsx)(c,{id:`untitled`,code:{ja:`import { FileText } from "lucide-react";
import { useState } from "react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Untitled() {
  const [title, setTitle] = useState("");
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title={title}
          placeholder="名称未設定"
          onRename={setTitle}
        />
      </PageHeader>
    </div>
  );
}`,zh:`import { FileText } from "lucide-react";
import { useState } from "react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Untitled() {
  const [title, setTitle] = useState("");
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title={title}
          placeholder="未命名"
          onRename={setTitle}
        />
      </PageHeader>
    </div>
  );
}`,en:`import { FileText } from "lucide-react";
import { useState } from "react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Untitled() {
  const [title, setTitle] = useState("");
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title={title}
          placeholder="Untitled"
          onRename={setTitle}
        />
      </PageHeader>
    </div>
  );
}`,key:`page-header.code.untitled`},needs:{parts:[],packages:[]},title:e.emptyTitle,flush:!0,of:E}),(0,b.jsx)(c,{id:`loading`,code:{ja:`import { FileText } from "lucide-react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Loading() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={FileText} title={undefined} />
      </PageHeader>
    </div>
  );
}`,zh:`import { FileText } from "lucide-react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Loading() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={FileText} title={undefined} />
      </PageHeader>
    </div>
  );
}`,en:`import { FileText } from "lucide-react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Loading() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={FileText} title={undefined} />
      </PageHeader>
    </div>
  );
}`,key:`page-header.code.loading`},needs:{parts:[],packages:[]},title:e.loadingTitle,flush:!0,of:D}),(0,b.jsx)(c,{id:`narrow`,code:{ja:`import { CircleQuestionMark, FileText, Settings } from "lucide-react";
import { Badge } from "./ui/badge";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";

export function Narrow() {
  return (
    <div style={{ width: 520 }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title="来期の採用計画と新入社員研修のスケジュール案"
          status={<Badge tone="warning">要確認</Badge>}
        />
        <PageHeaderActions>
          <IconButton label="ヘルプ" tone="ghost">
            <Icon icon={CircleQuestionMark} size={20} />
          </IconButton>
          <IconButton label="設定" tone="ghost" tooltipAlign="end">
            <Icon icon={Settings} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}`,zh:`import { CircleQuestionMark, FileText, Settings } from "lucide-react";
import { Badge } from "./ui/badge";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";

export function Narrow() {
  return (
    <div style={{ width: 520 }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title="下一季度各部门招聘名额与新员工培训安排讨论会"
          status={<Badge tone="warning">待确认</Badge>}
        />
        <PageHeaderActions>
          <IconButton label="帮助" tone="ghost">
            <Icon icon={CircleQuestionMark} size={20} />
          </IconButton>
          <IconButton label="设置" tone="ghost" tooltipAlign="end">
            <Icon icon={Settings} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}`,en:`import { CircleQuestionMark, FileText, Settings } from "lucide-react";
import { Badge } from "./ui/badge";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";

export function Narrow() {
  return (
    <div style={{ width: 520 }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title="Q2 engineering hiring plan and onboarding schedule"
          status={<Badge tone="warning">Needs review</Badge>}
        />
        <PageHeaderActions>
          <IconButton label="Help" tone="ghost">
            <Icon icon={CircleQuestionMark} size={20} />
          </IconButton>
          <IconButton label="Settings" tone="ghost" tooltipAlign="end">
            <Icon icon={Settings} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}`,key:`page-header.code.narrow`},needs:{parts:[`badge`],packages:[]},title:e.narrowTitle,note:e.narrowNote,flush:!0,of:O})]})}export{k as default,x as meta,S as texts};