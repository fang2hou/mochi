var e={texts:{basic:`基本用法`,pressed:`切換狀態按鈕`,disabled:`停用`,editor:`編輯器工具列`,editorNote:`按 Tab 進入工具列後，可用方向鍵在各個控制項之間移動。`,withInput:`搭配輸入框與連結`,vertical:`垂直排列`,format:`文字格式`,undo:`復原`,redo:`重做`,heading:`標題 2`,bold:`粗體`,italic:`斜體`,strike:`刪除線`,link:`連結`,bullets:`項目符號清單`,documents:`文件`,search:`搜尋文件`,guide:`使用指南`,layout:`對齊方式`,left:`靠左對齊`,center:`置中對齊`,right:`靠右對齊`},code:{basic:`import { Redo2, Undo2 } from "lucide-react";
import {
  Toolbar,
  ToolbarButton,
  ToolbarIconButton,
  ToolbarSeparator,
} from "./ui/toolbar";

export function Basic() {
  return (
    <Toolbar aria-label="文字格式">
      <ToolbarIconButton icon={Undo2} label="復原" />
      <ToolbarIconButton icon={Redo2} label="重做" />
      <ToolbarSeparator />
      <ToolbarButton>標題 2</ToolbarButton>
    </Toolbar>
  );
}`,pressed:`import { Bold, Italic } from "lucide-react";
import { useState } from "react";
import { Toolbar, ToolbarIconButton } from "./ui/toolbar";

export function Pressed() {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  return (
    <Toolbar aria-label="文字格式">
      <ToolbarIconButton
        icon={Bold}
        label="粗體"
        pressed={bold}
        onClick={() => setBold(!bold)}
      />
      <ToolbarIconButton
        icon={Italic}
        label="斜體"
        pressed={italic}
        onClick={() => setItalic(!italic)}
      />
    </Toolbar>
  );
}`,disabled:`import { Redo2, Undo2 } from "lucide-react";
import { Toolbar, ToolbarIconButton } from "./ui/toolbar";

export function Disabled() {
  return (
    <Toolbar aria-label="文字格式">
      <ToolbarIconButton icon={Undo2} label="復原" />
      <ToolbarIconButton icon={Redo2} label="重做" disabled />
    </Toolbar>
  );
}`,"with-input":`import { Search } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Toolbar,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "./ui/toolbar";

export function WithInput() {
  return (
    <Toolbar aria-label="文件" style={{ width: 420 }}>
      <span
        style={{
          display: "flex",
          marginInline: "var(--space-4) var(--space-2)",
          color: "var(--color-text-3)",
        }}
      >
        <Icon icon={Search} />
      </span>
      <ToolbarInput aria-label="搜尋文件" placeholder="搜尋文件" />
      <ToolbarSeparator />
      <ToolbarLink href="#toolbar">使用指南</ToolbarLink>
    </Toolbar>
  );
}`,upright:`import { AlignCenter, AlignLeft, AlignRight, Link } from "lucide-react";
import { useState } from "react";
import { Toolbar, ToolbarIconButton, ToolbarSeparator } from "./ui/toolbar";

export function Upright() {
  const [alignment, setAlignment] = useState("left");
  return (
    <Toolbar aria-label="對齊方式" orientation="vertical">
      <ToolbarIconButton
        icon={AlignLeft}
        label="靠左對齊"
        pressed={alignment === "left"}
        onClick={() => setAlignment("left")}
      />
      <ToolbarIconButton
        icon={AlignCenter}
        label="置中對齊"
        pressed={alignment === "center"}
        onClick={() => setAlignment("center")}
      />
      <ToolbarIconButton
        icon={AlignRight}
        label="靠右對齊"
        pressed={alignment === "right"}
        onClick={() => setAlignment("right")}
      />
      <ToolbarSeparator />
      <ToolbarIconButton icon={Link} label="連結" />
    </Toolbar>
  );
}`,editor:`import {
  Bold,
  ChevronDown,
  Italic,
  Link,
  List as ListIcon,
  Redo2,
  Strikethrough,
  Undo2,
} from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarIconButton,
  ToolbarSeparator,
} from "./ui/toolbar";

export function Editor() {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  const [struck, setStruck] = useState(false);
  return (
    <Toolbar aria-label="文字格式">
      <ToolbarGroup>
        <ToolbarIconButton icon={Undo2} label="復原" />
        <ToolbarIconButton icon={Redo2} label="重做" disabled />
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton trailing={<Icon icon={ChevronDown} />}>
        標題 2
      </ToolbarButton>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolbarIconButton
          icon={Bold}
          label="粗體"
          pressed={bold}
          onClick={() => setBold(!bold)}
        />
        <ToolbarIconButton
          icon={Italic}
          label="斜體"
          pressed={italic}
          onClick={() => setItalic(!italic)}
        />
        <ToolbarIconButton
          icon={Strikethrough}
          label="刪除線"
          pressed={struck}
          onClick={() => setStruck(!struck)}
        />
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolbarIconButton icon={Link} label="連結" />
        <ToolbarIconButton icon={ListIcon} label="項目符號清單" />
      </ToolbarGroup>
    </Toolbar>
  );
}`}};export{e as default};