var e={texts:{basic:`기본`,basicNote:`커스텀 레이아웃에 테마 배경과 둥근 모서리를 적용할 때 Surface를 사용합니다.`,scroll:`스크롤 영역 결합`,body:`역에서 도보 5분 거리에 있는 구민회관에서 오후 1시부터 4시까지 모입니다. 앞치마와 수건을 챙겨 오세요. 비가 와도 예정대로 진행하며, 참석이 어려우면 전날까지 주최자에게 알려 주세요.`,tones:`톤`,tonesNote:`안에 ScrollArea를 넣으면 상하단 페이드 마스크가 서피스 배경색에 자동으로 맞춰집니다.`,outline:`테두리 표시`,radius:`모서리 둥글기`,side:`영역별 테마 분리`,sideNote:`light나 dark 클래스를 지정하면 해당 서피스에만 테마를 따로 적용할 수 있으며, 안에서 여는 메뉴도 같은 테마를 따릅니다.`,party:`팀 떡메치기 모임`,joined:`참석`,people:[`김서연`,`박지훈`,`이수빈`],you:`나`,answer:`참석 여부`,yes:`참석`,maybe:`미정`,no:`불참`,note:`주최자에게 남길 메모`,bring:`앞치마 챙기기`,remind:`하루 전에 알림 받기`,rice:`인분`,pin:`고정`,send:`답변 보내기`,more:`더보기`,calendar:`캘린더에 추가`,copy:`초대 링크 복사`,leave:`초대 거절`},code:{basic:`import { Surface } from "./ui/surface";

export function Basic() {
  return (
    <Surface outlined style={{ padding: "var(--space-12)", width: 360 }}>
      팀 떡메치기 모임
    </Surface>
  );
}`,tones:`import { Surface } from "./ui/surface";

const tile = {
  display: "grid",
  placeItems: "center",
  width: 180,
  height: 72,
  fontSize: "var(--text-note)",
  fontWeight: 700,
} as const;

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Surface tone="surface" radius="control" style={tile}>
        surface
      </Surface>
      <Surface tone="subtle" radius="control" style={tile}>
        subtle
      </Surface>
      <Surface tone="sunken" radius="control" style={tile}>
        sunken
      </Surface>
      <Surface tone="accent" radius="control" style={tile}>
        accent
      </Surface>
      <Surface tone="ai" radius="control" style={tile}>
        ai
      </Surface>
      <Surface tone="success" radius="control" style={tile}>
        success
      </Surface>
      <Surface tone="warning" radius="control" style={tile}>
        warning
      </Surface>
      <Surface tone="danger" radius="control" style={tile}>
        danger
      </Surface>
    </div>
  );
}`,outlined:`import { Surface } from "./ui/surface";

const tile = {
  display: "grid",
  placeItems: "center",
  width: 180,
  height: 72,
  fontSize: "var(--text-note)",
  fontWeight: 700,
} as const;

export function Outlined() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Surface tone="surface" radius="control" outlined style={tile}>
        surface
      </Surface>
      <Surface tone="subtle" radius="control" outlined style={tile}>
        subtle
      </Surface>
      <Surface tone="sunken" radius="control" outlined style={tile}>
        sunken
      </Surface>
      <Surface tone="accent" radius="control" outlined style={tile}>
        accent
      </Surface>
      <Surface tone="ai" radius="control" outlined style={tile}>
        ai
      </Surface>
      <Surface tone="success" radius="control" outlined style={tile}>
        success
      </Surface>
      <Surface tone="warning" radius="control" outlined style={tile}>
        warning
      </Surface>
      <Surface tone="danger" radius="control" outlined style={tile}>
        danger
      </Surface>
    </div>
  );
}`,corners:`import { Surface } from "./ui/surface";

const tile = {
  display: "grid",
  placeItems: "center",
  width: 180,
  height: 72,
  fontSize: "var(--text-note)",
  fontWeight: 700,
} as const;

export function Corners() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Surface radius="control" outlined style={{ ...tile, height: 120 }}>
        control
      </Surface>
      <Surface radius="section" outlined style={{ ...tile, height: 120 }}>
        section
      </Surface>
      <Surface radius="card" outlined style={{ ...tile, height: 120 }}>
        card
      </Surface>
      <Surface radius="dialog" outlined style={{ ...tile, height: 120 }}>
        dialog
      </Surface>
      <Surface radius="sheet" outlined style={{ ...tile, height: 120 }}>
        sheet
      </Surface>
    </div>
  );
}`,scrolling:`import { ScrollArea } from "./ui/scroll-area";
import { Surface } from "./ui/surface";

export function Scrolling() {
  return (
    <Surface tone="sunken" radius="card" style={{ width: 360 }}>
      <ScrollArea style={{ height: 120 }}>
        <p
          style={{
            margin: 0,
            padding: "var(--space-8)",
            lineHeight: "var(--leading-heading)",
          }}
        >
          역에서 도보 5분 거리에 있는 구민회관에서 오후 1시부터 4시까지
          모입니다. 앞치마와 수건을 챙겨 오세요. 비가 와도 예정대로 진행하며,
          참석이 어려우면 전날까지 주최자에게 알려 주세요.
        </p>
      </ScrollArea>
    </Surface>
  );
}`,"two-sides":`import { PinFilled } from "lucide-extended-react";
import { Check, ChevronDown, CircleQuestionMark, Pin, X } from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarGroup } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import { SegmentedControl } from "./ui/segmented-control";
import { Slider } from "./ui/slider";
import { Surface } from "./ui/surface";
import { Switch } from "./ui/switch";
import { Toggle } from "./ui/toggle";

function Invitation() {
  const [answer, setAnswer] = useState("yes");
  const row = {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "var(--space-4)",
  } as const;
  return (
    <>
      <div style={row}>
        <h4
          style={{
            margin: 0,
            color: "var(--color-text-strong)",
            fontSize: "var(--text-lead)",
            lineHeight: "var(--leading-heading)",
          }}
        >
          팀 떡메치기 모임
        </h4>
        <Badge tone="info">참석</Badge>
      </div>
      <AvatarGroup>
        <Avatar name="김서연" face="strawberry" size="small" />
        <Avatar name="박지훈" face="matcha" size="small" />
        <Avatar name="이수빈" face="kinako" size="small" />
        <Avatar name="나" face="yuzu" size="small" />
      </AvatarGroup>
      <SegmentedControl
        shorten="auto"
        label="참석 여부"
        fill
        options={[
          { value: "yes", label: "참석", short: Check },
          { value: "maybe", label: "미정", short: CircleQuestionMark },
          { value: "no", label: "불참", short: X },
        ]}
        value={answer}
        onValueChange={setAnswer}
      />
      <Input
        aria-label="주최자에게 남길 메모"
        placeholder="주최자에게 남길 메모"
      />
      <Slider label="인분" defaultValue={6} max={10} />
      <FormControlLabel control={<Checkbox defaultChecked />}>
        앞치마 챙기기
      </FormControlLabel>
      <FormControlLabel control={<Switch defaultChecked />} controlAtEnd>
        하루 전에 알림 받기
      </FormControlLabel>
      <div style={row}>
        <Toggle
          tone="outline"
          defaultPressed
          leading={<Icon icon={Pin} size={16} />}
          pressedIcon={<Icon icon={PinFilled} size={16} />}
        >
          고정
        </Toggle>
        <Menu>
          <MenuTrigger
            render={
              <Button
                tone="secondary"
                trailing={<Icon icon={ChevronDown} size={16} />}
              >
                더보기
              </Button>
            }
          />
          <MenuContent>
            <MenuItem>캘린더에 추가</MenuItem>
            <MenuItem>초대 링크 복사</MenuItem>
            <MenuItem tone="danger">초대 거절</MenuItem>
          </MenuContent>
        </Menu>
        <Button tone="primary">답변 보내기</Button>
      </div>
    </>
  );
}

export function TwoSides() {
  const side = {
    padding: "var(--space-10)",
    borderRadius: "var(--surface-radius-dialog)",
    background: "var(--color-desk)",
  } as const;
  const card = {
    display: "flex",
    flexDirection: "column",
    gap: "var(--space-8)",
    padding: "var(--space-12)",
  } as const;
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <div className="light" style={side}>
        <Surface tone="surface" style={card}>
          <Invitation />
        </Surface>
      </div>
      <div className="dark" style={side}>
        <Surface tone="accent" style={card}>
          <Invitation />
        </Surface>
      </div>
    </div>
  );
}`}};export{e as default};