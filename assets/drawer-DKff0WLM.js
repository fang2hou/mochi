var e={texts:{basic:`기본`,filtering:`필터 패널`,sharing:`하단 드로어`,sides:`방향`,sidesNote:`열린 방향의 화면 끝으로 드래그해서 닫을 수도 있습니다.`,right:`오른쪽`,left:`왼쪽`,bottom:`아래`,top:`위`,sizes:`너비`,sizesNote:`편집 폼이나 테이블이 들어가는 상세 화면에는 large 너비를 쓰세요.`,regular:`기본`,large:`넓게`,notices:`알림`,noNotices:`새 소식이 없습니다. 알림이 도착하면 여기에 표시됩니다.`,close:`닫기`,openSettings:`설정 열기`,scene:`폼 입력과 빠른 작업`,sceneNote:`입력 항목이 많은 폼에는 측면 드로어를, 간단한 공유나 확인에는 하단 드로어를 씁니다.`,filter:`필터`,filterText:`기간과 참석자로 회의를 걸러 봅니다.`,period:`기간`,week:`최근 1주일`,month:`최근 1개월`,all:`전체 기간`,guests:`참석자`,sato:`서연`,suzuki:`지훈`,takahashi:`수빈`,tanaka:`우진`,reset:`초기화`,apply:`적용`,share:`공유`,shareMinutes:`회의록 공유`,shareText:`링크가 있는 참석자만 이 회의록을 볼 수 있습니다.`,cancel:`취소`,copyLink:`링크 복사`},code:{basic:`import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

export function Basic() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button tone="secondary" />}>알림</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>알림</DrawerTitle>
          <DrawerDescription>
            새 소식이 없습니다. 알림이 도착하면 여기에 표시됩니다.
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>닫기</DrawerClose>
          <Button tone="primary">설정 열기</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`,sides:`import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  type DrawerSide,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

function Notices({
  side,
  label,
}: {
  readonly side: DrawerSide;
  readonly label: string;
}) {
  return (
    <Drawer side={side}>
      <DrawerTrigger render={<Button tone="secondary" />}>
        {label}
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>알림</DrawerTitle>
          <DrawerDescription>
            새 소식이 없습니다. 알림이 도착하면 여기에 표시됩니다.
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>닫기</DrawerClose>
          <Button tone="primary">설정 열기</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export function Sides() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notices side="right" label="오른쪽" />
      <Notices side="left" label="왼쪽" />
      <Notices side="bottom" label="아래" />
      <Notices side="top" label="위" />
    </div>
  );
}`,sizes:`import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  type DrawerSize,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

function Sized({
  size,
  label,
}: {
  readonly size: DrawerSize;
  readonly label: string;
}) {
  return (
    <Drawer>
      <DrawerTrigger render={<Button tone="secondary" />}>
        {label}
      </DrawerTrigger>
      <DrawerContent size={size}>
        <DrawerHeader>
          <DrawerTitle>알림</DrawerTitle>
          <DrawerDescription>
            새 소식이 없습니다. 알림이 도착하면 여기에 표시됩니다.
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>닫기</DrawerClose>
          <Button tone="primary">설정 열기</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Sized size="regular" label="기본" />
      <Sized size="large" label="넓게" />
    </div>
  );
}`,filtering:`import { ListFilter } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";
import { Icon } from "./ui/icon";
import { Menu, MenuRadioOptions, MenuContent, MenuTrigger } from "./ui/menu";

function Guest({
  name,
  chosen,
  onChange,
}: {
  readonly name: string;
  readonly chosen: readonly string[];
  readonly onChange: (chosen: readonly string[]) => void;
}) {
  const pressed = chosen.includes(name);
  return (
    <Button
      tone={pressed ? "primary" : "secondary"}
      size="small"
      aria-pressed={pressed}
      onClick={() =>
        onChange(
          pressed ? chosen.filter((each) => each !== name) : [...chosen, name],
        )
      }
    >
      {name}
    </Button>
  );
}

export function Filtering() {
  const periods = [
    { value: "week", label: "최근 1주일" },
    { value: "month", label: "최근 1개월" },
    { value: "all", label: "전체 기간" },
  ];
  const [open, setOpen] = useState(false);
  const [period, setPeriod] = useState("month");
  const [chosen, setChosen] = useState<readonly string[]>(["서연"]);
  const field = {
    display: "grid",
    justifyItems: "start",
    gap: "var(--space-4)",
  } as const;
  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={ListFilter} />} />
        }
      >
        필터
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>필터</DrawerTitle>
          <DrawerDescription>
            기간과 참석자로 회의를 걸러 봅니다.
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody style={{ display: "grid", gap: "var(--space-10)" }}>
          <div style={field}>
            <span className="ui-label">기간</span>
            <Menu>
              <MenuTrigger render={<Button tone="secondary" />}>
                {periods.find((each) => each.value === period)?.label}
              </MenuTrigger>
              <MenuContent align="start">
                <MenuRadioOptions
                  label="기간"
                  value={period}
                  options={periods}
                  onValueChange={setPeriod}
                />
              </MenuContent>
            </Menu>
          </div>
          <div style={field}>
            <span className="ui-label">참석자</span>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "var(--space-4)",
              }}
            >
              <Guest name="서연" chosen={chosen} onChange={setChosen} />
              <Guest name="지훈" chosen={chosen} onChange={setChosen} />
              <Guest name="수빈" chosen={chosen} onChange={setChosen} />
              <Guest name="우진" chosen={chosen} onChange={setChosen} />
            </div>
          </div>
        </DrawerBody>
        <DrawerFooter>
          <Button tone="ghost" onClick={() => setChosen([])}>
            초기화
          </Button>
          <Button tone="primary" onClick={() => setOpen(false)}>
            적용
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`,sharing:`import { Link, Share2 } from "lucide-react";
import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";
import { Icon } from "./ui/icon";

export function Sharing() {
  return (
    <Drawer side="bottom">
      <DrawerTrigger
        render={<Button tone="ghost" leading={<Icon icon={Share2} />} />}
      >
        공유
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>회의록 공유</DrawerTitle>
          <DrawerDescription>
            링크가 있는 참석자만 이 회의록을 볼 수 있습니다.
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>취소</DrawerClose>
          <Button tone="primary" leading={<Icon icon={Link} />}>
            링크 복사
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`}};export{e as default};