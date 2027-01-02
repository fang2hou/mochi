var e={texts:{basic:`기본`,side:`방향`,align:`정렬`,emptyText:`빈 상태`,sidesNote:``,top:`위`,bottom:`아래`,left:`왼쪽`,right:`오른쪽`,start:`시작`,center:`가운데`,end:`끝`,notices:`알림`,two:`새 회의록 2건이 정리되었습니다.`,padded:`내부 여백`,paddedNote:`텍스트나 폼 컨트롤을 넣을 때는 padded를 지정하세요. 기본 여백은 메뉴형 목록에 맞춘 4px입니다.`,view:`표시 설정`,viewText:`최근 며칠 동안의 활동을 표시할지 정합니다.`,days:`표시 기간(일)`,apply:`적용`,none:`새 알림 없음`,noneText:`통화가 끝나면 여기에 회의록이 올라옵니다.`,grows:`방향 고정`,growsNote:`내용이 늘어나도 팝오버 방향이 반대쪽으로 뒤집히지 않도록 lockSide를 설정합니다.`,addGuests:`참석자 추가`,guests:`참석자`,oneMore:`한 명 더 추가`,sato:`김서연`,tanaka:`박지훈`,suzuki:`이수빈`,takahashi:`정우진`,ito:`최유진`,app:`원하는 요소에 연결`,appNote:`코드에서 원하는 요소를 기준으로 직접 열 수 있으며, Esc를 누르면 닫히고 원래 자리로 포커스가 돌아갑니다.`,draft:`폼 입력`,draftNote:`바깥을 클릭해도 닫히지 않아 작성 중이던 내용이 사라지지 않습니다.`,menu:`메뉴에서 열기`,text:`텍스트 선택`,textNote:`텍스트를 드래그하면 선택 영역 바로 위에 팝오버가 자리 잡습니다.`,remove:`회의 삭제`,removeTitle:`이 회의를 삭제할까요?`,which:`3월 정기 회의`,cancel:`취소`,removeIt:`삭제`,saveTemplate:`템플릿으로 저장`,templateName:`템플릿 이름`,weekly:`주간 정기 회의`,giveUp:`취소`,save:`저장`,actions:`작업`,addComment:`댓글 달기`,comment:`댓글`,commentText:`메뉴가 닫히면 포커스가 바로 이곳으로 옵니다.`,passage:`40명 규모 1년 계약 기준으로 견적서를 다시 작성할 예정입니다. 도입은 4월 둘째 주에 시작하며 첫 2주는 영업팀부터 먼저 전환합니다. 여기에서 아무 문구나 드래그해 서식 도구 모음을 사용해 보세요.`,chosen:`선택한 텍스트`,bold:`굵게`,marker:`형광펜`,menuNote:`메뉴에서 댓글창을 열며 initialFocus로 버튼 대신 입력창에 포커스를 둡니다.`},code:{basic:`import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Basic() {
  return (
    <Popover>
      <PopoverTrigger render={<Button tone="secondary" />}>알림</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>알림</PopoverTitle>
        <PopoverDescription>새 회의록 2건이 정리되었습니다.</PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}`,sides:`import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Sides() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>위</PopoverTrigger>
        <PopoverContent side="top">
          <PopoverTitle>알림</PopoverTitle>
          <PopoverDescription>
            새 회의록 2건이 정리되었습니다.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          아래
        </PopoverTrigger>
        <PopoverContent side="bottom">
          <PopoverTitle>알림</PopoverTitle>
          <PopoverDescription>
            새 회의록 2건이 정리되었습니다.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          왼쪽
        </PopoverTrigger>
        <PopoverContent side="left">
          <PopoverTitle>알림</PopoverTitle>
          <PopoverDescription>
            새 회의록 2건이 정리되었습니다.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          오른쪽
        </PopoverTrigger>
        <PopoverContent side="right">
          <PopoverTitle>알림</PopoverTitle>
          <PopoverDescription>
            새 회의록 2건이 정리되었습니다.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>
  );
}`,alignment:`import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Alignment() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          시작
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>알림</PopoverTitle>
          <PopoverDescription>
            새 회의록 2건이 정리되었습니다.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          가운데
        </PopoverTrigger>
        <PopoverContent align="center">
          <PopoverTitle>알림</PopoverTitle>
          <PopoverDescription>
            새 회의록 2건이 정리되었습니다.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>끝</PopoverTrigger>
        <PopoverContent align="end">
          <PopoverTitle>알림</PopoverTitle>
          <PopoverDescription>
            새 회의록 2건이 정리되었습니다.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>
  );
}`,"view-settings":`import { SlidersHorizontal } from "lucide-react";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function ViewSettings() {
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            tone="secondary"
            leading={<Icon icon={SlidersHorizontal} />}
          />
        }
      >
        표시 설정
      </PopoverTrigger>
      <PopoverContent padded align="start">
        <PopoverTitle>표시 설정</PopoverTitle>
        <PopoverDescription>
          최근 며칠 동안의 활동을 표시할지 정합니다.
        </PopoverDescription>
        <Field>
          <FieldLabel>표시 기간(일)</FieldLabel>
          <Input inputMode="numeric" defaultValue="30" />
        </Field>
        <PopoverClose render={<Button tone="primary" size="small" />}>
          적용
        </PopoverClose>
      </PopoverContent>
    </Popover>
  );
}`,empty:`import { Bell } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Empty() {
  return (
    <Popover>
      <PopoverTrigger
        render={<Button tone="ghost" leading={<Icon icon={Bell} />} />}
      >
        알림
      </PopoverTrigger>
      <PopoverContent padded>
        <PopoverTitle>새 알림 없음</PopoverTitle>
        <PopoverDescription>
          통화가 끝나면 여기에 회의록이 올라옵니다.
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}`,growing:`import { Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Growing() {
  const people = ["김서연", "박지훈", "이수빈", "정우진", "최유진"];
  const [shown, setShown] = useState(1);
  return (
    <Popover onOpenChange={(open) => open && setShown(1)}>
      <PopoverTrigger
        render={<Button tone="secondary" leading={<Icon icon={Plus} />} />}
      >
        참석자 추가
      </PopoverTrigger>
      <PopoverContent padded lockSide align="start">
        <PopoverTitle>참석자</PopoverTitle>
        <ul
          style={{
            display: "grid",
            gap: "var(--space-4)",
            margin: 0,
            padding: 0,
            listStyle: "none",
          }}
        >
          {people.slice(0, shown).map((name) => (
            <li
              key={name}
              style={{
                padding: "var(--space-4) var(--space-6)",
                borderRadius: "var(--radius-button)",
                cornerShape: "squircle",
                background: "var(--color-subtle)",
              }}
            >
              {name}
            </li>
          ))}
        </ul>
        <Button
          tone="ghost"
          size="small"
          disabled={shown === people.length}
          onClick={() => setShown(shown + 1)}
        >
          한 명 더 추가
        </Button>
      </PopoverContent>
    </Popover>
  );
}`,confirm:`import { Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Popover, PopoverContent } from "./ui/popover";

export function Confirm() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={trigger}
        tone="danger-soft"
        leading={<Icon icon={Trash2} />}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        회의 삭제
      </Button>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={trigger}
          aria-label="이 회의를 삭제할까요?"
          align="start"
        >
          <div
            style={{
              display: "grid",
              gap: "var(--space-4)",
              width: 280,
              padding: "var(--space-6)",
            }}
          >
            <strong>이 회의를 삭제할까요?</strong>
            <span
              style={{
                color: "var(--color-text-3)",
                fontSize: "var(--text-note)",
              }}
            >
              3월 정기 회의
            </span>
            <div
              style={{
                display: "grid",
                gridAutoFlow: "column",
                gridAutoColumns: "minmax(0, 1fr)",
                gap: "var(--space-4)",
              }}
            >
              <Button
                tone="ghost"
                size="small"
                autoFocus
                onClick={() => setOpen(false)}
              >
                취소
              </Button>
              <Button tone="danger" size="small" onClick={() => setOpen(false)}>
                삭제
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}`,draft:`import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";
import { Popover, PopoverContent } from "./ui/popover";

export function Draft() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={trigger}
        tone="secondary"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        템플릿으로 저장
      </Button>
      <Popover open={open} onOpenChange={setOpen} disablePointerDismissal>
        <PopoverContent
          anchor={trigger}
          aria-label="템플릿으로 저장"
          side="top"
          align="start"
        >
          <div
            style={{
              display: "grid",
              gap: "var(--space-4)",
              width: 280,
              padding: "var(--space-6)",
            }}
          >
            <Field>
              <FieldLabel>템플릿 이름</FieldLabel>
              <Input
                value={name}
                placeholder="주간 정기 회의"
                autoFocus
                onValueChange={setName}
              />
            </Field>
            <div
              style={{
                display: "grid",
                gridAutoFlow: "column",
                gridAutoColumns: "minmax(0, 1fr)",
                gap: "var(--space-4)",
              }}
            >
              <Button tone="ghost" size="small" onClick={() => setOpen(false)}>
                취소
              </Button>
              <Button
                tone="primary"
                size="small"
                disabled={name.trim() === ""}
                onClick={() => setOpen(false)}
              >
                저장
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}`,"from-menu":`import { MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import { Popover, PopoverContent } from "./ui/popover";

export function FromMenu() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Menu>
        <MenuTrigger ref={trigger} render={<Button tone="secondary" />}>
          작업
        </MenuTrigger>
        <MenuContent align="start">
          <MenuItem onClick={() => setOpen(true)}>
            <Icon icon={MessageSquare} />
            댓글 달기
          </MenuItem>
        </MenuContent>
      </Menu>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={trigger}
          aria-label="댓글"
          align="start"
          initialFocus
        >
          <div
            style={{
              display: "grid",
              gap: "var(--space-4)",
              width: 280,
              padding: "var(--space-6)",
            }}
          >
            <strong>댓글</strong>
            <span
              style={{
                color: "var(--color-text-3)",
                fontSize: "var(--text-note)",
              }}
            >
              메뉴가 닫히면 포커스가 바로 이곳으로 옵니다.
            </span>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}`,"at-text":`import { type VirtualElement } from "@floating-ui/dom";
import { Bold, Highlighter, MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Popover, PopoverContent } from "./ui/popover";
import { useRoundSelection } from "./ui/round-selection";

export function AtText() {
  const [open, setOpen] = useState(false);
  const anchor = useRef<VirtualElement | null>(null);
  const text = useRef<HTMLParagraphElement>(null);
  useRoundSelection(text, { held: open });
  const place = () => {
    const selection = document.getSelection();
    if (
      selection === null ||
      selection.isCollapsed ||
      !text.current?.contains(selection.anchorNode)
    ) {
      setOpen(false);
      return;
    }
    const range = selection.getRangeAt(0).cloneRange();
    anchor.current = {
      getBoundingClientRect: () => range.getBoundingClientRect(),
      getClientRects: () => range.getClientRects(),
      contextElement: text.current,
    };
    setOpen(true);
  };
  return (
    <>
      <p
        ref={text}
        onPointerUp={place}
        onKeyUp={(event) => event.key.startsWith("Arrow") && place()}
        style={{
          maxWidth: 560,
          margin: 0,
          lineHeight: "var(--leading-subtitle)",
        }}
      >
        40명 규모 1년 계약 기준으로 견적서를 다시 작성할 예정입니다. 도입은 4월
        둘째 주에 시작하며 첫 2주는 영업팀부터 먼저 전환합니다. 여기에서 아무
        문구나 드래그해 서식 도구 모음을 사용해 보세요.
      </p>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={() => anchor.current}
          aria-label="선택한 텍스트"
          side="top"
          sideOffset={8}
        >
          <div style={{ display: "flex", gap: "var(--control-gap)" }}>
            <IconButton
              label="굵게"
              size="small"
              onClick={() => setOpen(false)}
            >
              <Icon icon={Bold} />
            </IconButton>
            <IconButton
              label="형광펜"
              size="small"
              onClick={() => setOpen(false)}
            >
              <Icon icon={Highlighter} />
            </IconButton>
            <IconButton
              label="댓글"
              size="small"
              onClick={() => setOpen(false)}
            >
              <Icon icon={MessageSquare} />
            </IconButton>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}`}};export{e as default};