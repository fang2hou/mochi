var e={texts:{radio:`라디오 항목`,sort:`정렬 기준`,byName:`이름순`,byDate:`날짜순`,area:`기본`,areaNote:`마우스 오른쪽 버튼을 클릭하거나 터치 화면에서 길게 눌러 메뉴를 엽니다.`,here:`여기를 우클릭하세요`,copy:`복사`,copyLink:`링크 복사`,edit:`편집`,scene:`파일 목록`,sceneNote:``,file1:`출시 킥오프 회의록`,file2:`2분기 로드맵`,file3:`고객 인터뷰 정리`,actionsOf:e=>`${e} 작업`,rename:`이름 변경`,duplicate:`복제`,move:`이동`,meetings:`회의록`,planning:`기획`,research:`리서치`,pin:`상단에 고정`,remove:`삭제`},code:{basic:`import { Copy, Link, Pencil } from "lucide-react";
import { useState } from "react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "./ui/context-menu";
import { Icon } from "./ui/icon";

export function Basic() {
  const [open, setOpen] = useState(false);
  return (
    <ContextMenu onOpenChange={setOpen}>
      <ContextMenuTrigger
        className="ui-chrome"
        style={{
          display: "grid",
          placeItems: "center",
          width: 420,
          maxWidth: "100%",
          height: 140,
          border: "1px dashed var(--color-border-strong)",
          borderColor: open ? "var(--color-accent-ink)" : undefined,
          borderRadius: "var(--surface-radius-control)",
          cornerShape: "squircle",
          color: "var(--color-text-3)",
          fontSize: "var(--text-note)",
        }}
      >
        여기를 우클릭하세요
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <Icon icon={Copy} />
          복사
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Icon icon={Link} />
          링크 복사
        </ContextMenuItem>
        <ContextMenuItem disabled>
          <Icon icon={Pencil} />
          편집
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,"radio-items":`import { useState } from "react";
import { Button } from "./ui/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuGroupLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuTrigger,
} from "./ui/context-menu";

export function RadioItems() {
  const [order, setOrder] = useState("name");
  return (
    <ContextMenu>
      <ContextMenuTrigger render={<Button tone="ghost" />}>
        여기를 우클릭하세요
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuGroupLabel>정렬 기준</ContextMenuGroupLabel>
          <ContextMenuRadioGroup value={order} onValueChange={setOrder}>
            <ContextMenuRadioItem value="name">이름순</ContextMenuRadioItem>
            <ContextMenuRadioItem value="date">날짜순</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  );
}`,"file-list":`import { Copy, FileText, FolderInput, Pencil, Pin, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "./ui/context-menu";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow } from "./ui/list";

export function FileList() {
  return (
    <List
      size="compact"
      style={{
        width: 420,
        maxWidth: "100%",
        padding: "var(--space-2)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-button-group)",
        cornerShape: "squircle",
      }}
    >
      <FileRow title="출시 킥오프 회의록" />
      <FileRow title="2분기 로드맵" />
      <FileRow title="고객 인터뷰 정리" />
    </List>
  );
}

function FileRow({ title }: { readonly title: string }) {
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  return (
    <ContextMenu onOpenChange={setOpen}>
      <ContextMenuTrigger render={<ListItem />}>
        <ListRow
          render={<div />}
          className="ui-chrome"
          style={{ background: open ? "var(--color-sunken)" : undefined }}
        >
          <Icon icon={FileText} size={20} />
          <span style={{ flex: 1, fontWeight: 500 }}>{title}</span>
          {pinned && <Icon icon={Pin} />}
        </ListRow>
      </ContextMenuTrigger>
      <ContextMenuContent label={\`\${title} 작업\`}>
        <ContextMenuItem>
          <Icon icon={Pencil} />
          이름 변경
          <ContextMenuShortcut>F2</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <Icon icon={Copy} />
          복제
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <Icon icon={FolderInput} />
            이동
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>회의록</ContextMenuItem>
            <ContextMenuItem>기획</ContextMenuItem>
            <ContextMenuItem>리서치</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>
          <Icon icon={Pin} />
          상단에 고정
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem tone="danger">
          <Icon icon={Trash2} />
          삭제
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}`}};export{e as default};