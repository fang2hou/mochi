var e={texts:{basic:`基本用法`,side:`彈出方向`,align:`對齊方式`,emptyText:`空白狀態`,sidesNote:``,top:`上方`,bottom:`下方`,left:`左側`,right:`右側`,start:`靠起點`,center:`置中`,end:`靠終點`,notices:`通知`,two:`有 2 份新的會議記錄已整理完成。`,padded:`內距內容`,paddedNote:`預設內距為 4 px，適合放選單列表；若要放文字與表單控制項，請加上 padded。`,view:`檢視設定`,viewText:`選擇要顯示最近幾天的活動紀錄。`,days:`顯示天數`,apply:`套用`,none:`目前沒有通知`,noneText:`通話結束後，會議記錄會顯示在這裡。`,grows:`固定彈出方向`,growsNote:`設定 lockSide 後，面板不會在內容變長時自動翻轉到另一側。`,addGuests:`新增出席者`,guests:`出席者`,oneMore:`再加一位`,sato:`許雅筑`,tanaka:`陳冠宇`,suzuki:`黃詩涵`,takahashi:`吳承翰`,ito:`林佳穎`,app:`自訂定位目標`,appNote:`可在程式碼中指定任意元素開啟彈出面板；按 Esc 即可關閉並將焦點移回原處。`,draft:`搭配表單`,draftNote:`點擊面板外部不會自動關閉，避免輸入到一半的內容遺失。`,menu:`從選單開啟`,text:`文字選取範圍`,textNote:`反白選取文字後，彈出面板會定位在選取範圍上方。`,remove:`刪除會議`,removeTitle:`要刪除這場會議嗎？`,which:`3 月份例會`,cancel:`取消`,removeIt:`刪除`,saveTemplate:`存為範本`,templateName:`範本名稱`,weekly:`每週例會`,giveUp:`取消`,save:`儲存`,actions:`操作`,addComment:`新增留言`,comment:`留言`,commentText:`選單關閉後，焦點會直接停在這裡。`,passage:`我們會依 40 人一年期合約更新報價單，預計 4 月第二週上線，前兩週先由業務部開始導入。反白選取這段文字中的任意範圍，即可試用格式工具列。`,chosen:`已選取文字`,bold:`粗體`,marker:`螢光筆`,menuNote:`由選單開啟留言框時傳入 initialFocus，讓焦點直接進入輸入框而非回到選單按鈕。`},code:{basic:`import { Button } from "./ui/button";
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
      <PopoverTrigger render={<Button tone="secondary" />}>通知</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>通知</PopoverTitle>
        <PopoverDescription>有 2 份新的會議記錄已整理完成。</PopoverDescription>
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
        <PopoverTrigger render={<Button tone="secondary" />}>
          上方
        </PopoverTrigger>
        <PopoverContent side="top">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>
            有 2 份新的會議記錄已整理完成。
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          下方
        </PopoverTrigger>
        <PopoverContent side="bottom">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>
            有 2 份新的會議記錄已整理完成。
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          左側
        </PopoverTrigger>
        <PopoverContent side="left">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>
            有 2 份新的會議記錄已整理完成。
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          右側
        </PopoverTrigger>
        <PopoverContent side="right">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>
            有 2 份新的會議記錄已整理完成。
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
          靠起點
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>
            有 2 份新的會議記錄已整理完成。
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          置中
        </PopoverTrigger>
        <PopoverContent align="center">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>
            有 2 份新的會議記錄已整理完成。
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          靠終點
        </PopoverTrigger>
        <PopoverContent align="end">
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>
            有 2 份新的會議記錄已整理完成。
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
        檢視設定
      </PopoverTrigger>
      <PopoverContent padded align="start">
        <PopoverTitle>檢視設定</PopoverTitle>
        <PopoverDescription>選擇要顯示最近幾天的活動紀錄。</PopoverDescription>
        <Field>
          <FieldLabel>顯示天數</FieldLabel>
          <Input inputMode="numeric" defaultValue="30" />
        </Field>
        <PopoverClose render={<Button tone="primary" size="small" />}>
          套用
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
        通知
      </PopoverTrigger>
      <PopoverContent padded>
        <PopoverTitle>目前沒有通知</PopoverTitle>
        <PopoverDescription>
          通話結束後，會議記錄會顯示在這裡。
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
  const people = ["許雅筑", "陳冠宇", "黃詩涵", "吳承翰", "林佳穎"];
  const [shown, setShown] = useState(1);
  return (
    <Popover onOpenChange={(open) => open && setShown(1)}>
      <PopoverTrigger
        render={<Button tone="secondary" leading={<Icon icon={Plus} />} />}
      >
        新增出席者
      </PopoverTrigger>
      <PopoverContent padded lockSide align="start">
        <PopoverTitle>出席者</PopoverTitle>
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
          再加一位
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
        刪除會議
      </Button>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={trigger}
          aria-label="要刪除這場會議嗎？"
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
            <strong>要刪除這場會議嗎？</strong>
            <span
              style={{
                color: "var(--color-text-3)",
                fontSize: "var(--text-note)",
              }}
            >
              3 月份例會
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
                取消
              </Button>
              <Button tone="danger" size="small" onClick={() => setOpen(false)}>
                刪除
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
        存為範本
      </Button>
      <Popover open={open} onOpenChange={setOpen} disablePointerDismissal>
        <PopoverContent
          anchor={trigger}
          aria-label="存為範本"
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
              <FieldLabel>範本名稱</FieldLabel>
              <Input
                value={name}
                placeholder="每週例會"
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
                取消
              </Button>
              <Button
                tone="primary"
                size="small"
                disabled={name.trim() === ""}
                onClick={() => setOpen(false)}
              >
                儲存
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
          操作
        </MenuTrigger>
        <MenuContent align="start">
          <MenuItem onClick={() => setOpen(true)}>
            <Icon icon={MessageSquare} />
            新增留言
          </MenuItem>
        </MenuContent>
      </Menu>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={trigger}
          aria-label="留言"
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
            <strong>留言</strong>
            <span
              style={{
                color: "var(--color-text-3)",
                fontSize: "var(--text-note)",
              }}
            >
              選單關閉後，焦點會直接停在這裡。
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
        我們會依 40 人一年期合約更新報價單，預計 4
        月第二週上線，前兩週先由業務部開始導入。反白選取這段文字中的任意範圍，即可試用格式工具列。
      </p>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={() => anchor.current}
          aria-label="已選取文字"
          side="top"
          sideOffset={8}
        >
          <div style={{ display: "flex", gap: "var(--control-gap)" }}>
            <IconButton
              label="粗體"
              size="small"
              onClick={() => setOpen(false)}
            >
              <Icon icon={Bold} />
            </IconButton>
            <IconButton
              label="螢光筆"
              size="small"
              onClick={() => setOpen(false)}
            >
              <Icon icon={Highlighter} />
            </IconButton>
            <IconButton
              label="留言"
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