var e={texts:{basic:`기본`,emptyTitle:`제목 없는 상태`,loadingTitle:`불러오는 중`,narrowTitle:`좁은 너비`,places:`탐색 경로와 작업 버튼`,placesNote:``,rename:`제목 바로 바꾸기`,renameNote:`제목이나 편집 버튼을 누르면 바로 수정합니다. Enter로 저장하고 Esc로 취소합니다.`,narrow:`로딩과 좁은 화면`,narrowNote:`공간이 좁아지면 상태 배지가 가려지지 않도록 제목부터 먼저 말줄임 처리됩니다.`,help:`도움말`,settings:`설정`,title:`출시 계획`,knowledge:`문서`,switch:`보기 전환`,all:`전체`,preparing:`예정`,untitled:`제목 없음`,long:`2분기 개발 직군 채용 계획과 온보딩 일정`,check:`검토 필요`},code:{basic:`import { BookOpen } from "lucide-react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Basic() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={BookOpen} title="문서" />
      </PageHeader>
    </div>
  );
}`,"fixed-places":`import { BookOpen, CircleQuestionMark, Settings } from "lucide-react";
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
        <PageTitle icon={BookOpen} title="문서" />
        <PageHeaderNav aria-label="보기 전환">
          <Button tone="quiet" size="small">
            전체
          </Button>
        </PageHeaderNav>
        <PageHeaderActions>
          <IconButton label="도움말" tone="ghost">
            <Icon icon={CircleQuestionMark} size={20} />
          </IconButton>
          <IconButton label="설정" tone="ghost" tooltipAlign="end">
            <Icon icon={Settings} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}`,renaming:`import { FileText } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Renaming() {
  const [title, setTitle] = useState("출시 계획");
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title={title}
          status={<Badge tone="info">예정</Badge>}
          maxLength={100}
          onRename={setTitle}
        />
      </PageHeader>
    </div>
  );
}`,untitled:`import { FileText } from "lucide-react";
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
          placeholder="제목 없음"
          onRename={setTitle}
        />
      </PageHeader>
    </div>
  );
}`,loading:`import { FileText } from "lucide-react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Loading() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={FileText} title={undefined} />
      </PageHeader>
    </div>
  );
}`,narrow:`import { CircleQuestionMark, FileText, Settings } from "lucide-react";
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
          title="2분기 개발 직군 채용 계획과 온보딩 일정"
          status={<Badge tone="warning">검토 필요</Badge>}
        />
        <PageHeaderActions>
          <IconButton label="도움말" tone="ghost">
            <Icon icon={CircleQuestionMark} size={20} />
          </IconButton>
          <IconButton label="설정" tone="ghost" tooltipAlign="end">
            <Icon icon={Settings} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}`}};export{e as default};