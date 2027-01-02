var e={texts:{shortNames:`짧은 이름`,shortIcons:`아이콘으로 축약`,shortening:`축약 조건`,listShort:`체크`,talkShort:`대화`,sizes:`크기`,basic:`기본`,basicNote:`Tab 키로 탭 목록에 포커스를 둔 뒤 좌우 방향키로 탭을 전환합니다.`,switch:`보기 전환`,withDisabled:`비활성화된 탭 포함`,scene:`사이드 패널`,sceneNote:`탭에 fill 속성을 지정하면 패널의 전체 너비를 고르게 나누어 쓰며, 가장자리의 핸들을 드래그해 변화를 확인할 수 있습니다.`,info:`회의 상세 정보`,list:`체크리스트`,listText:`출시 일정 확정, 파트별 담당자 지정, 기존 사내 도구와의 연동 범위까지 세 가지를 확인해야 합니다.`,digest:`핵심 요약`,digestText:`다음 달 출시에 앞서 두 가지 견적 안을 먼저 전달하기로 합의했습니다.`,talk:`대화 기록`,talkText:`“먼저 실제 사용자 의견부터 들어 보시죠.”라는 말로 회의를 시작했습니다.`,memo:`메모`,memoText:`다음 정기 회의에는 개발팀도 함께 부르기로 함.`,three:`출시 전에 확정해야 할 항목이 세 가지 있습니다.`,later:`핵심 요약은 회의가 끝난 뒤에 생성됩니다.`,tabsRoom:`여유 공간에 맞춘 표시`,tabsRoomNote:`선택한 항목의 작업 버튼이 나타나면 탭이 스스로 아이콘으로 줄어듭니다.`,selectAll:`전체 선택`,archive:`보관`,remove:`삭제`,mails:`메시지`,inbox:`받은편지함`,unread:`안 읽음`,sent:`보낸편지함`,inboxText:`서연 님이 다음 주 디자인 리뷰 일정표를 보내왔습니다.`,unreadText:`민수 님이 새 아이콘 시안과 피드백 문서를 공유했습니다.`,sentText:`재무팀에 지난달 출장 경비 정산 내역을 전달했습니다.`},code:{basic:`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Basic() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="보기 전환" widths="own" shorten="auto">
        <TabsTab value="list" short={ListChecks}>
          체크리스트
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          핵심 요약
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          대화 기록
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          메모
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">
        출시 일정 확정, 파트별 담당자 지정, 기존 사내 도구와의 연동 범위까지 세
        가지를 확인해야 합니다.
      </TabsPanel>
      <TabsPanel value="digest">
        다음 달 출시에 앞서 두 가지 견적 안을 먼저 전달하기로 합의했습니다.
      </TabsPanel>
      <TabsPanel value="talk">
        “먼저 실제 사용자 의견부터 들어 보시죠.”라는 말로 회의를 시작했습니다.
      </TabsPanel>
      <TabsPanel value="memo">
        다음 정기 회의에는 개발팀도 함께 부르기로 함.
      </TabsPanel>
    </Tabs>
  );
}`,sizes:`import { Tabs, TabsList, TabsTab } from "./ui/tabs";

function SizedTabs({
  size,
}: {
  readonly size: "large" | "regular" | "compact";
}) {
  return (
    <Tabs defaultValue="list">
      <TabsList label="보기 전환" size={size}>
        <TabsTab value="list">체크리스트</TabsTab>
        <TabsTab value="digest">핵심 요약</TabsTab>
      </TabsList>
    </Tabs>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <SizedTabs size="large" />
      <SizedTabs size="regular" />
      <SizedTabs size="compact" />
    </div>
  );
}`,"short-names":`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function ShortNames() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="보기 전환" shorten="all" widths="own">
        <TabsTab value="list" short="체크">
          체크리스트
        </TabsTab>
        <TabsTab value="digest">핵심 요약</TabsTab>
        <TabsTab value="talk" short="대화">
          대화 기록
        </TabsTab>
        <TabsTab value="memo">메모</TabsTab>
      </TabsList>
      <TabsPanel value="list">
        출시 일정 확정, 파트별 담당자 지정, 기존 사내 도구와의 연동 범위까지 세
        가지를 확인해야 합니다.
      </TabsPanel>
      <TabsPanel value="digest">
        다음 달 출시에 앞서 두 가지 견적 안을 먼저 전달하기로 합의했습니다.
      </TabsPanel>
      <TabsPanel value="talk">
        “먼저 실제 사용자 의견부터 들어 보시죠.”라는 말로 회의를 시작했습니다.
      </TabsPanel>
      <TabsPanel value="memo">
        다음 정기 회의에는 개발팀도 함께 부르기로 함.
      </TabsPanel>
    </Tabs>
  );
}`,"short-icons":`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function ShortIcons() {
  return (
    <Tabs defaultValue="digest" style={{ width: 420 }}>
      <TabsList label="보기 전환" shorten="others" widths="own">
        <TabsTab value="list" short={ListChecks}>
          체크리스트
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          핵심 요약
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          대화 기록
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          메모
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">
        출시 일정 확정, 파트별 담당자 지정, 기존 사내 도구와의 연동 범위까지 세
        가지를 확인해야 합니다.
      </TabsPanel>
      <TabsPanel value="digest">
        다음 달 출시에 앞서 두 가지 견적 안을 먼저 전달하기로 합의했습니다.
      </TabsPanel>
      <TabsPanel value="talk">
        “먼저 실제 사용자 의견부터 들어 보시죠.”라는 말로 회의를 시작했습니다.
      </TabsPanel>
      <TabsPanel value="memo">
        다음 정기 회의에는 개발팀도 함께 부르기로 함.
      </TabsPanel>
    </Tabs>
  );
}`,"beside-actions":`import { Archive, Inbox, Mail, Send, Trash2 } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Icon } from "./ui/icon";
import { ResizableFrame } from "./ui/resizable-frame";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function BesideActions() {
  const [chosen, setChosen] = useState(false);
  return (
    <ResizableFrame
      defaultSize={{ width: 372 }}
      minSize={{ width: 260 }}
      style={{ padding: "var(--space-8)" }}
    >
      <Tabs defaultValue="inbox">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-6)",
          }}
        >
          <Checkbox
            aria-label="전체 선택"
            checked={chosen}
            onCheckedChange={setChosen}
          />
          <div
            inert={!chosen}
            style={{
              display: "grid",
              flex: "none",
              gridTemplateColumns: chosen ? "minmax(0, 1fr)" : "minmax(0, 0fr)",
              marginInlineEnd: "auto",
              opacity: chosen ? 1 : 0,
              transition:
                "grid-template-columns var(--duration-screen) var(--ease-move), opacity var(--fade-in)",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "var(--group-gap)",
                overflow: "clip",
                overflowClipMargin: 4,
              }}
            >
              <IconButton label="보관">
                <Icon icon={Archive} />
              </IconButton>
              <IconButton label="삭제">
                <Icon icon={Trash2} />
              </IconButton>
            </div>
          </div>
          <TabsList label="메시지" shorten="auto">
            <TabsTab value="inbox" short={Inbox}>
              받은편지함
            </TabsTab>
            <TabsTab value="unread" short={Mail}>
              안 읽음
            </TabsTab>
            <TabsTab value="sent" short={Send}>
              보낸편지함
            </TabsTab>
          </TabsList>
        </div>
        <TabsPanel value="inbox">
          서연 님이 다음 주 디자인 리뷰 일정표를 보내왔습니다.
        </TabsPanel>
        <TabsPanel value="unread">
          민수 님이 새 아이콘 시안과 피드백 문서를 공유했습니다.
        </TabsPanel>
        <TabsPanel value="sent">
          재무팀에 지난달 출장 경비 정산 내역을 전달했습니다.
        </TabsPanel>
      </Tabs>
    </ResizableFrame>
  );
}`,shortening:`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { ResizableFrame } from "./ui/resizable-frame";
import { Tabs, TabsList, TabsTab } from "./ui/tabs";

function ShorteningTabs({
  shorten,
}: {
  readonly shorten: "never" | "auto" | "others" | "all";
}) {
  return (
    <Tabs defaultValue="digest" style={{ width: "100%" }}>
      <TabsList label="보기 전환" shorten={shorten} widths="own">
        <TabsTab value="list" short={ListChecks}>
          체크리스트
        </TabsTab>
        <TabsTab value="digest" short={FileText}>
          핵심 요약
        </TabsTab>
        <TabsTab value="talk" short={MessageSquareText}>
          대화 기록
        </TabsTab>
        <TabsTab value="memo" short={StickyNote}>
          메모
        </TabsTab>
      </TabsList>
    </Tabs>
  );
}

export function Shortening() {
  return (
    <ResizableFrame
      defaultSize={{ width: 300 }}
      minSize={{ width: 200 }}
      style={{ padding: "var(--space-10)" }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
        <ShorteningTabs shorten="never" />
        <ShorteningTabs shorten="auto" />
        <ShorteningTabs shorten="others" />
        <ShorteningTabs shorten="all" />
      </div>
    </ResizableFrame>
  );
}`,disabled:`import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function Disabled() {
  return (
    <Tabs defaultValue="list" style={{ width: 420 }}>
      <TabsList label="보기 전환" size="compact" widths="own">
        <TabsTab value="list">체크리스트</TabsTab>
        <TabsTab value="digest">핵심 요약</TabsTab>
        <TabsTab value="talk" disabled>
          대화 기록
        </TabsTab>
      </TabsList>
      <TabsPanel value="list">
        출시 전에 확정해야 할 항목이 세 가지 있습니다.
      </TabsPanel>
      <TabsPanel value="digest">
        핵심 요약은 회의가 끝난 뒤에 생성됩니다.
      </TabsPanel>
    </Tabs>
  );
}`,"side-panel":`import {
  FileText,
  ListChecks,
  MessageSquareText,
  StickyNote,
} from "lucide-react";
import { useState } from "react";
import { ResizableFrame } from "./ui/resizable-frame";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

export function SidePanel() {
  const [page, setPage] = useState("digest");
  return (
    <ResizableFrame
      defaultSize={{ width: 400 }}
      minSize={{ width: 240 }}
      style={{ height: 160, padding: "var(--space-8)" }}
    >
      <Tabs value={page} onValueChange={setPage}>
        <TabsList label="회의 상세 정보" fill widths="own" shorten="auto">
          <TabsTab value="list" short={ListChecks}>
            체크리스트
          </TabsTab>
          <TabsTab value="digest" short={FileText}>
            핵심 요약
          </TabsTab>
          <TabsTab value="talk" short={MessageSquareText}>
            대화 기록
          </TabsTab>
          <TabsTab value="memo" short={StickyNote}>
            메모
          </TabsTab>
        </TabsList>
        <TabsPanel value="list">
          출시 일정 확정, 파트별 담당자 지정, 기존 사내 도구와의 연동 범위까지
          세 가지를 확인해야 합니다.
        </TabsPanel>
        <TabsPanel value="digest">
          다음 달 출시에 앞서 두 가지 견적 안을 먼저 전달하기로 합의했습니다.
        </TabsPanel>
        <TabsPanel value="talk">
          “먼저 실제 사용자 의견부터 들어 보시죠.”라는 말로 회의를 시작했습니다.
        </TabsPanel>
        <TabsPanel value="memo">
          다음 정기 회의에는 개발팀도 함께 부르기로 함.
        </TabsPanel>
      </Tabs>
    </ResizableFrame>
  );
}`}};export{e as default};