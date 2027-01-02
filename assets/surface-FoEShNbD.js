var e={texts:{basic:`基本用法`,basicNote:`建構自訂版面時，可用 Surface 提供符合主題的背景色與圓角。`,scroll:`可捲動內容`,body:`當天下午 1 點到 4 點在捷運站步行 5 分鐘的活動中心集合，請自備圍裙與毛巾。活動風雨無阻，若臨時無法出席，請提前一天通知主辦人。`,tones:`色調`,tonesNote:`內部放入 ScrollArea 時，上下邊緣的漸層遮罩會自動貼合 Surface 的背景色。`,outline:`加上外框`,radius:`圓角大小`,side:`局部主題模式`,sideNote:`加上 light 或 dark class 即可為單一區塊指定淺色或深色模式，從內部開啟的選單也會自動跟隨。`,party:`團隊搗麻糬聚會`,joined:`參加`,people:[`林佳穎`,`張哲維`,`鄭宇珊`],you:`你`,answer:`出席回覆`,yes:`參加`,maybe:`再看看`,no:`不克參加`,note:`留話給主辦人`,bring:`自備圍裙`,remind:`前一天提醒我`,rice:`餐點份數`,pin:`釘選`,send:`送出回覆`,more:`更多`,calendar:`加入行事曆`,copy:`複製邀請連結`,leave:`婉拒邀請`},code:{basic:`import { Surface } from "./ui/surface";

export function Basic() {
  return (
    <Surface outlined style={{ padding: "var(--space-12)", width: 360 }}>
      團隊搗麻糬聚會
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
          當天下午 1 點到 4 點在捷運站步行 5
          分鐘的活動中心集合，請自備圍裙與毛巾。活動風雨無阻，若臨時無法出席，請提前一天通知主辦人。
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
          團隊搗麻糬聚會
        </h4>
        <Badge tone="info">參加</Badge>
      </div>
      <AvatarGroup>
        <Avatar name="林佳穎" face="strawberry" size="small" />
        <Avatar name="張哲維" face="matcha" size="small" />
        <Avatar name="鄭宇珊" face="kinako" size="small" />
        <Avatar name="你" face="yuzu" size="small" />
      </AvatarGroup>
      <SegmentedControl
        shorten="auto"
        label="出席回覆"
        fill
        options={[
          { value: "yes", label: "參加", short: Check },
          { value: "maybe", label: "再看看", short: CircleQuestionMark },
          { value: "no", label: "不克參加", short: X },
        ]}
        value={answer}
        onValueChange={setAnswer}
      />
      <Input aria-label="留話給主辦人" placeholder="留話給主辦人" />
      <Slider label="餐點份數" defaultValue={6} max={10} />
      <FormControlLabel control={<Checkbox defaultChecked />}>
        自備圍裙
      </FormControlLabel>
      <FormControlLabel control={<Switch defaultChecked />} controlAtEnd>
        前一天提醒我
      </FormControlLabel>
      <div style={row}>
        <Toggle
          tone="outline"
          defaultPressed
          leading={<Icon icon={Pin} size={16} />}
          pressedIcon={<Icon icon={PinFilled} size={16} />}
        >
          釘選
        </Toggle>
        <Menu>
          <MenuTrigger
            render={
              <Button
                tone="secondary"
                trailing={<Icon icon={ChevronDown} size={16} />}
              >
                更多
              </Button>
            }
          />
          <MenuContent>
            <MenuItem>加入行事曆</MenuItem>
            <MenuItem>複製邀請連結</MenuItem>
            <MenuItem tone="danger">婉拒邀請</MenuItem>
          </MenuContent>
        </Menu>
        <Button tone="primary">送出回覆</Button>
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