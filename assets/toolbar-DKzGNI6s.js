var e={texts:{basic:`기본`,pressed:`토글 항목`,disabled:`비활성화`,editor:`편집기 도구 모음`,editorNote:`Tab으로 도구 모음에 들어간 뒤 방향키로 컨트롤 사이를 이동합니다.`,withInput:`검색창과 링크`,vertical:`세로 방향`,format:`서식`,undo:`실행 취소`,redo:`다시 실행`,heading:`제목 2`,bold:`굵게`,italic:`기울임꼴`,strike:`취소선`,link:`링크`,bullets:`글머리 기호 목록`,documents:`문서`,search:`문서 검색`,guide:`가이드`,layout:`정렬`,left:`왼쪽 정렬`,center:`가운데 정렬`,right:`오른쪽 정렬`},code:{basic:`import { Redo2, Undo2 } from "lucide-react";
import {
  Toolbar,
  ToolbarButton,
  ToolbarIconButton,
  ToolbarSeparator,
} from "./ui/toolbar";

export function Basic() {
  return (
    <Toolbar aria-label="서식">
      <ToolbarIconButton icon={Undo2} label="실행 취소" />
      <ToolbarIconButton icon={Redo2} label="다시 실행" />
      <ToolbarSeparator />
      <ToolbarButton>제목 2</ToolbarButton>
    </Toolbar>
  );
}`,pressed:`import { Bold, Italic } from "lucide-react";
import { useState } from "react";
import { Toolbar, ToolbarIconButton } from "./ui/toolbar";

export function Pressed() {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  return (
    <Toolbar aria-label="서식">
      <ToolbarIconButton
        icon={Bold}
        label="굵게"
        pressed={bold}
        onClick={() => setBold(!bold)}
      />
      <ToolbarIconButton
        icon={Italic}
        label="기울임꼴"
        pressed={italic}
        onClick={() => setItalic(!italic)}
      />
    </Toolbar>
  );
}`,disabled:`import { Redo2, Undo2 } from "lucide-react";
import { Toolbar, ToolbarIconButton } from "./ui/toolbar";

export function Disabled() {
  return (
    <Toolbar aria-label="서식">
      <ToolbarIconButton icon={Undo2} label="실행 취소" />
      <ToolbarIconButton icon={Redo2} label="다시 실행" disabled />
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
    <Toolbar aria-label="문서" style={{ width: 420 }}>
      <span
        style={{
          display: "flex",
          marginInline: "var(--space-4) var(--space-2)",
          color: "var(--color-text-3)",
        }}
      >
        <Icon icon={Search} />
      </span>
      <ToolbarInput aria-label="문서 검색" placeholder="문서 검색" />
      <ToolbarSeparator />
      <ToolbarLink href="#toolbar">가이드</ToolbarLink>
    </Toolbar>
  );
}`,upright:`import { AlignCenter, AlignLeft, AlignRight, Link } from "lucide-react";
import { useState } from "react";
import { Toolbar, ToolbarIconButton, ToolbarSeparator } from "./ui/toolbar";

export function Upright() {
  const [alignment, setAlignment] = useState("left");
  return (
    <Toolbar aria-label="정렬" orientation="vertical">
      <ToolbarIconButton
        icon={AlignLeft}
        label="왼쪽 정렬"
        pressed={alignment === "left"}
        onClick={() => setAlignment("left")}
      />
      <ToolbarIconButton
        icon={AlignCenter}
        label="가운데 정렬"
        pressed={alignment === "center"}
        onClick={() => setAlignment("center")}
      />
      <ToolbarIconButton
        icon={AlignRight}
        label="오른쪽 정렬"
        pressed={alignment === "right"}
        onClick={() => setAlignment("right")}
      />
      <ToolbarSeparator />
      <ToolbarIconButton icon={Link} label="링크" />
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
    <Toolbar aria-label="서식">
      <ToolbarGroup>
        <ToolbarIconButton icon={Undo2} label="실행 취소" />
        <ToolbarIconButton icon={Redo2} label="다시 실행" disabled />
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton trailing={<Icon icon={ChevronDown} />}>
        제목 2
      </ToolbarButton>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolbarIconButton
          icon={Bold}
          label="굵게"
          pressed={bold}
          onClick={() => setBold(!bold)}
        />
        <ToolbarIconButton
          icon={Italic}
          label="기울임꼴"
          pressed={italic}
          onClick={() => setItalic(!italic)}
        />
        <ToolbarIconButton
          icon={Strikethrough}
          label="취소선"
          pressed={struck}
          onClick={() => setStruck(!struck)}
        />
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolbarIconButton icon={Link} label="링크" />
        <ToolbarIconButton icon={ListIcon} label="글머리 기호 목록" />
      </ToolbarGroup>
    </Toolbar>
  );
}`}};export{e as default};