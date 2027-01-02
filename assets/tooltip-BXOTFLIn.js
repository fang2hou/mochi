var e={texts:{basic:`기본`,sideTitle:`방향`,alignTitle:`정렬`,alwaysOpen:`항상 열림`,edgeTitle:`화면 끝 처리`,placing:`방향과 정렬`,top:`위에 표시`,right:`오른쪽에 표시`,bottom:`아래에 표시`,left:`왼쪽에 표시`,start:`시작점 기준 정렬`,center:`가운데 정렬`,end:`끝점 기준 정렬`,copyShared:`공유 링크 복사`,share:`공유`,content:`내용`,shortcut:`단축키 표시`,undo:`실행 취소`,redo:`다시 실행`,long:`여러 줄 텍스트`,longText:`링크가 있는 사람은 누구나 이 회의록을 볼 수 있으며 편집 권한은 부여되지 않습니다.`,shareIt:`공유`,disabled:`비활성화`,never:`표시되지 않음`,noHint:`툴팁 없음`,clipped:`잘림 영역 밖으로 표시`,clippedNote:`툴팁은 포털에 렌더링되므로 스크롤 영역이나 overflow로 잘리는 컨테이너 안에서도 가려지지 않습니다.`,inScroll:`스크롤 컨테이너`,weekly:`주간 회의록`,moreActions:`더보기`,atEdge:`화면 끝 처리`,notifyAll:`회의 참석자 전원에게 알림을 보냅니다`,edgeButton:`모서리에 있는 버튼`,scene:`편집기 도구 모음`,sceneNote:`도구 모음을 TooltipProvider로 감싸면 첫 호버에는 400ms 뒤에 열리고, 바로 옆 버튼으로 옮길 때는 지연 없이 열립니다.`,format:`서식`,bold:`굵게`,italic:`기울임꼴`,strike:`취소선`,link:`링크 삽입`,bullets:`글머리 기호 목록`,numbers:`번호 매기기 목록`,parts:`하위 컴포넌트 조합`,saving:`저장 상태`,savedAgo:`3분 전에 저장됨`},code:{basic:`import { Button } from "./ui/button";
import { Tooltip } from "./ui/tooltip";

export function Basic() {
  return (
    <Tooltip label="공유 링크 복사">
      <Button tone="secondary">공유</Button>
    </Tooltip>
  );
}`,sides:`import { Button } from "./ui/button";
import { Tooltip } from "./ui/tooltip";

export function Sides() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Tooltip label="위에 표시" side="top">
        <Button tone="secondary">top</Button>
      </Tooltip>
      <Tooltip label="오른쪽에 표시" side="right">
        <Button tone="secondary">right</Button>
      </Tooltip>
      <Tooltip label="아래에 표시" side="bottom">
        <Button tone="secondary">bottom</Button>
      </Tooltip>
      <Tooltip label="왼쪽에 표시" side="left">
        <Button tone="secondary">left</Button>
      </Tooltip>
    </div>
  );
}`,alignment:`import { Button } from "./ui/button";
import { Tooltip } from "./ui/tooltip";

export function Alignment() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Tooltip label="시작점 기준 정렬" align="start">
        <Button tone="secondary">start</Button>
      </Tooltip>
      <Tooltip label="가운데 정렬" align="center">
        <Button tone="secondary">center</Button>
      </Tooltip>
      <Tooltip label="끝점 기준 정렬" align="end">
        <Button tone="secondary">end</Button>
      </Tooltip>
    </div>
  );
}`,"held-open":`import { Share2 } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip } from "./ui/tooltip";

export function HeldOpen() {
  return (
    <Tooltip label="공유 링크 복사" open side="right">
      <IconButton label="공유" tooltip={false} tone="secondary">
        <Icon icon={Share2} size={20} />
      </IconButton>
    </Tooltip>
  );
}`,"with-shortcut":`import { Redo2, Undo2 } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip } from "./ui/tooltip";

export function WithShortcut() {
  return (
    <div style={{ display: "flex", gap: "var(--space-4)" }}>
      <Tooltip label="실행 취소" shortcut="⌘Z">
        <IconButton label="실행 취소" tooltip={false} tone="secondary">
          <Icon icon={Undo2} size={20} />
        </IconButton>
      </Tooltip>
      <Tooltip label="다시 실행" shortcut="⌘⇧Z">
        <IconButton label="다시 실행" tooltip={false} tone="secondary">
          <Icon icon={Redo2} size={20} />
        </IconButton>
      </Tooltip>
    </div>
  );
}`,"long-text":`import { Share2 } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip } from "./ui/tooltip";

export function LongText() {
  return (
    <Tooltip label="링크가 있는 사람은 누구나 이 회의록을 볼 수 있으며 편집 권한은 부여되지 않습니다.">
      <Button tone="secondary" leading={<Icon icon={Share2} />}>
        공유
      </Button>
    </Tooltip>
  );
}`,disabled:`import { Button } from "./ui/button";
import { Tooltip } from "./ui/tooltip";

export function Disabled() {
  return (
    <Tooltip label="표시되지 않음" disabled>
      <Button tone="ghost">툴팁 없음</Button>
    </Tooltip>
  );
}`,"from-parts":`import { Button } from "./ui/button";
import { TooltipContent, TooltipRoot, TooltipTrigger } from "./ui/tooltip";

export function FromParts() {
  return (
    <TooltipRoot>
      <TooltipTrigger render={<Button tone="ghost" />}>
        저장 상태
      </TooltipTrigger>
      <TooltipContent side="top" align="start">
        3분 전에 저장됨
      </TooltipContent>
    </TooltipRoot>
  );
}`,"never-cut-off":`import { MoreHorizontal } from "lucide-react";
import { type CSSProperties } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip } from "./ui/tooltip";

const box = {
  "--holder-height": "52px",
  "--holder-radius": "var(--surface-radius-control)",
  "--holder-inset": "8px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "var(--space-8)",
  width: 320,
  height: 52,
  padding: "0 var(--space-4) 0 var(--space-7)",
  overflow: "hidden",
  border: "1px solid var(--color-border)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-subtle)",
} as CSSProperties;

export function NeverCutOff() {
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div className="ui-holder" style={box}>
        <strong>주간 회의록</strong>
        <IconButton
          label="더보기"
          style={{ borderRadius: "var(--inner-radius)" }}
        >
          <Icon icon={MoreHorizontal} size={20} />
        </IconButton>
      </div>
      <div className="ui-holder" style={box}>
        <strong>주간 회의록</strong>
        <Tooltip label="더보기">
          <IconButton
            label="더보기"
            tooltip={false}
            style={{ borderRadius: "var(--inner-radius)" }}
          >
            <Icon icon={MoreHorizontal} size={20} />
          </IconButton>
        </Tooltip>
      </div>
    </div>
  );
}`,"at-the-edge":`import { Button } from "./ui/button";
import { Tooltip } from "./ui/tooltip";

export function AtTheEdge() {
  return (
    <div style={{ display: "flex", justifyContent: "flex-end", width: "100%" }}>
      <Tooltip label="회의 참석자 전원에게 알림을 보냅니다" side="right">
        <Button tone="secondary">모서리에 있는 버튼</Button>
      </Tooltip>
    </div>
  );
}`,"editor-toolbar":`import {
  Bold,
  Italic,
  Link,
  List,
  ListOrdered,
  type LucideIcon,
  Strikethrough,
} from "lucide-react";
import { type CSSProperties } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip, TooltipProvider } from "./ui/tooltip";

function Tool({
  icon,
  label,
  shortcut,
}: {
  readonly icon: LucideIcon;
  readonly label: string;
  readonly shortcut: string;
}) {
  return (
    <Tooltip label={label} shortcut={shortcut}>
      <IconButton
        label={label}
        tooltip={false}
        size="small"
        style={{ borderRadius: "var(--inner-radius)" }}
      >
        <Icon icon={icon} />
      </IconButton>
    </Tooltip>
  );
}

export function EditorToolbar() {
  return (
    <TooltipProvider>
      <div
        role="toolbar"
        aria-label="서식"
        className="ui-holder"
        style={
          {
            "--holder-height": "42px",
            "--holder-radius": "var(--radius-button-group)",
            "--holder-inset": "5px",
            display: "flex",
            alignItems: "center",
            gap: "var(--control-gap)",
            padding: "var(--space-2)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--holder-corner)",
            cornerShape: "squircle",
            background: "var(--color-surface)",
            boxShadow: "var(--shadow-raised)",
          } as CSSProperties
        }
      >
        <Tool icon={Bold} label="굵게" shortcut="⌘B" />
        <Tool icon={Italic} label="기울임꼴" shortcut="⌘I" />
        <Tool icon={Strikethrough} label="취소선" shortcut="⌘⇧X" />
        <Tool icon={Link} label="링크 삽입" shortcut="⌘K" />
        <span
          style={{
            height: 20,
            margin: "0 var(--space-2)",
            borderInlineStart: "1px solid var(--color-border)",
          }}
        />
        <Tool icon={List} label="글머리 기호 목록" shortcut="⌘⇧8" />
        <Tool icon={ListOrdered} label="번호 매기기 목록" shortcut="⌘⇧7" />
      </div>
    </TooltipProvider>
  );
}`}};export{e as default};