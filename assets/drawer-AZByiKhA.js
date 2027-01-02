var e={texts:{basic:`基本用法`,filtering:`篩選條件`,sharing:`底部抽屜`,sides:`滑出方向`,sidesNote:`使用者也可以將面板往邊緣拖曳關閉。`,right:`右側`,left:`左側`,bottom:`底部`,top:`頂部`,sizes:`面板寬度`,sizesNote:`內容包含編輯表單或表格時，可改用 large 寬度。`,regular:`標準`,large:`加寬`,notices:`通知`,noNotices:`目前沒有新消息，收到通知時會顯示在這裡。`,close:`關閉`,openSettings:`開啟設定`,scene:`表單與快速操作`,sceneNote:`欄位較多的表單適合放在側邊抽屜，簡短操作則可用底部抽屜。`,filter:`篩選`,filterText:`依日期範圍與出席者篩選會議。`,period:`時間範圍`,week:`最近一週`,month:`最近一個月`,all:`全部時間`,guests:`出席者`,sato:`雅筑`,suzuki:`冠宇`,takahashi:`詩涵`,tanaka:`承翰`,reset:`重設`,apply:`套用`,share:`分享`,shareMinutes:`分享會議記錄`,shareText:`僅限持有連結的出席者檢視這份會議記錄。`,cancel:`取消`,copyLink:`複製連結`},code:{basic:`import { Button } from "./ui/button";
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
      <DrawerTrigger render={<Button tone="secondary" />}>通知</DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>通知</DrawerTitle>
          <DrawerDescription>
            目前沒有新消息，收到通知時會顯示在這裡。
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>關閉</DrawerClose>
          <Button tone="primary">開啟設定</Button>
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
          <DrawerTitle>通知</DrawerTitle>
          <DrawerDescription>
            目前沒有新消息，收到通知時會顯示在這裡。
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>關閉</DrawerClose>
          <Button tone="primary">開啟設定</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export function Sides() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notices side="right" label="右側" />
      <Notices side="left" label="左側" />
      <Notices side="bottom" label="底部" />
      <Notices side="top" label="頂部" />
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
          <DrawerTitle>通知</DrawerTitle>
          <DrawerDescription>
            目前沒有新消息，收到通知時會顯示在這裡。
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>關閉</DrawerClose>
          <Button tone="primary">開啟設定</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Sized size="regular" label="標準" />
      <Sized size="large" label="加寬" />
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
    { value: "week", label: "最近一週" },
    { value: "month", label: "最近一個月" },
    { value: "all", label: "全部時間" },
  ];
  const [open, setOpen] = useState(false);
  const [period, setPeriod] = useState("month");
  const [chosen, setChosen] = useState<readonly string[]>(["雅筑"]);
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
        篩選
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>篩選</DrawerTitle>
          <DrawerDescription>依日期範圍與出席者篩選會議。</DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody style={{ display: "grid", gap: "var(--space-10)" }}>
          <div style={field}>
            <span className="ui-label">時間範圍</span>
            <Menu>
              <MenuTrigger render={<Button tone="secondary" />}>
                {periods.find((each) => each.value === period)?.label}
              </MenuTrigger>
              <MenuContent align="start">
                <MenuRadioOptions
                  label="時間範圍"
                  value={period}
                  options={periods}
                  onValueChange={setPeriod}
                />
              </MenuContent>
            </Menu>
          </div>
          <div style={field}>
            <span className="ui-label">出席者</span>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "var(--space-4)",
              }}
            >
              <Guest name="雅筑" chosen={chosen} onChange={setChosen} />
              <Guest name="冠宇" chosen={chosen} onChange={setChosen} />
              <Guest name="詩涵" chosen={chosen} onChange={setChosen} />
              <Guest name="承翰" chosen={chosen} onChange={setChosen} />
            </div>
          </div>
        </DrawerBody>
        <DrawerFooter>
          <Button tone="ghost" onClick={() => setChosen([])}>
            重設
          </Button>
          <Button tone="primary" onClick={() => setOpen(false)}>
            套用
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
        分享
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>分享會議記錄</DrawerTitle>
          <DrawerDescription>
            僅限持有連結的出席者檢視這份會議記錄。
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>取消</DrawerClose>
          <Button tone="primary" leading={<Icon icon={Link} />}>
            複製連結
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`}};export{e as default};