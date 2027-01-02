import{t as e}from"./search-x-duotone-DLwVH6zj.js";import{Al as t,Au as n,Br as r,Cr as i,Ji as a,Kr as o,Ul as s,Ur as c,b as l,bd as u,qi as d,y as f}from"./index-CiOPeR9O.js";import{t as p}from"./plus-DhpJ0Sop.js";import{t as m}from"./empty-state-CyaJwR-7.js";var h=n(),g={title:{ja:`空の状態`,zh:`空状态`,en:`Empty state`},group:`status`},_=a({ja:{basic:`基本`,forms:`アイコンとタイトルのみ`,titleOnly:`タイトルのみ`,loading:`スピナー付き`,searching:`文書を検索しています`,documents:`文書`,none:`文書はまだありません`,noneText:`作成した文書がここに表示されます。既存のファイルを取り込むこともできます。`,importIt:`取り込む`,create:`新規作成`,results:`検索結果`,noMatch:`「見積もり」に一致する文書はありません`,nothing:`該当なし`},zh:{basic:`基本用法`,forms:`只有图标和标题`,titleOnly:`只有标题`,loading:`搜索中`,searching:`正在搜索文档`,documents:`文档`,none:`还没有文档`,noneText:`新建的文档会显示在这里，也可以直接导入本地文件。`,importIt:`导入`,create:`新建`,results:`搜索结果`,noMatch:`没有与“报价”匹配的文档`,nothing:`没有结果`},en:{basic:`Basic`,forms:`Icon and title`,titleOnly:`Title only`,loading:`Loading state`,searching:`Searching documents…`,documents:`Documents`,none:`No documents yet`,noneText:`Documents you create or import appear here.`,importIt:`Import`,create:`New document`,results:`Results`,noMatch:`No documents match “quote”`,nothing:`Nothing found`}},`empty-state.texts`);function v(){let e=d(_);return(0,h.jsxs)(r,{style:{width:420},children:[(0,h.jsx)(c,{children:(0,h.jsx)(o,{children:e.documents})}),(0,h.jsx)(m,{icon:u,title:e.none,description:e.noneText,actions:(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(s,{tone:`ghost`,children:e.importIt}),(0,h.jsx)(s,{tone:`primary`,leading:(0,h.jsx)(t,{icon:p}),children:e.create})]})})]})}function y(){let t=d(_);return(0,h.jsxs)(r,{style:{width:420},children:[(0,h.jsx)(c,{children:(0,h.jsx)(o,{children:t.results})}),(0,h.jsx)(m,{icon:e,title:t.noMatch})]})}function b(){let e=d(_);return(0,h.jsx)(r,{style:{width:420},children:(0,h.jsx)(m,{title:e.nothing})})}function x(){let e=d(_);return(0,h.jsx)(r,{style:{width:420},children:(0,h.jsx)(m,{icon:(0,h.jsx)(i,{size:24}),title:e.searching})})}function S(){let e=d(_);return(0,h.jsxs)(l,{children:[(0,h.jsx)(f,{id:`basic`,code:{ja:`import { FileText, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";

export function Basic() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>文書</CardTitle>
      </CardHeader>
      <EmptyState
        icon={FileText}
        title="文書はまだありません"
        description="作成した文書がここに表示されます。既存のファイルを取り込むこともできます。"
        actions={
          <>
            <Button tone="ghost">取り込む</Button>
            <Button tone="primary" leading={<Icon icon={Plus} />}>
              新規作成
            </Button>
          </>
        }
      />
    </Card>
  );
}`,zh:`import { FileText, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";

export function Basic() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>文档</CardTitle>
      </CardHeader>
      <EmptyState
        icon={FileText}
        title="还没有文档"
        description="新建的文档会显示在这里，也可以直接导入本地文件。"
        actions={
          <>
            <Button tone="ghost">导入</Button>
            <Button tone="primary" leading={<Icon icon={Plus} />}>
              新建
            </Button>
          </>
        }
      />
    </Card>
  );
}`,en:`import { FileText, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";

export function Basic() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>Documents</CardTitle>
      </CardHeader>
      <EmptyState
        icon={FileText}
        title="No documents yet"
        description="Documents you create or import appear here."
        actions={
          <>
            <Button tone="ghost">Import</Button>
            <Button tone="primary" leading={<Icon icon={Plus} />}>
              New document
            </Button>
          </>
        }
      />
    </Card>
  );
}`,key:`empty-state.code.basic`},needs:{parts:[`button`,`card`],packages:[]},title:e.basic,ground:`desk`,of:v}),(0,h.jsx)(f,{id:`icon-and-title`,code:{ja:`import { SearchXDuotone } from "lucide-extended-react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";

export function IconAndTitle() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>検索結果</CardTitle>
      </CardHeader>
      <EmptyState
        icon={SearchXDuotone}
        title="「見積もり」に一致する文書はありません"
      />
    </Card>
  );
}`,zh:`import { SearchXDuotone } from "lucide-extended-react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";

export function IconAndTitle() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>搜索结果</CardTitle>
      </CardHeader>
      <EmptyState icon={SearchXDuotone} title="没有与“报价”匹配的文档" />
    </Card>
  );
}`,en:`import { SearchXDuotone } from "lucide-extended-react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";

export function IconAndTitle() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>Results</CardTitle>
      </CardHeader>
      <EmptyState icon={SearchXDuotone} title="No documents match “quote”" />
    </Card>
  );
}`,key:`empty-state.code.icon-and-title`},needs:{parts:[`card`],packages:[`lucide-extended-react`]},title:e.forms,ground:`desk`,of:y}),(0,h.jsx)(f,{id:`title-only`,code:{ja:`import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";

export function TitleOnly() {
  return (
    <Card style={{ width: 420 }}>
      <EmptyState title="該当なし" />
    </Card>
  );
}`,zh:`import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";

export function TitleOnly() {
  return (
    <Card style={{ width: 420 }}>
      <EmptyState title="没有结果" />
    </Card>
  );
}`,en:`import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";

export function TitleOnly() {
  return (
    <Card style={{ width: 420 }}>
      <EmptyState title="Nothing found" />
    </Card>
  );
}`,key:`empty-state.code.title-only`},needs:{parts:[`card`],packages:[]},title:e.titleOnly,ground:`desk`,of:b}),(0,h.jsx)(f,{id:`searching`,code:{ja:`import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Spinner } from "./ui/spinner";

export function Searching() {
  return (
    <Card style={{ width: 420 }}>
      <EmptyState icon={<Spinner size={24} />} title="文書を検索しています" />
    </Card>
  );
}`,zh:`import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Spinner } from "./ui/spinner";

export function Searching() {
  return (
    <Card style={{ width: 420 }}>
      <EmptyState icon={<Spinner size={24} />} title="正在搜索文档" />
    </Card>
  );
}`,en:`import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Spinner } from "./ui/spinner";

export function Searching() {
  return (
    <Card style={{ width: 420 }}>
      <EmptyState icon={<Spinner size={24} />} title="Searching documents…" />
    </Card>
  );
}`,key:`empty-state.code.searching`},needs:{parts:[`card`,`spinner`],packages:[]},title:e.loading,ground:`desk`,of:x})]})}export{S as default,g as meta,_ as texts};