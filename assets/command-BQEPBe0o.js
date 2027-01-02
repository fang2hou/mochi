var e={texts:{inline:`인라인`,dialog:`다이얼로그`,dialogNote:`hotkey="k"를 설정하면 Mac에서는 ⌘K, 다른 환경에서는 Ctrl+K로 열립니다.`,open:`명령 팔레트 열기`,pages:`중첩 페이지`,pagesNote:`page가 지정된 항목은 같은 이름의 CommandPage를 열며, 입력창이 비어 있을 때 Backspace나 Escape를 누르면 이전으로 돌아갑니다.`,recent:`최근 사용`,recentNote:`useRecentCommands는 최근에 선택한 항목을 브라우저의 지정된 키에 저장합니다.`,async:`서버 검색`,asyncNote:`shouldFilter={false}로 설정하면 서버에서 받은 결과를 그대로 보여 주며, loading을 전달하면 스켈레톤이 표시됩니다.`,keywords:`키워드 검색`,keywordsNote:`keywords도 함께 검색되며 대소문자, 악센트, 전각과 반각, 가나 종류를 구분하지 않고 입력 중인 한글 음절도 즉시 찾아냅니다.`,goTo:`이동`,calendar:`캘린더`,members:`구성원`,invoices:`청구서`,create:`만들기`,note:`새 노트`,event:`새 일정`,invite:`구성원 초대`,settings:`설정`,theme:`화면 모드 변경`,light:`라이트`,dark:`다크`,auto:`시스템 설정`,assign:`담당자 지정`,people:[`김서연`,`이도윤`,`박지훈`],recentGroup:`최근 사용`,all:`모든 명령`,searchCustomers:`고객사 검색`,customers:[`다온푸드`,`한빛프린팅`,`초록숲의원`,`하늘길투어`,`솔밭서가`,`기림기계`],cities:[`서울`,`부산`,`대구`,`대전`,`광주`,`수원`],chosen:`마지막 실행`,ran:`예제 명령을 실행했습니다`,customer:`선택한 고객사`,none:`아직 없음`,keywordsHint:`‘세금계산서’로 검색해 보세요`,keywordsOf:{members:[`팀원`,`직원`,`member`],invoices:[`결제`,`세금계산서`,`invoice`],theme:[`다크 모드`,`테마`,`theme`],calendar:[`일정`,`날짜`,`schedule`]}},code:{"in-dialog":`import {
  Calendar,
  CalendarPlus,
  FileText,
  NotebookPen,
  UserPlus,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command";
import { Shortcut } from "./ui/kbd";
import { ToastProvider, useToast } from "./ui/toast";

function Palette() {
  const toast = useToast();
  const [open, setOpen] = useState(false);
  const run = (title: string) =>
    toast.add({ title, description: "예제 명령을 실행했습니다" });
  return (
    <>
      <Button
        tone="secondary"
        trailing={<Shortcut keys={["mod", "K"]} />}
        onClick={() => setOpen(true)}
      >
        명령 팔레트 열기
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen} hotkey="k">
        <Command>
          <CommandInput />
          <CommandList>
            <CommandEmpty />
            <CommandGroup heading="이동">
              <CommandItem icon={Calendar} onSelect={() => run("캘린더")}>
                캘린더
              </CommandItem>
              <CommandItem icon={Users} onSelect={() => run("구성원")}>
                구성원
              </CommandItem>
              <CommandItem icon={FileText} onSelect={() => run("청구서")}>
                청구서
              </CommandItem>
            </CommandGroup>
            <CommandGroup heading="만들기">
              <CommandItem icon={NotebookPen} onSelect={() => run("새 노트")}>
                새 노트
              </CommandItem>
              <CommandItem icon={CalendarPlus} onSelect={() => run("새 일정")}>
                새 일정
              </CommandItem>
              <CommandItem icon={UserPlus} onSelect={() => run("구성원 초대")}>
                구성원 초대
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}

export function InDialog() {
  return (
    <ToastProvider>
      <Palette />
    </ToastProvider>
  );
}`,inline:`import {
  Calendar,
  CalendarPlus,
  FileText,
  NotebookPen,
  UserPlus,
  Users,
} from "lucide-react";
import { useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command";

export function Inline() {
  const [chosen, setChosen] = useState("아직 없음");
  return (
    <div style={{ width: 440 }}>
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty />
          <CommandGroup heading="이동">
            <CommandItem
              icon={Calendar}
              shortcut={["G", "C"]}
              onSelect={() => setChosen("캘린더")}
            >
              캘린더
            </CommandItem>
            <CommandItem
              icon={Users}
              shortcut={["G", "M"]}
              onSelect={() => setChosen("구성원")}
            >
              구성원
            </CommandItem>
            <CommandItem
              icon={FileText}
              shortcut={["G", "I"]}
              onSelect={() => setChosen("청구서")}
            >
              청구서
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading="만들기">
            <CommandItem
              icon={NotebookPen}
              shortcut={["mod", "J"]}
              onSelect={() => setChosen("새 노트")}
            >
              새 노트
            </CommandItem>
            <CommandItem
              icon={CalendarPlus}
              shortcut={["mod", "E"]}
              onSelect={() => setChosen("새 일정")}
            >
              새 일정
            </CommandItem>
            <CommandItem
              icon={UserPlus}
              onSelect={() => setChosen("구성원 초대")}
            >
              구성원 초대
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
      <p style={{ margin: "var(--space-6) 0 0", fontSize: "var(--text-note)" }}>
        마지막 실행: {chosen}
      </p>
    </div>
  );
}`,"nested-pages":`import {
  CalendarPlus,
  Contrast,
  Moon,
  NotebookPen,
  Sun,
  SunMoon,
  UserRound,
} from "lucide-react";
import { useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPage,
} from "./ui/command";

export function NestedPages() {
  const [chosen, setChosen] = useState("아직 없음");
  return (
    <div style={{ width: 440 }}>
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty />
          <CommandGroup heading="설정">
            <CommandItem icon={Contrast} page="theme">
              화면 모드 변경
            </CommandItem>
            <CommandItem icon={UserRound} page="assign">
              담당자 지정
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading="만들기">
            <CommandItem
              icon={NotebookPen}
              onSelect={() => setChosen("새 노트")}
            >
              새 노트
            </CommandItem>
            <CommandItem
              icon={CalendarPlus}
              onSelect={() => setChosen("새 일정")}
            >
              새 일정
            </CommandItem>
          </CommandGroup>
          <CommandPage name="theme">
            <CommandItem icon={Sun} onSelect={() => setChosen("라이트")}>
              라이트
            </CommandItem>
            <CommandItem icon={Moon} onSelect={() => setChosen("다크")}>
              다크
            </CommandItem>
            <CommandItem
              icon={SunMoon}
              onSelect={() => setChosen("시스템 설정")}
            >
              시스템 설정
            </CommandItem>
          </CommandPage>
          <CommandPage name="assign">
            {["김서연", "이도윤", "박지훈"].map((person) => (
              <CommandItem
                key={person}
                icon={UserRound}
                onSelect={() => setChosen(person)}
              >
                {person}
              </CommandItem>
            ))}
          </CommandPage>
        </CommandList>
      </Command>
      <p style={{ margin: "var(--space-6) 0 0", fontSize: "var(--text-note)" }}>
        마지막 실행: {chosen}
      </p>
    </div>
  );
}`,"recently-used":`import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  useRecentCommands,
} from "./ui/command";

export function RecentlyUsed() {
  const [recent, addRecent] = useRecentCommands("recent-commands");
  const all = [
    "캘린더",
    "구성원",
    "청구서",
    "새 노트",
    "새 일정",
    "구성원 초대",
  ];
  return (
    <Command style={{ width: 440 }}>
      <CommandInput />
      <CommandList>
        <CommandEmpty />
        <CommandGroup heading="최근 사용" hideOnSearch>
          {recent.map((name) => (
            <CommandItem key={name} onSelect={() => addRecent(name)}>
              {name}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="모든 명령">
          {all.map((name) => (
            <CommandItem key={name} onSelect={() => addRecent(name)}>
              {name}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  );
}`,"server-results":`import { useEffect, useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command";

export function ServerResults() {
  const [chosen, setChosen] = useState("아직 없음");
  const [query, setQuery] = useState("");
  const [answered, setAnswered] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => setAnswered(query), 600);
    return () => clearTimeout(timer);
  }, [query]);
  return (
    <div style={{ width: 440 }}>
      <Command value={query} onValueChange={setQuery} shouldFilter={false}>
        <CommandInput placeholder="고객사 검색" />
        <CommandList loading={query !== answered}>
          <CommandEmpty />
          {[
            "다온푸드",
            "한빛프린팅",
            "초록숲의원",
            "하늘길투어",
            "솔밭서가",
            "기림기계",
          ].map(
            (customer, index) =>
              customer.toLowerCase().includes(answered.toLowerCase()) && (
                <CommandItem
                  key={customer}
                  description={
                    ["서울", "부산", "대구", "대전", "광주", "수원"][index]
                  }
                  onSelect={() => setChosen(customer)}
                >
                  {customer}
                </CommandItem>
              ),
          )}
        </CommandList>
      </Command>
      <p style={{ margin: "var(--space-6) 0 0", fontSize: "var(--text-note)" }}>
        선택한 고객사: {chosen}
      </p>
    </div>
  );
}`,"other-words":`import { Calendar, Contrast, FileText, Users } from "lucide-react";
import { useState } from "react";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "./ui/command";

export function OtherWords() {
  const [chosen, setChosen] = useState("아직 없음");
  return (
    <div style={{ width: 440 }}>
      <Command>
        <CommandInput placeholder="‘세금계산서’로 검색해 보세요" />
        <CommandList>
          <CommandEmpty />
          <CommandItem
            icon={Calendar}
            keywords={["일정", "날짜", "schedule"]}
            onSelect={() => setChosen("캘린더")}
          >
            캘린더
          </CommandItem>
          <CommandItem
            icon={Users}
            keywords={["팀원", "직원", "member"]}
            onSelect={() => setChosen("구성원")}
          >
            구성원
          </CommandItem>
          <CommandItem
            icon={FileText}
            keywords={["결제", "세금계산서", "invoice"]}
            onSelect={() => setChosen("청구서")}
          >
            청구서
          </CommandItem>
          <CommandItem
            icon={Contrast}
            keywords={["다크 모드", "테마", "theme"]}
            onSelect={() => setChosen("화면 모드 변경")}
          >
            화면 모드 변경
          </CommandItem>
        </CommandList>
      </Command>
      <p style={{ margin: "var(--space-6) 0 0", fontSize: "var(--text-note)" }}>
        마지막 실행: {chosen}
      </p>
    </div>
  );
}`}};export{e as default};