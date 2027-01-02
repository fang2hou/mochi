var e={texts:{basic:`기본`,pressed:`눌린 상태`,pressedTones:`눌린 상태의 톤`,iconOnly:`아이콘 단독`,pressedIcons:`눌린 상태의 아이콘`,counted:`건수 표시`,iconSizes:`아이콘 크기`,iconNote:`아이콘만 있는 토글에는 접근성 이름을 위해 label을 전달하세요.`,tones:`톤`,tonesNote:`활성화되면 글자가 굵어지지만 버튼 전체 너비는 변하지 않습니다.`,unread:`안 읽은 항목만`,pin:`고정`,disabled:`비활성화`,sizes:`크기`,star:`즐겨찾기`,filled:`켜졌을 때 채움 아이콘 사용`,filledNote:`pressedIcon을 지정하면 토글이 켜졌을 때 채움 아이콘으로 바뀌어 표시됩니다.`,bookmark:`북마크`,notify:`알림`,mine:`내 담당`,bold:`굵게`,scene:`구독 토글 버튼`,follow:`업데이트 알림 받기`,group:`토글 그룹`,several:`다중 선택`,joined:`연결된 막대 형태`,joinedNote:`joined를 전달하면 여러 토글이 하나의 막대로 이어집니다.`,kind:`분류`,customer:`고객사`,product:`제품`,person:`담당자`,term:`용어`,format:`글자 서식`,italic:`기울임꼴`,underline:`밑줄`,strike:`취소선`,sentence:`선택한 서식이 이 문장에 바로 적용됩니다.`,groupNote:`기본 설정에서는 항목을 하나만 고를 수 있고, 선택된 항목을 다시 클릭하면 해제됩니다.`,styled:`텍스트 서식 도구`},code:{basic:`import { Toggle } from "./ui/toggle";

export function Basic() {
  return <Toggle>안 읽은 항목만</Toggle>;
}`,group:`import { Toggle, ToggleGroup } from "./ui/toggle";

export function Group() {
  return (
    <ToggleGroup label="분류" defaultValue={["customer"]}>
      <Toggle value="customer">고객사</Toggle>
      <Toggle value="product">제품</Toggle>
      <Toggle value="person">담당자</Toggle>
    </ToggleGroup>
  );
}`,several:`import { useState } from "react";
import { Toggle, ToggleGroup } from "./ui/toggle";

export function Several() {
  const [kinds, setKinds] = useState(["customer", "person"]);
  return (
    <ToggleGroup label="분류" multiple value={kinds} onValueChange={setKinds}>
      <Toggle value="customer">고객사</Toggle>
      <Toggle value="product">제품</Toggle>
      <Toggle value="person">담당자</Toggle>
      <Toggle value="term">용어</Toggle>
    </ToggleGroup>
  );
}`,pressed:`import { Toggle } from "./ui/toggle";

export function Pressed() {
  return <Toggle defaultPressed>안 읽은 항목만</Toggle>;
}`,tones:`import { Toggle } from "./ui/toggle";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline">안 읽은 항목만</Toggle>
      <Toggle tone="quiet">안 읽은 항목만</Toggle>
      <Toggle tone="plain">안 읽은 항목만</Toggle>
    </div>
  );
}`,"pressed-tones":`import { Toggle } from "./ui/toggle";

export function PressedTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle tone="outline" defaultPressed>
        안 읽은 항목만
      </Toggle>
      <Toggle tone="quiet" defaultPressed>
        안 읽은 항목만
      </Toggle>
      <Toggle tone="plain" defaultPressed>
        안 읽은 항목만
      </Toggle>
    </div>
  );
}`,"icon-only":`import { PinFilled } from "lucide-extended-react";
import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function IconOnly() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle
        tone="outline"
        label="고정"
        pressedIcon={<Icon icon={PinFilled} />}
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle tone="quiet" label="고정" pressedIcon={<Icon icon={PinFilled} />}>
        <Icon icon={Pin} />
      </Toggle>
      <Toggle tone="plain" label="고정" pressedIcon={<Icon icon={PinFilled} />}>
        <Icon icon={Pin} />
      </Toggle>
    </div>
  );
}`,"pressed-icons":`import { PinFilled } from "lucide-extended-react";
import { Pin } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function PressedIcons() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle
        tone="outline"
        label="고정"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="quiet"
        label="고정"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        tone="plain"
        label="고정"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
    </div>
  );
}`,"filled-when-on":`import {
  BellFilled,
  BookmarkFilled,
  PinFilled,
  StarFilled,
} from "lucide-extended-react";
import { Bell, Bookmark, Pin, Star } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function FilledWhenOn() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Toggle
        label="고정"
        pressedIcon={<Icon icon={PinFilled} />}
        defaultPressed
      >
        <Icon icon={Pin} />
      </Toggle>
      <Toggle
        label="즐겨찾기"
        pressedIcon={<Icon icon={StarFilled} />}
        defaultPressed
      >
        <Icon icon={Star} />
      </Toggle>
      <Toggle label="북마크" pressedIcon={<Icon icon={BookmarkFilled} />}>
        <Icon icon={Bookmark} />
      </Toggle>
      <Toggle label="알림" pressedIcon={<Icon icon={BellFilled} />}>
        <Icon icon={Bell} />
      </Toggle>
    </div>
  );
}`,joined:`import { Bold, Italic, Underline } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle, ToggleGroup } from "./ui/toggle";

export function Joined() {
  return (
    <ToggleGroup label="글자 서식" joined multiple defaultValue={["bold"]}>
      <Toggle value="bold" label="굵게" tone="plain" size="compact">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle value="italic" label="기울임꼴" tone="plain" size="compact">
        <Icon icon={Italic} />
      </Toggle>
      <Toggle value="underline" label="밑줄" tone="plain" size="compact">
        <Icon icon={Underline} />
      </Toggle>
    </ToggleGroup>
  );
}`,disabled:`import { Toggle } from "./ui/toggle";

export function Disabled() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Toggle disabled>안 읽은 항목만</Toggle>
      <Toggle disabled defaultPressed>
        안 읽은 항목만
      </Toggle>
    </div>
  );
}`,sizes:`import { StarFilled } from "lucide-extended-react";
import { Star } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle
        size="regular"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        즐겨찾기
      </Toggle>
      <Toggle
        size="small"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        즐겨찾기
      </Toggle>
      <Toggle
        size="compact"
        leading={<Icon icon={Star} />}
        pressedIcon={<Icon icon={StarFilled} />}
      >
        즐겨찾기
      </Toggle>
      <Toggle
        size="tiny"
        leading={<Icon icon={Star} size={14} />}
        pressedIcon={<Icon icon={StarFilled} size={14} />}
      >
        즐겨찾기
      </Toggle>
    </div>
  );
}`,"with-count":`import { Toggle } from "./ui/toggle";

export function WithCount() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" count={12} defaultPressed>
        내 담당
      </Toggle>
      <Toggle size="small" count={12} defaultPressed>
        내 담당
      </Toggle>
      <Toggle size="compact" count={12} defaultPressed>
        내 담당
      </Toggle>
      <Toggle size="tiny" count={12} defaultPressed>
        내 담당
      </Toggle>
    </div>
  );
}`,"icon-sizes":`import { Bold } from "lucide-react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function IconSizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Toggle size="regular" label="굵게" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="small" label="굵게" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="compact" label="굵게" tone="plain">
        <Icon icon={Bold} />
      </Toggle>
      <Toggle size="tiny" label="굵게" tone="plain">
        <Icon icon={Bold} size={14} />
      </Toggle>
    </div>
  );
}`,following:`import { BellFilled } from "lucide-extended-react";
import { Bell } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle } from "./ui/toggle";

export function Following() {
  const [followed, setFollowed] = useState(false);
  return (
    <Toggle
      pressed={followed}
      onPressedChange={setFollowed}
      leading={<Icon icon={Bell} />}
      pressedIcon={<Icon icon={BellFilled} />}
    >
      업데이트 알림 받기
    </Toggle>
  );
}`,"styled-sentence":`import { Bold, Italic, Strikethrough, Underline } from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import { Toggle, ToggleGroup } from "./ui/toggle";

export function StyledSentence() {
  const [styles, setStyles] = useState(["bold"]);
  const lines = [
    styles.includes("underline") && "underline",
    styles.includes("strike") && "line-through",
  ].filter(Boolean);
  return (
    <div
      style={{ display: "grid", gap: "var(--space-6)", justifyItems: "center" }}
    >
      <ToggleGroup
        label="글자 서식"
        joined
        multiple
        value={styles}
        onValueChange={setStyles}
      >
        <Toggle value="bold" label="굵게" tone="plain" size="compact">
          <Icon icon={Bold} />
        </Toggle>
        <Toggle value="italic" label="기울임꼴" tone="plain" size="compact">
          <Icon icon={Italic} />
        </Toggle>
        <Toggle value="underline" label="밑줄" tone="plain" size="compact">
          <Icon icon={Underline} />
        </Toggle>
        <Toggle value="strike" label="취소선" tone="plain" size="compact">
          <Icon icon={Strikethrough} />
        </Toggle>
      </ToggleGroup>
      <p
        style={{
          margin: 0,
          fontWeight: styles.includes("bold") ? 700 : undefined,
          fontStyle: styles.includes("italic") ? "italic" : undefined,
          textDecoration: lines.join(" ") || undefined,
        }}
      >
        선택한 서식이 이 문장에 바로 적용됩니다.
      </p>
    </div>
  );
}`}};export{e as default};