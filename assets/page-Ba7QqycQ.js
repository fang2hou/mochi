var e={texts:{basic:`基本用法`,panes:`雙欄版面`,whole:`全頁應用程式版面`,wholeNote:`頁面標題列固定在頂端，下方各欄位可各自獨立捲動。`,entry:`置中單一卡片`,entryNote:`適用於登入、404 或錯誤頁面。`,title:`春季改版上線`,untitled:`未命名`,active:`進行中`,switch:`切換檢視`,tasks:`待辦事項`,settings:`設定`,add:`新增事項`,sort:`排序`,progress:`執行進度`,done:`已完成`,left:`未完成`,items:`項`,memo:`備忘`,memoText:`預計於 3月10日正式上線。`,missing:`找不到頁面`,missingText:`此頁面可能已被刪除，或網址有所變更。`,home:`返回首頁`,t1:`確認報價單內容`,t2:`寄出合約範本`,t3:`預約說明會會議室`,t4:`盤點資料轉移範圍`,t5:`指派常見問題負責人`,t6:`公告正式上線日期`,t7:`設定錄影存取權限`,t8:`準備會後問卷`},code:{basic:`import { FolderOpen } from "lucide-react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Page, PageBody } from "./ui/page";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Basic() {
  return (
    <div style={{ width: "100%", height: 320 }}>
      <Page>
        <PageHeader>
          <PageTitle icon={FolderOpen} title="春季改版上線" />
        </PageHeader>
        <PageBody>
          <Card>
            <CardHeader>
              <CardTitle>備忘</CardTitle>
            </CardHeader>
            預計於 3月10日正式上線。
          </Card>
        </PageBody>
      </Page>
    </div>
  );
}`,panes:`import { Card, CardHeader, CardTitle } from "./ui/card";
import { Page, PageBody } from "./ui/page";

export function Panes() {
  return (
    <div style={{ width: "100%", height: 320 }}>
      <Page>
        <PageBody columns="minmax(0, 1fr) minmax(0, 1fr)">
          <Card>
            <CardHeader>
              <CardTitle>待辦事項</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>備忘</CardTitle>
            </CardHeader>
            預計於 3月10日正式上線。
          </Card>
        </PageBody>
      </Page>
    </div>
  );
}`,"single-card":`import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { CenteredPage } from "./ui/page";

export function SingleCard() {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <CenteredPage>
        <Card size="large">
          <CardHeader>
            <CardTitle>找不到頁面</CardTitle>
          </CardHeader>
          此頁面可能已被刪除，或網址有所變更。
          <Button tone="primary" style={{ alignSelf: "flex-start" }}>
            返回首頁
          </Button>
        </Card>
      </CenteredPage>
    </div>
  );
}`,"whole-screen":`import { FolderOpen, Plus, Settings } from "lucide-react";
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
  const [title, setTitle] = useState("春季改版上線");
  return (
    <div style={{ width: "100%", height: 560 }}>
      <Page>
        <PageHeader>
          <PageTitle
            icon={FolderOpen}
            title={title}
            placeholder="未命名"
            status={<Badge tone="success">進行中</Badge>}
            onRename={setTitle}
          />
          <PageHeaderNav aria-label="切換檢視">
            <Button tone="quiet" size="small">
              待辦事項
            </Button>
          </PageHeaderNav>
          <PageHeaderActions>
            <IconButton label="設定" tone="ghost" tooltipAlign="end">
              <Icon icon={Settings} size={20} />
            </IconButton>
            <Button tone="primary" leading={<Icon icon={Plus} />}>
              新增事項
            </Button>
          </PageHeaderActions>
        </PageHeader>
        <PageBody columns="minmax(0, 1fr) 300px">
          <Card>
            <CardHeader>
              <CardTitle>待辦事項</CardTitle>
              <CardActions>
                <Button tone="ghost" size="small">
                  排序
                </Button>
              </CardActions>
            </CardHeader>
            <ScrollArea>
              <List>
                <Task title="確認報價單內容" />
                <Task title="寄出合約範本" />
                <Task title="預約說明會會議室" />
                <Task title="盤點資料轉移範圍" />
                <Task title="指派常見問題負責人" />
                <Task title="公告正式上線日期" />
                <Task title="設定錄影存取權限" />
                <Task title="準備會後問卷" />
              </List>
            </ScrollArea>
          </Card>
          <PageColumn>
            <Card>
              <CardHeader>
                <CardTitle>執行進度</CardTitle>
              </CardHeader>
              <StatGroup>
                <StatTile label="已完成" value="12" unit="項" primary />
                <StatTile label="未完成" value="8" unit="項" />
              </StatGroup>
            </Card>
            <Card data-fill="">
              <CardHeader>
                <CardTitle>備忘</CardTitle>
              </CardHeader>
              預計於 3月10日正式上線。
            </Card>
          </PageColumn>
        </PageBody>
      </Page>
    </div>
  );
}`}};export{e as default};