var e={texts:{basic:`基本用法`,shortcuts:`顯示快捷鍵`,disabled:`停用項目`,danger:`危險操作`,links:`連結項目`,help:`說明`,viewOptions:`檢視選項`,create:`新增`,blank:`空白筆記`,fromFile:`匯入檔案`,actions:`操作`,edit:`編輯`,duplicate:`建立副本`,archive:`封存`,remove:`刪除`,byIcon:`圖示按鈕觸發`,moreActions:`更多操作`,share:`分享`,copyLink:`複製連結`,single:`單選項目`,order:`排序依據`,orders:{updated:`最後更新`,created:`建立日期`,title:`標題`},view:`檢視`,rowHeight:`列高`,compact:`緊湊`,regular:`標準`,relaxed:`寬鬆`,columns:`顯示欄位`,owner:`負責人`,updatedAt:`更新時間`,subRow:`子選單`,exportIt:`匯出`,asFile:`匯出格式`,controlled:`受控狀態`,isOpen:`已開啟`,isClosed:`已關閉`,close:`關閉`,scene:`列表列選單`,sceneNote:``,note1:`每週團隊同步會議`,note2:`新功能規格書`,note3:`面試訪談紀錄`,at1:`今天 14:20`,at2:`昨天`,at3:`12月18日`,ofActions:`的操作`,rename:`重新命名`,move:`移至`,meetings:`會議記錄`,planning:`專案規劃`,hiring:`人才招募`},code:{basic:`import { FileDown, FileText, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";

export function Basic() {
  return (
    <Menu>
      <MenuTrigger
        render={<Button tone="primary" leading={<Icon icon={Plus} />} />}
      >
        新增
      </MenuTrigger>
      <MenuContent align="start">
        <MenuItem>
          <Icon icon={FileText} />
          空白筆記
        </MenuItem>
        <MenuItem>
          <Icon icon={FileDown} />
          匯入檔案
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
          <IconButton label="更多操作">
            <Icon icon={MoreHorizontal} size={20} />
          </IconButton>
        }
      />
      <MenuContent label="更多操作">
        <MenuItem>
          <Icon icon={Share2} />
          分享
        </MenuItem>
        <MenuItem>
          <Icon icon={Link} />
          複製連結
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
      <MenuTrigger render={<Button tone="secondary" />}>操作</MenuTrigger>
      <MenuContent align="start">
        <MenuItem>
          <Icon icon={Pencil} />
          編輯
          <MenuShortcut>⌘E</MenuShortcut>
        </MenuItem>
        <MenuItem>
          <Icon icon={Copy} />
          建立副本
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
      <MenuTrigger render={<Button tone="secondary" />}>操作</MenuTrigger>
      <MenuContent align="start">
        <MenuItem>
          <Icon icon={Pencil} />
          編輯
        </MenuItem>
        <MenuItem disabled>
          <Icon icon={Archive} />
          封存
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
      <MenuTrigger render={<Button tone="secondary" />}>操作</MenuTrigger>
      <MenuContent align="start">
        <MenuItem>
          <Icon icon={Copy} />
          建立副本
        </MenuItem>
        <MenuSeparator />
        <MenuItem tone="danger">
          <Icon icon={Trash2} />
          刪除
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
      <MenuTrigger render={<Button tone="secondary" />}>說明</MenuTrigger>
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
      <MenuTrigger render={<Button tone="secondary" />}>排序依據</MenuTrigger>
      <MenuContent align="start">
        <MenuRadioOptions
          label="排序依據"
          value={order}
          options={[
            { value: "updated", label: "最後更新" },
            { value: "created", label: "建立日期" },
            { value: "title", label: "標題" },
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
      <MenuTrigger render={<Button tone="secondary" />}>檢視</MenuTrigger>
      <MenuContent align="start">
        <MenuRadioGroup value={density} onValueChange={setDensity}>
          <MenuGroupLabel>列高</MenuGroupLabel>
          <MenuRadioItem value="compact">緊湊</MenuRadioItem>
          <MenuRadioItem value="regular">標準</MenuRadioItem>
          <MenuRadioItem value="relaxed">寬鬆</MenuRadioItem>
        </MenuRadioGroup>
        <MenuSeparator />
        <MenuGroup>
          <MenuGroupLabel>顯示欄位</MenuGroupLabel>
          <MenuCheckboxItem checked={showOwner} onCheckedChange={setShowOwner}>
            負責人
          </MenuCheckboxItem>
          <MenuCheckboxItem
            checked={showUpdated}
            onCheckedChange={setShowUpdated}
          >
            更新時間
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
      <MenuTrigger render={<Button tone="secondary" />}>匯出</MenuTrigger>
      <MenuContent align="start">
        <MenuItem>
          <Icon icon={Link} />
          複製連結
        </MenuItem>
        <MenuSub>
          <MenuSubTrigger>
            <Icon icon={FileDown} />
            匯出格式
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
        {open ? "已開啟" : "已關閉"}
      </MenuTrigger>
      <MenuContent align="start">
        <MenuItem onClick={() => setOpen(false)}>關閉</MenuItem>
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
          <IconButton label={title + "的操作"} size="small">
            <Icon icon={MoreHorizontal} />
          </IconButton>
        }
      />
      <MenuContent label={title + "的操作"}>
        <MenuItem>
          <Icon icon={Pencil} />
          重新命名
        </MenuItem>
        <MenuItem>
          <Icon icon={Copy} />
          建立副本
        </MenuItem>
        <MenuSub>
          <MenuSubTrigger>
            <Icon icon={FolderInput} />
            移至
          </MenuSubTrigger>
          <MenuSubContent>
            <MenuItem>會議記錄</MenuItem>
            <MenuItem>專案規劃</MenuItem>
            <MenuItem>人才招募</MenuItem>
          </MenuSubContent>
        </MenuSub>
        <MenuSeparator />
        <MenuItem tone="danger">
          <Icon icon={Trash2} />
          刪除
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}

export function InAList() {
  const notes = [
    { title: "每週團隊同步會議", updated: "今天 14:20" },
    { title: "新功能規格書", updated: "昨天" },
    { title: "面試訪談紀錄", updated: "12月18日" },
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