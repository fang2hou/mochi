var e={texts:{basic:`기본`,shortcuts:`단축키 표시`,disabled:`비활성화된 항목`,danger:`주의 항목`,links:`링크 항목`,help:`도움말`,viewOptions:`보기 옵션`,create:`새로 만들기`,blank:`빈 노트`,fromFile:`파일 가져오기`,actions:`작업`,edit:`편집`,duplicate:`복제`,archive:`보관`,remove:`삭제`,byIcon:`아이콘 트리거`,moreActions:`더보기`,share:`공유`,copyLink:`링크 복사`,single:`단일 선택`,order:`정렬 기준`,orders:{updated:`최근 수정순`,created:`생성일순`,title:`제목순`},view:`보기`,rowHeight:`행 높이`,compact:`좁게`,regular:`보통`,relaxed:`넓게`,columns:`표시할 열`,owner:`담당자`,updatedAt:`수정일`,subRow:`하위 메뉴`,exportIt:`내보내기`,asFile:`내보내기`,controlled:`제어 모드`,isOpen:`열림`,isClosed:`닫힘`,close:`닫기`,scene:`목록 행 메뉴`,sceneNote:``,note1:`주간 팀 회의`,note2:`신규 기능 기획안`,note3:`채용 면접 기록`,at1:`오늘 오후 2:20`,at2:`어제`,at3:`12월 18일`,ofActions:` 작업`,rename:`이름 변경`,move:`이동`,meetings:`회의록`,planning:`기획`,hiring:`채용`},code:{basic:`import { FileDown, FileText, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";

export function Basic() {
  return (
    <Menu>
      <MenuTrigger
        render={<Button tone="primary" leading={<Icon icon={Plus} />} />}
      >
        새로 만들기
      </MenuTrigger>
      <MenuContent align="start">
        <MenuItem>
          <Icon icon={FileText} />빈 노트
        </MenuItem>
        <MenuItem>
          <Icon icon={FileDown} />
          파일 가져오기
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}`,"from-icon":`import { Link, MoreHorizontal, Share2 } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";

export function FromIcon() {
  return (
    <Menu>
      <MenuTrigger
        render={
          <IconButton label="더보기">
            <Icon icon={MoreHorizontal} size={20} />
          </IconButton>
        }
      />
      <MenuContent label="더보기">
        <MenuItem>
          <Icon icon={Share2} />
          공유
        </MenuItem>
        <MenuItem>
          <Icon icon={Link} />
          링크 복사
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}`,shortcuts:`import { Copy, Pencil } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuShortcut,
  MenuTrigger,
} from "./ui/menu";

export function Shortcuts() {
  return (
    <Menu>
      <MenuTrigger render={<Button tone="secondary" />}>작업</MenuTrigger>
      <MenuContent align="start">
        <MenuItem>
          <Icon icon={Pencil} />
          편집
          <MenuShortcut>⌘E</MenuShortcut>
        </MenuItem>
        <MenuItem>
          <Icon icon={Copy} />
          복제
          <MenuShortcut>⌘D</MenuShortcut>
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}`,disabled:`import { Archive, Pencil } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";

export function Disabled() {
  return (
    <Menu>
      <MenuTrigger render={<Button tone="secondary" />}>작업</MenuTrigger>
      <MenuContent align="start">
        <MenuItem>
          <Icon icon={Pencil} />
          편집
        </MenuItem>
        <MenuItem disabled>
          <Icon icon={Archive} />
          보관
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}`,destructive:`import { Copy, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from "./ui/menu";

export function Destructive() {
  return (
    <Menu>
      <MenuTrigger render={<Button tone="secondary" />}>작업</MenuTrigger>
      <MenuContent align="start">
        <MenuItem>
          <Icon icon={Copy} />
          복제
        </MenuItem>
        <MenuSeparator />
        <MenuItem tone="danger">
          <Icon icon={Trash2} />
          삭제
          <MenuShortcut>⌫</MenuShortcut>
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}`,links:`import { ExternalLink } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuLinkItem, MenuTrigger } from "./ui/menu";

export function Links() {
  return (
    <Menu>
      <MenuTrigger render={<Button tone="secondary" />}>도움말</MenuTrigger>
      <MenuContent align="start">
        <MenuLinkItem href="https://base-ui.com" target="_blank">
          <Icon icon={ExternalLink} />
          Base UI
        </MenuLinkItem>
      </MenuContent>
    </Menu>
  );
}`,"one-of-several":`import { useState } from "react";
import { Button } from "./ui/button";
import { Menu, MenuRadioOptions, MenuContent, MenuTrigger } from "./ui/menu";

export function OneOfSeveral() {
  const [order, setOrder] = useState("updated");
  return (
    <Menu>
      <MenuTrigger render={<Button tone="secondary" />}>정렬 기준</MenuTrigger>
      <MenuContent align="start">
        <MenuRadioOptions
          label="정렬 기준"
          value={order}
          options={[
            { value: "updated", label: "최근 수정순" },
            { value: "created", label: "생성일순" },
            { value: "title", label: "제목순" },
          ]}
          onValueChange={setOrder}
        />
      </MenuContent>
    </Menu>
  );
}`,"view-options":`import { useState } from "react";
import { Button } from "./ui/button";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from "./ui/menu";

export function ViewOptions() {
  const [density, setDensity] = useState("regular");
  const [showOwner, setShowOwner] = useState(true);
  const [showUpdated, setShowUpdated] = useState(false);
  return (
    <Menu>
      <MenuTrigger render={<Button tone="secondary" />}>보기</MenuTrigger>
      <MenuContent align="start">
        <MenuRadioGroup value={density} onValueChange={setDensity}>
          <MenuGroupLabel>행 높이</MenuGroupLabel>
          <MenuRadioItem value="compact">좁게</MenuRadioItem>
          <MenuRadioItem value="regular">보통</MenuRadioItem>
          <MenuRadioItem value="relaxed">넓게</MenuRadioItem>
        </MenuRadioGroup>
        <MenuSeparator />
        <MenuGroup>
          <MenuGroupLabel>표시할 열</MenuGroupLabel>
          <MenuCheckboxItem checked={showOwner} onCheckedChange={setShowOwner}>
            담당자
          </MenuCheckboxItem>
          <MenuCheckboxItem
            checked={showUpdated}
            onCheckedChange={setShowUpdated}
          >
            수정일
          </MenuCheckboxItem>
        </MenuGroup>
      </MenuContent>
    </Menu>
  );
}`,submenu:`import { FileDown, Link } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "./ui/menu";

export function Submenu() {
  return (
    <Menu>
      <MenuTrigger render={<Button tone="secondary" />}>내보내기</MenuTrigger>
      <MenuContent align="start">
        <MenuItem>
          <Icon icon={Link} />
          링크 복사
        </MenuItem>
        <MenuSub>
          <MenuSubTrigger>
            <Icon icon={FileDown} />
            내보내기
          </MenuSubTrigger>
          <MenuSubContent>
            <MenuItem>Markdown</MenuItem>
            <MenuItem>PDF</MenuItem>
            <MenuItem>Word</MenuItem>
          </MenuSubContent>
        </MenuSub>
      </MenuContent>
    </Menu>
  );
}`,controlled:`import { useState } from "react";
import { Button } from "./ui/button";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";

export function Controlled() {
  const [open, setOpen] = useState(false);
  return (
    <Menu open={open} onOpenChange={setOpen}>
      <MenuTrigger render={<Button tone="ghost" />}>
        {open ? "열림" : "닫힘"}
      </MenuTrigger>
      <MenuContent align="start">
        <MenuItem onClick={() => setOpen(false)}>닫기</MenuItem>
      </MenuContent>
    </Menu>
  );
}`,"in-a-list":`import {
  Copy,
  FileText,
  FolderInput,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "./ui/menu";

function RowMenu({ title }: { readonly title: string }) {
  return (
    <Menu>
      <MenuTrigger
        render={
          <IconButton label={title + " 작업"} size="small">
            <Icon icon={MoreHorizontal} />
          </IconButton>
        }
      />
      <MenuContent label={title + " 작업"}>
        <MenuItem>
          <Icon icon={Pencil} />
          이름 변경
        </MenuItem>
        <MenuItem>
          <Icon icon={Copy} />
          복제
        </MenuItem>
        <MenuSub>
          <MenuSubTrigger>
            <Icon icon={FolderInput} />
            이동
          </MenuSubTrigger>
          <MenuSubContent>
            <MenuItem>회의록</MenuItem>
            <MenuItem>기획</MenuItem>
            <MenuItem>채용</MenuItem>
          </MenuSubContent>
        </MenuSub>
        <MenuSeparator />
        <MenuItem tone="danger">
          <Icon icon={Trash2} />
          삭제
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}

export function InAList() {
  const notes = [
    { title: "주간 팀 회의", updated: "오늘 오후 2:20" },
    { title: "신규 기능 기획안", updated: "어제" },
    { title: "채용 면접 기록", updated: "12월 18일" },
  ];
  return (
    <ul
      style={{
        width: 520,
        margin: 0,
        padding: "var(--space-2)",
        border: "1px solid var(--color-border)",
        borderRadius: "calc(16px + 11px * var(--squircle-offset))",
        cornerShape: "squircle",
        listStyle: "none",
      }}
    >
      {notes.map((note, index) => (
        <li
          key={note.title}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-5)",
            height: 45,
            padding: "0 var(--space-3) 0 var(--space-5)",
            borderTop: index > 0 ? "1px solid var(--color-border)" : undefined,
          }}
        >
          <Icon icon={FileText} size={20} />
          <span style={{ flex: 1, minWidth: 0, fontWeight: 500 }}>
            {note.title}
          </span>
          <span
            className="ui-tabular"
            style={{
              color: "var(--color-text-3)",
              fontSize: "var(--text-label)",
            }}
          >
            {note.updated}
          </span>
          <RowMenu title={note.title} />
        </li>
      ))}
    </ul>
  );
}`}};export{e as default};