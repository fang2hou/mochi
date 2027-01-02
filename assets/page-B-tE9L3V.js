import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{t}from"./folder-open-9eCUhlvf.js";import{t as n}from"./plus-DrJGwTY0.js";import{t as r}from"./settings-CBacoj8A.js";import{Al as i,Au as a,Br as o,Id as s,Ji as c,Kr as l,Ul as u,Ur as d,Wl as f,b as p,d as m,ku as h,l as g,lo as _,o as v,p as y,qi as b,qr as x,y as S}from"./index-CdqvBSHy.js";import{i as C,n as w,r as T,t as E}from"./page-CkmO-xZb.js";import{i as D,n as O,r as k,t as A}from"./page-header-BMQuqljD.js";import{n as j,t as M}from"./stat-tile-C7uxwQzt.js";var N=e(s(),1),P=a(),F={title:{ja:`ページ`,zh:`页面布局`,en:`Page`},group:`layout`},I=c({ja:{basic:`基本`,panes:`2カラム`,whole:`画面全体のレイアウト`,wholeNote:`画面全体に広がり、カラムごとに独立してスクロールします。`,entry:`中央配置（CenteredPage）`,entryNote:`ログインや404ページ、エラー画面などに使います。`,title:`春の公開準備`,untitled:`名称未設定`,active:`進行中`,switch:`画面の切り替え`,tasks:`タスク`,settings:`設定`,add:`タスクを追加`,sort:`並べ替え`,progress:`進捗`,done:`完了`,left:`残り`,items:`件`,memo:`メモ`,memoText:`公開日は3月10日を予定しています。`,missing:`ページが見つかりません`,missingText:`削除されたか、アドレスが変わった可能性があります。`,home:`ホームへ戻る`,t1:`見積もりを確認する`,t2:`契約書のテンプレートを送る`,t3:`説明会の会場を予約する`,t4:`移行対象の一覧を作る`,t5:`問い合わせ窓口を決める`,t6:`公開日を社内に共有する`,t7:`録画の公開範囲を決める`,t8:`アンケートを準備する`},zh:{basic:`基本用法`,panes:`双栏布局`,whole:`完整页面`,wholeNote:`页面占满整个窗口，左右分栏各自独立滚动，切换页面时页头位置保持不变。`,entry:`居中页面`,entryNote:`使用 CenteredPage 将卡片居中，适合登录、404 和错误页。`,title:`春季发布准备`,untitled:`未命名`,active:`进行中`,switch:`切换页面`,tasks:`任务`,settings:`设置`,add:`添加任务`,sort:`排序`,progress:`进度`,done:`已完成`,left:`剩余`,items:`项`,memo:`备忘`,memoText:`计划于 3 月 10 日发布。`,missing:`找不到页面`,missingText:`页面可能已删除，或者链接地址有误。`,home:`返回首页`,t1:`确认报价`,t2:`发送合同模板`,t3:`预订说明会场地`,t4:`整理待迁移数据清单`,t5:`确定客户咨询入口`,t6:`内部公布上线日期`,t7:`确定录像的公开范围`,t8:`准备问卷`},en:{basic:`Basic`,panes:`Two panes`,whole:`Full-page layout`,wholeNote:`Each pane scrolls on its own below a fixed page header.`,entry:`Centered card`,entryNote:`Use for sign-in, 404, or error pages.`,title:`Spring launch`,untitled:`Untitled`,active:`Active`,switch:`Switch view`,tasks:`Tasks`,settings:`Settings`,add:`Add task`,sort:`Sort`,progress:`Progress`,done:`Done`,left:`Remaining`,items:`tasks`,memo:`Notes`,memoText:`The launch is scheduled for Mar 10.`,missing:`Page not found`,missingText:`It may have been deleted, or the URL changed.`,home:`Back to home`,t1:`Review the quote`,t2:`Send the contract template`,t3:`Book a room for the briefing`,t4:`Scope the data migration`,t5:`Assign FAQ owners`,t6:`Announce the launch date`,t7:`Set recording permissions`,t8:`Prepare the survey`}},`page.texts`);function L(){let e=b(I);return(0,P.jsx)(`div`,{style:{width:`100%`,height:320},children:(0,P.jsxs)(w,{children:[(0,P.jsx)(A,{children:(0,P.jsx)(D,{icon:t,title:e.title})}),(0,P.jsx)(T,{children:(0,P.jsxs)(o,{children:[(0,P.jsx)(d,{children:(0,P.jsx)(l,{children:e.memo})}),e.memoText]})})]})})}function R(){let e=b(I);return(0,P.jsx)(`div`,{style:{width:`100%`,height:320},children:(0,P.jsx)(w,{children:(0,P.jsxs)(T,{columns:`minmax(0, 1fr) minmax(0, 1fr)`,children:[(0,P.jsx)(o,{children:(0,P.jsx)(d,{children:(0,P.jsx)(l,{children:e.tasks})})}),(0,P.jsxs)(o,{children:[(0,P.jsx)(d,{children:(0,P.jsx)(l,{children:e.memo})}),e.memoText]})]})})})}function z({title:e}){return(0,P.jsx)(g,{children:(0,P.jsx)(m,{children:(0,P.jsx)(y,{title:e})})})}function B(){let e=b(I),[a,s]=(0,N.useState)(e.title);return(0,P.jsx)(`div`,{style:{width:`100%`,height:560},children:(0,P.jsxs)(w,{children:[(0,P.jsxs)(A,{children:[(0,P.jsx)(D,{icon:t,title:a,placeholder:e.untitled,status:(0,P.jsx)(h,{tone:`success`,children:e.active}),onRename:s}),(0,P.jsx)(k,{"aria-label":e.switch,children:(0,P.jsx)(u,{tone:`quiet`,size:`small`,children:e.tasks})}),(0,P.jsxs)(O,{children:[(0,P.jsx)(f,{label:e.settings,tone:`ghost`,tooltipAlign:`end`,children:(0,P.jsx)(i,{icon:r,size:20})}),(0,P.jsx)(u,{tone:`primary`,leading:(0,P.jsx)(i,{icon:n}),children:e.add})]})]}),(0,P.jsxs)(T,{columns:`minmax(0, 1fr) 300px`,children:[(0,P.jsxs)(o,{children:[(0,P.jsxs)(d,{children:[(0,P.jsx)(l,{children:e.tasks}),(0,P.jsx)(x,{children:(0,P.jsx)(u,{tone:`ghost`,size:`small`,children:e.sort})})]}),(0,P.jsx)(_,{children:(0,P.jsxs)(v,{children:[(0,P.jsx)(z,{title:e.t1}),(0,P.jsx)(z,{title:e.t2}),(0,P.jsx)(z,{title:e.t3}),(0,P.jsx)(z,{title:e.t4}),(0,P.jsx)(z,{title:e.t5}),(0,P.jsx)(z,{title:e.t6}),(0,P.jsx)(z,{title:e.t7}),(0,P.jsx)(z,{title:e.t8})]})})]}),(0,P.jsxs)(C,{children:[(0,P.jsxs)(o,{children:[(0,P.jsx)(d,{children:(0,P.jsx)(l,{children:e.progress})}),(0,P.jsxs)(M,{children:[(0,P.jsx)(j,{label:e.done,value:`12`,unit:e.items,primary:!0}),(0,P.jsx)(j,{label:e.left,value:`8`,unit:e.items})]})]}),(0,P.jsxs)(o,{"data-fill":``,children:[(0,P.jsx)(d,{children:(0,P.jsx)(l,{children:e.memo})}),e.memoText]})]})]})]})})}function V(){let e=b(I);return(0,P.jsx)(`div`,{style:{width:`100%`,height:300},children:(0,P.jsx)(E,{children:(0,P.jsxs)(o,{size:`large`,children:[(0,P.jsx)(d,{children:(0,P.jsx)(l,{children:e.missing})}),e.missingText,(0,P.jsx)(u,{tone:`primary`,style:{alignSelf:`flex-start`},children:e.home})]})})})}function H(){let e=b(I);return(0,P.jsxs)(p,{children:[(0,P.jsx)(S,{id:`basic`,code:{ja:`import { FolderOpen } from "lucide-react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Page, PageBody } from "./ui/page";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Basic() {
  return (
    <div style={{ width: "100%", height: 320 }}>
      <Page>
        <PageHeader>
          <PageTitle icon={FolderOpen} title="春の公開準備" />
        </PageHeader>
        <PageBody>
          <Card>
            <CardHeader>
              <CardTitle>メモ</CardTitle>
            </CardHeader>
            公開日は3月10日を予定しています。
          </Card>
        </PageBody>
      </Page>
    </div>
  );
}`,zh:`import { FolderOpen } from "lucide-react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Page, PageBody } from "./ui/page";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Basic() {
  return (
    <div style={{ width: "100%", height: 320 }}>
      <Page>
        <PageHeader>
          <PageTitle icon={FolderOpen} title="春季发布准备" />
        </PageHeader>
        <PageBody>
          <Card>
            <CardHeader>
              <CardTitle>备忘</CardTitle>
            </CardHeader>
            计划于 3 月 10 日发布。
          </Card>
        </PageBody>
      </Page>
    </div>
  );
}`,en:`import { FolderOpen } from "lucide-react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Page, PageBody } from "./ui/page";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Basic() {
  return (
    <div style={{ width: "100%", height: 320 }}>
      <Page>
        <PageHeader>
          <PageTitle icon={FolderOpen} title="Spring launch" />
        </PageHeader>
        <PageBody>
          <Card>
            <CardHeader>
              <CardTitle>Notes</CardTitle>
            </CardHeader>
            The launch is scheduled for Mar 10.
          </Card>
        </PageBody>
      </Page>
    </div>
  );
}`,key:`page.code.basic`},needs:{parts:[`card`,`page-header`],packages:[]},title:e.basic,flush:!0,of:L}),(0,P.jsx)(S,{id:`panes`,code:{ja:`import { Card, CardHeader, CardTitle } from "./ui/card";
import { Page, PageBody } from "./ui/page";

export function Panes() {
  return (
    <div style={{ width: "100%", height: 320 }}>
      <Page>
        <PageBody columns="minmax(0, 1fr) minmax(0, 1fr)">
          <Card>
            <CardHeader>
              <CardTitle>タスク</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>メモ</CardTitle>
            </CardHeader>
            公開日は3月10日を予定しています。
          </Card>
        </PageBody>
      </Page>
    </div>
  );
}`,zh:`import { Card, CardHeader, CardTitle } from "./ui/card";
import { Page, PageBody } from "./ui/page";

export function Panes() {
  return (
    <div style={{ width: "100%", height: 320 }}>
      <Page>
        <PageBody columns="minmax(0, 1fr) minmax(0, 1fr)">
          <Card>
            <CardHeader>
              <CardTitle>任务</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>备忘</CardTitle>
            </CardHeader>
            计划于 3 月 10 日发布。
          </Card>
        </PageBody>
      </Page>
    </div>
  );
}`,en:`import { Card, CardHeader, CardTitle } from "./ui/card";
import { Page, PageBody } from "./ui/page";

export function Panes() {
  return (
    <div style={{ width: "100%", height: 320 }}>
      <Page>
        <PageBody columns="minmax(0, 1fr) minmax(0, 1fr)">
          <Card>
            <CardHeader>
              <CardTitle>Tasks</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Notes</CardTitle>
            </CardHeader>
            The launch is scheduled for Mar 10.
          </Card>
        </PageBody>
      </Page>
    </div>
  );
}`,key:`page.code.panes`},needs:{parts:[`card`],packages:[]},title:e.panes,flush:!0,of:R}),(0,P.jsx)(S,{id:`single-card`,code:{ja:`import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { CenteredPage } from "./ui/page";

export function SingleCard() {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <CenteredPage>
        <Card size="large">
          <CardHeader>
            <CardTitle>ページが見つかりません</CardTitle>
          </CardHeader>
          削除されたか、アドレスが変わった可能性があります。
          <Button tone="primary" style={{ alignSelf: "flex-start" }}>
            ホームへ戻る
          </Button>
        </Card>
      </CenteredPage>
    </div>
  );
}`,zh:`import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { CenteredPage } from "./ui/page";

export function SingleCard() {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <CenteredPage>
        <Card size="large">
          <CardHeader>
            <CardTitle>找不到页面</CardTitle>
          </CardHeader>
          页面可能已删除，或者链接地址有误。
          <Button tone="primary" style={{ alignSelf: "flex-start" }}>
            返回首页
          </Button>
        </Card>
      </CenteredPage>
    </div>
  );
}`,en:`import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { CenteredPage } from "./ui/page";

export function SingleCard() {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <CenteredPage>
        <Card size="large">
          <CardHeader>
            <CardTitle>Page not found</CardTitle>
          </CardHeader>
          It may have been deleted, or the URL changed.
          <Button tone="primary" style={{ alignSelf: "flex-start" }}>
            Back to home
          </Button>
        </Card>
      </CenteredPage>
    </div>
  );
}`,key:`page.code.single-card`},needs:{parts:[`button`,`card`],packages:[]},title:e.entry,note:e.entryNote,flush:!0,of:V}),(0,P.jsx)(S,{id:`whole-screen`,code:{ja:`import { FolderOpen, Plus, Settings } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { Page, PageBody, PageColumn } from "./ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "./ui/page-header";
import { ScrollArea } from "./ui/scroll-area";
import { StatGroup, StatTile } from "./ui/stat-tile";

function Task({ title }: { readonly title: string }) {
  return (
    <ListItem>
      <ListRow>
        <ListText title={title} />
      </ListRow>
    </ListItem>
  );
}

export function WholeScreen() {
  const [title, setTitle] = useState("春の公開準備");
  return (
    <div style={{ width: "100%", height: 560 }}>
      <Page>
        <PageHeader>
          <PageTitle
            icon={FolderOpen}
            title={title}
            placeholder="名称未設定"
            status={<Badge tone="success">進行中</Badge>}
            onRename={setTitle}
          />
          <PageHeaderNav aria-label="画面の切り替え">
            <Button tone="quiet" size="small">
              タスク
            </Button>
          </PageHeaderNav>
          <PageHeaderActions>
            <IconButton label="設定" tone="ghost" tooltipAlign="end">
              <Icon icon={Settings} size={20} />
            </IconButton>
            <Button tone="primary" leading={<Icon icon={Plus} />}>
              タスクを追加
            </Button>
          </PageHeaderActions>
        </PageHeader>
        <PageBody columns="minmax(0, 1fr) 300px">
          <Card>
            <CardHeader>
              <CardTitle>タスク</CardTitle>
              <CardActions>
                <Button tone="ghost" size="small">
                  並べ替え
                </Button>
              </CardActions>
            </CardHeader>
            <ScrollArea>
              <List>
                <Task title="見積もりを確認する" />
                <Task title="契約書のテンプレートを送る" />
                <Task title="説明会の会場を予約する" />
                <Task title="移行対象の一覧を作る" />
                <Task title="問い合わせ窓口を決める" />
                <Task title="公開日を社内に共有する" />
                <Task title="録画の公開範囲を決める" />
                <Task title="アンケートを準備する" />
              </List>
            </ScrollArea>
          </Card>
          <PageColumn>
            <Card>
              <CardHeader>
                <CardTitle>進捗</CardTitle>
              </CardHeader>
              <StatGroup>
                <StatTile label="完了" value="12" unit="件" primary />
                <StatTile label="残り" value="8" unit="件" />
              </StatGroup>
            </Card>
            <Card data-fill="">
              <CardHeader>
                <CardTitle>メモ</CardTitle>
              </CardHeader>
              公開日は3月10日を予定しています。
            </Card>
          </PageColumn>
        </PageBody>
      </Page>
    </div>
  );
}`,zh:`import { FolderOpen, Plus, Settings } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { Page, PageBody, PageColumn } from "./ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "./ui/page-header";
import { ScrollArea } from "./ui/scroll-area";
import { StatGroup, StatTile } from "./ui/stat-tile";

function Task({ title }: { readonly title: string }) {
  return (
    <ListItem>
      <ListRow>
        <ListText title={title} />
      </ListRow>
    </ListItem>
  );
}

export function WholeScreen() {
  const [title, setTitle] = useState("春季发布准备");
  return (
    <div style={{ width: "100%", height: 560 }}>
      <Page>
        <PageHeader>
          <PageTitle
            icon={FolderOpen}
            title={title}
            placeholder="未命名"
            status={<Badge tone="success">进行中</Badge>}
            onRename={setTitle}
          />
          <PageHeaderNav aria-label="切换页面">
            <Button tone="quiet" size="small">
              任务
            </Button>
          </PageHeaderNav>
          <PageHeaderActions>
            <IconButton label="设置" tone="ghost" tooltipAlign="end">
              <Icon icon={Settings} size={20} />
            </IconButton>
            <Button tone="primary" leading={<Icon icon={Plus} />}>
              添加任务
            </Button>
          </PageHeaderActions>
        </PageHeader>
        <PageBody columns="minmax(0, 1fr) 300px">
          <Card>
            <CardHeader>
              <CardTitle>任务</CardTitle>
              <CardActions>
                <Button tone="ghost" size="small">
                  排序
                </Button>
              </CardActions>
            </CardHeader>
            <ScrollArea>
              <List>
                <Task title="确认报价" />
                <Task title="发送合同模板" />
                <Task title="预订说明会场地" />
                <Task title="整理待迁移数据清单" />
                <Task title="确定客户咨询入口" />
                <Task title="内部公布上线日期" />
                <Task title="确定录像的公开范围" />
                <Task title="准备问卷" />
              </List>
            </ScrollArea>
          </Card>
          <PageColumn>
            <Card>
              <CardHeader>
                <CardTitle>进度</CardTitle>
              </CardHeader>
              <StatGroup>
                <StatTile label="已完成" value="12" unit="项" primary />
                <StatTile label="剩余" value="8" unit="项" />
              </StatGroup>
            </Card>
            <Card data-fill="">
              <CardHeader>
                <CardTitle>备忘</CardTitle>
              </CardHeader>
              计划于 3 月 10 日发布。
            </Card>
          </PageColumn>
        </PageBody>
      </Page>
    </div>
  );
}`,en:`import { FolderOpen, Plus, Settings } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { Page, PageBody, PageColumn } from "./ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "./ui/page-header";
import { ScrollArea } from "./ui/scroll-area";
import { StatGroup, StatTile } from "./ui/stat-tile";

function Task({ title }: { readonly title: string }) {
  return (
    <ListItem>
      <ListRow>
        <ListText title={title} />
      </ListRow>
    </ListItem>
  );
}

export function WholeScreen() {
  const [title, setTitle] = useState("Spring launch");
  return (
    <div style={{ width: "100%", height: 560 }}>
      <Page>
        <PageHeader>
          <PageTitle
            icon={FolderOpen}
            title={title}
            placeholder="Untitled"
            status={<Badge tone="success">Active</Badge>}
            onRename={setTitle}
          />
          <PageHeaderNav aria-label="Switch view">
            <Button tone="quiet" size="small">
              Tasks
            </Button>
          </PageHeaderNav>
          <PageHeaderActions>
            <IconButton label="Settings" tone="ghost" tooltipAlign="end">
              <Icon icon={Settings} size={20} />
            </IconButton>
            <Button tone="primary" leading={<Icon icon={Plus} />}>
              Add task
            </Button>
          </PageHeaderActions>
        </PageHeader>
        <PageBody columns="minmax(0, 1fr) 300px">
          <Card>
            <CardHeader>
              <CardTitle>Tasks</CardTitle>
              <CardActions>
                <Button tone="ghost" size="small">
                  Sort
                </Button>
              </CardActions>
            </CardHeader>
            <ScrollArea>
              <List>
                <Task title="Review the quote" />
                <Task title="Send the contract template" />
                <Task title="Book a room for the briefing" />
                <Task title="Scope the data migration" />
                <Task title="Assign FAQ owners" />
                <Task title="Announce the launch date" />
                <Task title="Set recording permissions" />
                <Task title="Prepare the survey" />
              </List>
            </ScrollArea>
          </Card>
          <PageColumn>
            <Card>
              <CardHeader>
                <CardTitle>Progress</CardTitle>
              </CardHeader>
              <StatGroup>
                <StatTile label="Done" value="12" unit="tasks" primary />
                <StatTile label="Remaining" value="8" unit="tasks" />
              </StatGroup>
            </Card>
            <Card data-fill="">
              <CardHeader>
                <CardTitle>Notes</CardTitle>
              </CardHeader>
              The launch is scheduled for Mar 10.
            </Card>
          </PageColumn>
        </PageBody>
      </Page>
    </div>
  );
}`,key:`page.code.whole-screen`},needs:{parts:[`badge`,`button`,`card`,`icon`,`list`,`page-header`,`stat-tile`],packages:[]},title:e.whole,note:e.wholeNote,flush:!0,of:B})]})}export{H as default,F as meta,I as texts};