var e={texts:{basic:`기본`,basicNote:`하나의 패널이 가리킨 항목으로 이동하며, columns로 지정한 열 수에 맞춰 내용 크기로 조절됩니다.`,current:`현재 페이지`,currentNote:`active는 현재 머무는 페이지를 표시하며 스크린 리더에도 전달됩니다.`,narrow:`좁은 영역`,narrowNote:`항목이 한 줄에 들어가지 않으면 같은 메뉴가 자동으로 드로어 안에 정리됩니다.`,brand:`온터`,product:`제품`,calendar:`캘린더`,calendarText:`빈 시간을 확인하고 회의실을 예약`,documents:`문서`,documentsText:`변경 이력을 남기며 함께 작성`,chat:`채팅`,chatText:`짧은 질문과 빠른 답변`,invoices:`청구서`,invoicesText:`청구서를 보내고 입금 내역을 확인`,resources:`리소스`,guides:`가이드`,courses:`강좌`,news:`새 소식`,help:`고객센터`,prices:`요금`,overview:`개요`,signIn:`로그인`},code:{"site-head":`import {
  BookOpen,
  CalendarDays,
  FileText,
  GraduationCap,
  LifeBuoy,
  MessagesSquare,
  Newspaper,
  ReceiptText,
} from "lucide-react";
import { Button } from "./ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";

export function SiteHead() {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <strong style={{ fontSize: "var(--text-heading)" }}>온터</strong>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>제품</NavigationMenuTrigger>
            <NavigationMenuContent columns={2}>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={CalendarDays}
                description="빈 시간을 확인하고 회의실을 예약"
              >
                캘린더
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={FileText}
                description="변경 이력을 남기며 함께 작성"
              >
                문서
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={MessagesSquare}
                description="짧은 질문과 빠른 답변"
              >
                채팅
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={ReceiptText}
                description="청구서를 보내고 입금 내역을 확인"
              >
                청구서
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>리소스</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={BookOpen}
              >
                가이드
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={GraduationCap}
              >
                강좌
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={Newspaper}
              >
                새 소식
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/site-head"
                icon={LifeBuoy}
              >
                고객센터
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#/navigation-menu/site-head">
              요금
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <Button tone="ghost">로그인</Button>
    </header>
  );
}`,"current-page":`import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "./ui/navigation-menu";

export function CurrentPage() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="#/navigation-menu/current-page">
            개요
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#/navigation-menu/current-page" active>
            요금
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#/navigation-menu/current-page">
            고객센터
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}`,"narrow-place":`import { BookOpen, CalendarDays, FileText, Newspaper } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";

export function NarrowPlace() {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: 200,
      }}
    >
      <strong style={{ fontSize: "var(--text-heading)" }}>온터</strong>
      <NavigationMenu style={{ display: "grid", justifyItems: "end" }}>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>제품</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink
                href="#/navigation-menu/narrow-place"
                icon={CalendarDays}
                description="빈 시간을 확인하고 회의실을 예약"
              >
                캘린더
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/narrow-place"
                icon={FileText}
                description="변경 이력을 남기며 함께 작성"
              >
                문서
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>리소스</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink
                href="#/navigation-menu/narrow-place"
                icon={BookOpen}
              >
                가이드
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#/navigation-menu/narrow-place"
                icon={Newspaper}
              >
                새 소식
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#/navigation-menu/narrow-place">
              요금
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </header>
  );
}`}};export{e as default};