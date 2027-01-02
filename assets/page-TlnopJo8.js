var e={texts:{basic:`기본`,panes:`2단 분할`,whole:`전체 화면 레이아웃`,wholeNote:`고정된 페이지 헤더 아래에서 각 영역이 독립적으로 스크롤됩니다.`,entry:`가운데 카드`,entryNote:`로그인, 404, 오류 화면에 적합합니다.`,title:`봄 시즌 출시`,untitled:`제목 없음`,active:`진행 중`,switch:`보기 전환`,tasks:`할 일`,settings:`설정`,add:`할 일 추가`,sort:`정렬`,progress:`진행 현황`,done:`완료`,left:`남은 항목`,items:`개`,memo:`메모`,memoText:`출시 예정일은 3월 10일입니다.`,missing:`찾을 수 없는 페이지`,missingText:`삭제되었거나 주소가 변경된 페이지입니다.`,home:`홈으로 돌아가기`,t1:`견적서 검토`,t2:`표준 계약서 양식 발송`,t3:`설명회 회의실 예약`,t4:`데이터 이관 범위 확정`,t5:`자주 묻는 질문 담당자 지정`,t6:`출시 일정 공지`,t7:`녹화 권한 설정`,t8:`사전 설문지 준비`},code:{basic:`import { FolderOpen } from "lucide-react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Page, PageBody } from "./ui/page";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Basic() {
  return (
    <div style={{ width: "100%", height: 320 }}>
      <Page>
        <PageHeader>
          <PageTitle icon={FolderOpen} title="봄 시즌 출시" />
        </PageHeader>
        <PageBody>
          <Card>
            <CardHeader>
              <CardTitle>메모</CardTitle>
            </CardHeader>
            출시 예정일은 3월 10일입니다.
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
              <CardTitle>할 일</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>메모</CardTitle>
            </CardHeader>
            출시 예정일은 3월 10일입니다.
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
            <CardTitle>찾을 수 없는 페이지</CardTitle>
          </CardHeader>
          삭제되었거나 주소가 변경된 페이지입니다.
          <Button tone="primary" style={{ alignSelf: "flex-start" }}>
            홈으로 돌아가기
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
  const [title, setTitle] = useState("봄 시즌 출시");
  return (
    <div style={{ width: "100%", height: 560 }}>
      <Page>
        <PageHeader>
          <PageTitle
            icon={FolderOpen}
            title={title}
            placeholder="제목 없음"
            status={<Badge tone="success">진행 중</Badge>}
            onRename={setTitle}
          />
          <PageHeaderNav aria-label="보기 전환">
            <Button tone="quiet" size="small">
              할 일
            </Button>
          </PageHeaderNav>
          <PageHeaderActions>
            <IconButton label="설정" tone="ghost" tooltipAlign="end">
              <Icon icon={Settings} size={20} />
            </IconButton>
            <Button tone="primary" leading={<Icon icon={Plus} />}>
              할 일 추가
            </Button>
          </PageHeaderActions>
        </PageHeader>
        <PageBody columns="minmax(0, 1fr) 300px">
          <Card>
            <CardHeader>
              <CardTitle>할 일</CardTitle>
              <CardActions>
                <Button tone="ghost" size="small">
                  정렬
                </Button>
              </CardActions>
            </CardHeader>
            <ScrollArea>
              <List>
                <Task title="견적서 검토" />
                <Task title="표준 계약서 양식 발송" />
                <Task title="설명회 회의실 예약" />
                <Task title="데이터 이관 범위 확정" />
                <Task title="자주 묻는 질문 담당자 지정" />
                <Task title="출시 일정 공지" />
                <Task title="녹화 권한 설정" />
                <Task title="사전 설문지 준비" />
              </List>
            </ScrollArea>
          </Card>
          <PageColumn>
            <Card>
              <CardHeader>
                <CardTitle>진행 현황</CardTitle>
              </CardHeader>
              <StatGroup>
                <StatTile label="완료" value="12" unit="개" primary />
                <StatTile label="남은 항목" value="8" unit="개" />
              </StatGroup>
            </Card>
            <Card data-fill="">
              <CardHeader>
                <CardTitle>메모</CardTitle>
              </CardHeader>
              출시 예정일은 3월 10일입니다.
            </Card>
          </PageColumn>
        </PageBody>
      </Page>
    </div>
  );
}`}};export{e as default};