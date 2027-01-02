var e={texts:{own:`커스텀 버튼`,ownNote:`트랙의 첫 번째 자식으로 SelectionIndicator를 두고 활성 버튼에 data-selected를 지정하세요.`,across:`컨테이너 간 이동`,acrossNote:`서로 다른 컨테이너에 있는 표시자에 같은 group prop을 주면 이전 위치에서 새 위치로 배경이 이어지듯 미끄러집니다.`,none:`선택 없음`,switch:`보기 전환`,meetings:`회의`,knowledge:`문서`,settings:`설정`,clear:`선택 해제`},code:{"own-row":`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionIndicator } from "./ui/selection-indicator";

const track = {
  "--holder-height": "40px",
  "--holder-radius": "var(--radius-button-group)",
  "--segment-radius": "var(--inner-radius)",
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--control-gap)",
  padding: "var(--space-2)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-track)",
} as CSSProperties;

function Item({
  icon,
  name,
  selected,
  onSelect,
}: {
  readonly icon: LucideIcon;
  readonly name: string;
  readonly selected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={\`ui-hover-fade \${pressClass}\`}
      data-selected={selected || undefined}
      aria-current={selected ? "page" : undefined}
      onClick={onSelect}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        height: 32,
        padding: "0 var(--space-7)",
        border: 0,
        borderRadius: "var(--inner-radius)",
        cornerShape: "squircle",
        background: "none",
        color: "var(--ground-ink, var(--color-text-2))",
        fontWeight: selected ? 700 : 500,
        cursor: "pointer",
      }}
    >
      <Icon icon={icon} />
      <span className="ui-bold-room" data-text={name}>
        {name}
      </span>
    </button>
  );
}

export function OwnRow() {
  const [place, setPlace] = useState("meetings");
  return (
    <nav className="ui-holder" style={track} aria-label="보기 전환">
      <SelectionIndicator />
      <Item
        icon={Calendar}
        name="회의"
        selected={place === "meetings"}
        onSelect={() => setPlace("meetings")}
      />
      <Item
        icon={BookOpen}
        name="문서"
        selected={place === "knowledge"}
        onSelect={() => setPlace("knowledge")}
      />
      <Item
        icon={Settings}
        name="설정"
        selected={place === "settings"}
        onSelect={() => setPlace("settings")}
      />
    </nav>
  );
}`,"across-pages":`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionIndicator } from "./ui/selection-indicator";

const track = {
  "--holder-height": "40px",
  "--holder-radius": "var(--radius-button-group)",
  "--segment-radius": "var(--inner-radius)",
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--control-gap)",
  padding: "var(--space-2)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-track)",
} as CSSProperties;

function Item({
  icon,
  name,
  selected,
  onSelect,
}: {
  readonly icon: LucideIcon;
  readonly name: string;
  readonly selected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={\`ui-hover-fade \${pressClass}\`}
      data-selected={selected || undefined}
      aria-current={selected ? "page" : undefined}
      onClick={onSelect}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        height: 32,
        padding: "0 var(--space-7)",
        border: 0,
        borderRadius: "var(--inner-radius)",
        cornerShape: "squircle",
        background: "none",
        color: "var(--ground-ink, var(--color-text-2))",
        fontWeight: selected ? 700 : 500,
        cursor: "pointer",
      }}
    >
      <Icon icon={icon} />
      <span className="ui-bold-room" data-text={name}>
        {name}
      </span>
    </button>
  );
}

function Screen({
  place,
  onPlace,
}: {
  readonly place: string;
  readonly onPlace: (place: string) => void;
}) {
  return (
    <nav className="ui-holder" style={track} aria-label="보기 전환">
      <SelectionIndicator group="pages" />
      <Item
        icon={Calendar}
        name="회의"
        selected={place === "meetings"}
        onSelect={() => onPlace("meetings")}
      />
      <Item
        icon={BookOpen}
        name="문서"
        selected={place === "knowledge"}
        onSelect={() => onPlace("knowledge")}
      />
      <Item
        icon={Settings}
        name="설정"
        selected={place === "settings"}
        onSelect={() => onPlace("settings")}
      />
    </nav>
  );
}

export function AcrossPages() {
  const [place, setPlace] = useState("meetings");
  // Every screen has a row of its own, so a new key stands for going to another one.
  return <Screen key={place} place={place} onPlace={setPlace} />;
}`,"nothing-chosen":`import { BookOpen, Calendar, type LucideIcon, Settings } from "lucide-react";
import { type CSSProperties, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { pressClass } from "./ui/press";
import { SelectionIndicator } from "./ui/selection-indicator";

const track = {
  "--holder-height": "40px",
  "--holder-radius": "var(--radius-button-group)",
  "--segment-radius": "var(--inner-radius)",
  position: "relative",
  isolation: "isolate",
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--control-gap)",
  padding: "var(--space-2)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-track)",
} as CSSProperties;

function Item({
  icon,
  name,
  selected,
  onSelect,
}: {
  readonly icon: LucideIcon;
  readonly name: string;
  readonly selected: boolean;
  readonly onSelect: () => void;
}) {
  return (
    <button
      type="button"
      className={\`ui-hover-fade \${pressClass}\`}
      data-selected={selected || undefined}
      aria-current={selected ? "page" : undefined}
      onClick={onSelect}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        gap: "var(--space-3)",
        height: 32,
        padding: "0 var(--space-7)",
        border: 0,
        borderRadius: "var(--inner-radius)",
        cornerShape: "squircle",
        background: "none",
        color: "var(--ground-ink, var(--color-text-2))",
        fontWeight: selected ? 700 : 500,
        cursor: "pointer",
      }}
    >
      <Icon icon={icon} />
      <span className="ui-bold-room" data-text={name}>
        {name}
      </span>
    </button>
  );
}

export function NothingChosen() {
  const [place, setPlace] = useState<string>();
  return (
    <div
      style={{ display: "grid", justifyItems: "start", gap: "var(--space-5)" }}
    >
      <nav className="ui-holder" style={track} aria-label="보기 전환">
        <SelectionIndicator />
        <Item
          icon={Calendar}
          name="회의"
          selected={place === "meetings"}
          onSelect={() => setPlace("meetings")}
        />
        <Item
          icon={BookOpen}
          name="문서"
          selected={place === "knowledge"}
          onSelect={() => setPlace("knowledge")}
        />
        <Item
          icon={Settings}
          name="설정"
          selected={place === "settings"}
          onSelect={() => setPlace("settings")}
        />
      </nav>
      <Button tone="ghost" size="small" onClick={() => setPlace(undefined)}>
        선택 해제
      </Button>
    </div>
  );
}`}};export{e as default};