var e={texts:{described:`설명이 딸린 두 줄 항목`,wrapped:`긴 이름과 줄바꿈되는 끝 요소`,wrappedNote:`trailingWraps prop을 켜면 옆에 자리가 없을 때 끝 요소가 잘리지 않고 이름 아래로 내려갑니다.`,membersFor:`팀원을 초대하고 역할을 지정합니다`,archiveFor:`1년 넘게 열지 않은 보관 노트`,settingsFor:`이름, 언어 및 알림 환경설정`,basic:`기본`,basicNote:`현재 보고 있는 항목에는 current를 전달합니다.`,grouped:`그룹 구분`,counted:`개수 표시`,framed:`헤더와 푸터`,searched:`검색 포함`,narrowNote:`화면이 breakpoint보다 좁아지면 드로어로 전환되고, 페이지를 고르면 자동으로 닫힙니다.`,hiding:`접기와 너비 조절`,hidingNote:`collapsible을 전달하면 트리거나 Cmd+B로 접고 펼칠 수 있고, resizable을 더하면 가장자리를 끌어 너비를 조절합니다.`,whole:`앱 전체 레이아웃`,wholeNote:`storageKey를 지정하면 다시 방문했을 때도 사이드바 너비와 접힘 상태가 유지됩니다.`,narrow:`좁은 화면`,navigation:`노트`,notes:`노트`,search:`페이지 검색`,none:`검색 결과 없음`,person:`김서연`,page:`선택한 페이지가 여기에 표시됩니다.`,mine:`내 문서`,team:`팀`,more:`더 보기`,inbox:`수신함`,today:`오늘`,drafts:`임시 보관`,starred:`중요`,minutes:`회의록`,members:`멤버`,archive:`보관함`,settings:`설정`,nested:`중첩된 페이지`,nestedNote:`현재 페이지가 속한 항목은 펼쳐진 상태로 시작하며, 행 자체가 페이지라면 href를 전달합니다.`,docs:`문서`,start:`시작하기`,install:`설치`,theming:`테마 설정`,colors:`색상`,light:`라이트 모드`,dark:`다크 모드`,fonts:`글꼴`,changelog:`변경 내역`},code:{basic:`import { Calendar, Inbox, NotebookPen } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function Basic() {
  const [place, setPlace] = useState("today");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="노트">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem
              icon={Inbox}
              current={place === "inbox"}
              onClick={() => setPlace("inbox")}
            >
              수신함
            </SidebarItem>
            <SidebarItem
              icon={Calendar}
              current={place === "today"}
              onClick={() => setPlace("today")}
            >
              오늘
            </SidebarItem>
            <SidebarItem
              icon={NotebookPen}
              current={place === "drafts"}
              onClick={() => setPlace("drafts")}
            >
              임시 보관
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,groups:`import { FileText, Inbox, Star, UsersRound } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function Groups() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="노트">
        <SidebarContent>
          <SidebarGroup heading="내 문서">
            <SidebarItem icon={Inbox} current>
              수신함
            </SidebarItem>
            <SidebarItem icon={Star}>중요</SidebarItem>
          </SidebarGroup>
          <SidebarGroup heading="팀">
            <SidebarItem icon={FileText}>회의록</SidebarItem>
            <SidebarItem icon={UsersRound}>멤버</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"with-counts":`import { Calendar, Inbox, Star } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function WithCounts() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="노트">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} trailing={12} current>
              수신함
            </SidebarItem>
            <SidebarItem icon={Calendar} trailing={3}>
              오늘
            </SidebarItem>
            <SidebarItem icon={Star} trailing={128}>
              중요
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"with-descriptions":`import { Archive, Settings, UsersRound } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function WithDescriptions() {
  const [place, setPlace] = useState("members");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="노트">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem
              icon={UsersRound}
              description="팀원을 초대하고 역할을 지정합니다"
              current={place === "members"}
              onClick={() => setPlace("members")}
            >
              멤버
            </SidebarItem>
            <SidebarItem
              icon={Archive}
              description="1년 넘게 열지 않은 보관 노트"
              current={place === "archive"}
              onClick={() => setPlace("archive")}
            >
              보관함
            </SidebarItem>
            <SidebarItem
              icon={Settings}
              description="이름, 언어 및 알림 환경설정"
              current={place === "settings"}
              onClick={() => setPlace("settings")}
            >
              설정
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"long-names":`import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function LongNames() {
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="노트" style={{ width: 208 }}>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem trailing={<code>minutes</code>} trailingWraps current>
              회의록
            </SidebarItem>
            <SidebarItem
              trailing={<code>release-changelog</code>}
              trailingWraps
            >
              변경 내역
            </SidebarItem>
            <SidebarItem trailing={<code>fonts</code>} trailingWraps>
              글꼴
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"nested-pages":`import { useState } from "react";
import {
  Sidebar,
  SidebarBranch,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function NestedPages() {
  const [page, setPage] = useState("light");
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="문서">
        <SidebarContent>
          <SidebarGroup>
            <SidebarBranch label="시작하기">
              <SidebarItem
                current={page === "install"}
                onClick={() => setPage("install")}
              >
                설치
              </SidebarItem>
            </SidebarBranch>
            <SidebarBranch
              label="테마 설정"
              render={<button type="button" />}
              current={page === "theming"}
              onClick={() => setPage("theming")}
            >
              <SidebarBranch label="색상">
                <SidebarItem
                  current={page === "light"}
                  onClick={() => setPage("light")}
                >
                  라이트 모드
                </SidebarItem>
                <SidebarItem
                  current={page === "dark"}
                  onClick={() => setPage("dark")}
                >
                  다크 모드
                </SidebarItem>
              </SidebarBranch>
              <SidebarItem
                current={page === "fonts"}
                onClick={() => setPage("fonts")}
              >
                글꼴
              </SidebarItem>
            </SidebarBranch>
            <SidebarItem
              current={page === "changelog"}
              onClick={() => setPage("changelog")}
            >
              변경 내역
            </SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"header-and-footer":`import { CircleUserRound, Inbox, NotebookPen, Star } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
} from "./ui/sidebar";

export function HeaderAndFooter() {
  const line = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-4)",
    padding: "var(--space-2) var(--space-5)",
  };
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="노트">
        <SidebarHeader>
          <strong style={line}>
            <Icon icon={NotebookPen} size={20} />
            노트
          </strong>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              수신함
            </SidebarItem>
            <SidebarItem icon={Star}>중요</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <div style={line}>
            <Icon icon={CircleUserRound} size={20} />
            김서연
          </div>
        </SidebarFooter>
      </Sidebar>
    </SidebarProvider>
  );
}`,"with-search":`import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarEmpty,
  SidebarProvider,
  SidebarSearch,
} from "./ui/sidebar";

export function WithSearch() {
  const [word, setWord] = useState("");
  const places = ["수신함", "오늘", "임시 보관", "중요", "회의록"];
  const found = places.filter((place) =>
    place.toLowerCase().includes(word.trim().toLowerCase()),
  );
  return (
    <SidebarProvider breakpoint={0}>
      <Sidebar label="노트" style={{ height: 260 }}>
        <SidebarSearch
          label="페이지 검색"
          value={word}
          onValueChange={setWord}
        />
        <SidebarContent>
          <SidebarGroup>
            {found.map((place) => (
              <SidebarItem key={place}>{place}</SidebarItem>
            ))}
            {found.length === 0 && <SidebarEmpty>검색 결과 없음</SidebarEmpty>}
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"hide-and-widen":`import { Calendar, Inbox, Star } from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function HideAndWiden() {
  const [place, setPlace] = useState("today");
  return (
    <SidebarProvider
      collapsible
      resizable
      breakpoint={0}
      defaultWidth={220}
      minWidth={184}
      maxWidth={320}
    >
      <div style={{ background: "var(--color-desk)" }}>
        <header style={{ padding: "var(--space-5) var(--space-6)" }}>
          <SidebarTrigger />
        </header>
        <div style={{ display: "flex", height: 280 }}>
          <Sidebar label="노트">
            <SidebarContent>
              <SidebarGroup>
                <SidebarItem
                  icon={Inbox}
                  trailing={12}
                  current={place === "inbox"}
                  onClick={() => setPlace("inbox")}
                >
                  수신함
                </SidebarItem>
                <SidebarItem
                  icon={Calendar}
                  trailing={3}
                  current={place === "today"}
                  onClick={() => setPlace("today")}
                >
                  오늘
                </SidebarItem>
                <SidebarItem
                  icon={Star}
                  current={place === "starred"}
                  onClick={() => setPlace("starred")}
                >
                  중요
                </SidebarItem>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <main style={{ flex: 1, padding: "0 var(--space-10)" }}>
            선택한 페이지가 여기에 표시됩니다.
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}`,narrow:`import { Inbox, Star, UsersRound } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function Narrow() {
  return (
    <SidebarProvider breakpoint={100_000}>
      <header
        style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}
      >
        <SidebarTrigger />
        <strong>노트</strong>
      </header>
      <Sidebar label="노트">
        <SidebarContent>
          <SidebarGroup>
            <SidebarItem icon={Inbox} current>
              수신함
            </SidebarItem>
            <SidebarItem icon={Star}>중요</SidebarItem>
            <SidebarItem icon={UsersRound}>멤버</SidebarItem>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}`,"app-window":`import {
  Archive,
  Calendar,
  FileText,
  Inbox,
  NotebookPen,
  Settings,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "./ui/sidebar";

export function AppWindow() {
  const [place, setPlace] = useState("오늘");
  const item = (name: string) => ({
    current: name === place,
    onClick: () => setPlace(name),
    children: name,
  });
  return (
    <SidebarProvider collapsible resizable>
      <div style={{ background: "var(--color-desk)" }}>
        <header
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-3)",
            padding: "var(--space-5) var(--space-6)",
          }}
        >
          <SidebarTrigger />
          <strong>{place}</strong>
        </header>
        <div style={{ display: "flex", height: 400 }}>
          <Sidebar label="노트">
            <SidebarContent>
              <SidebarGroup heading="내 문서">
                <SidebarItem icon={Inbox} trailing={12} {...item("수신함")} />
                <SidebarItem icon={Calendar} trailing={3} {...item("오늘")} />
                <SidebarItem icon={NotebookPen} {...item("임시 보관")} />
              </SidebarGroup>
              <SidebarGroup heading="팀">
                <SidebarItem
                  icon={FileText}
                  trailing={46}
                  {...item("회의록")}
                />
                <SidebarItem icon={UsersRound} trailing={9} {...item("멤버")} />
              </SidebarGroup>
              <SidebarGroup heading="더 보기">
                <SidebarItem icon={Archive} {...item("보관함")} />
                <SidebarItem icon={Settings} {...item("설정")} />
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>
          <SidebarInset style={{ padding: "0 var(--space-10)" }}>
            선택한 페이지가 여기에 표시됩니다.
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}`}};export{e as default};