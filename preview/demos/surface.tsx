import { PinFilled } from "lucide-extended-react";
import { ChevronDown, Pin } from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarGroup } from "../../registry/ui/avatar";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { Checkbox } from "../../registry/ui/checkbox";
import { FormControlLabel } from "../../registry/ui/form-control-label";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "../../registry/ui/menu";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Slider } from "../../registry/ui/slider";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { Surface } from "../../registry/ui/surface";
import { Switch } from "../../registry/ui/switch";
import { Toggle } from "../../registry/ui/toggle";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "サーフェス", zh: "表面", en: "Surface" },
  group: "layout",
  order: 1,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote: "背景色と角丸のトークンを備えた汎用コンテナです。",
    scroll: "内部スクロール",
    body: "会場は駅から歩いて5分の市民会館です。開始は13時、終了は16時を予定しています。持ち物はエプロンと手ぬぐいです。雨の場合も予定どおり行います。参加できなくなったときは、前日までに幹事へ知らせてください。",
    tones: "トーン",
    tonesNote: "中の ScrollArea のフェードも同じ色になります。",
    outline: "ボーダー付き",
    radius: "角丸",
    side: "部分的な外観の切り替え",
    sideNote:
      "light か dark のクラスを付けた要素の中だけが切り替わり、そこから開くメニューも同じ外観になります。",
    party: "年末の餅つき",
    joined: "参加",
    people: ["鈴木 健", "田中 葵", "高橋 蓮"],
    you: "あなた",
    answer: "参加の返事",
    yes: "行く",
    maybe: "未定",
    no: "行けない",
    note: "幹事への伝言",
    bring: "エプロンを持っていく",
    remind: "前日に知らせる",
    rice: "食べる個数",
    pin: "固定",
    send: "返事を送る",
    more: "その他",
    calendar: "予定表に追加",
    copy: "招待リンクをコピー",
    leave: "招待を断る",
  },
  zh: {
    basic: "基本用法",
    basicNote: "用统一的底色和圆角承载内容。",
    scroll: "内部滚动",
    body: "场地是离车站步行 5 分钟的市民中心。预计 13 点开始，16 点结束。请自带围裙和毛巾。下雨也照常举行。如果临时不能参加，请在前一天告诉组织者。",
    tones: "色调",
    tonesNote: "内部滚动区域的边缘渐隐与表面同色。",
    outline: "描边",
    radius: "圆角",
    side: "局部切换深浅模式",
    sideNote: "仅带类名的子树切换外观，从中弹出的菜单也继承该外观。",
    party: "年终捣年糕",
    joined: "参加",
    people: ["林晓雯", "陈志远", "周子涵"],
    you: "我",
    answer: "是否参加",
    yes: "参加",
    maybe: "待定",
    no: "不参加",
    note: "给组织者留言",
    bring: "自带围裙",
    remind: "提前一天提醒",
    rice: "想吃几个",
    pin: "置顶",
    send: "提交回复",
    more: "更多",
    calendar: "加入日历",
    copy: "复制邀请链接",
    leave: "谢绝邀请",
  },
  en: {
    basic: "Basic",
    basicNote:
      "A container with standard theme colors and corner radius for custom layouts.",
    scroll: "Scrollable content",
    body: "We’re meeting at the community center, a five-minute walk from the station, from 1:00 PM to 4:00 PM. Bring an apron and a towel. We’ll hold it rain or shine. If you can’t make it, let the host know the day before.",
    tones: "Tones",
    tonesNote:
      "A nested scroll area matches its edge fades to the surface color.",
    outline: "Outlined",
    radius: "Corners",
    side: "Scoped theme",
    sideNote:
      "Switches only the element with the class, and menus opened from it inherit the same light or dark mode.",
    party: "Year-end mochi making",
    joined: "Going",
    people: ["Emma Clark", "Noah Reed", "Mia Stone"],
    you: "You",
    answer: "Your response",
    yes: "Going",
    maybe: "Maybe",
    no: "Can’t go",
    note: "Note to the host",
    bring: "Bring an apron",
    remind: "Remind me the day before",
    rice: "Servings",
    pin: "Pin",
    send: "Send reply",
    more: "More",
    calendar: "Add to calendar",
    copy: "Copy invite link",
    leave: "Decline invitation",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Surface outlined style={{ padding: "var(--space-12)", width: 360 }}>
      {t.party}
    </Surface>
  );
}

const tile = {
  display: "grid",
  placeItems: "center",
  width: 180,
  height: 72,
  fontSize: "var(--text-sm)",
  fontWeight: 700,
} as const;

function Tones() {
  return (
    <Variants by="tone" wide>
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
    </Variants>
  );
}

function Outlined() {
  return (
    <Variants by="tone" wide>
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
    </Variants>
  );
}

function Corners() {
  return (
    <Variants by="radius" wide>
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
    </Variants>
  );
}

function Scrolling() {
  const t = useTexts(texts);
  return (
    <Surface tone="sunken" radius="card" style={{ width: 360 }}>
      <ScrollArea style={{ height: 120 }}>
        <p style={{ margin: 0, padding: "var(--space-8)", lineHeight: "24px" }}>
          {t.body}
        </p>
      </ScrollArea>
    </Surface>
  );
}

function Invitation() {
  const t = useTexts(texts);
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
            fontSize: "var(--text-xl)",
            lineHeight: "24px",
          }}
        >
          {t.party}
        </h4>
        <Badge tone="accent">{t.joined}</Badge>
      </div>
      <AvatarGroup>
        <Avatar name={t.people[0]} size="small" />
        <Avatar name={t.people[1]} size="small" />
        <Avatar name={t.people[2]} size="small" />
        <Avatar name={t.you} size="small" tone="accent">
          {t.you}
        </Avatar>
      </AvatarGroup>
      <SegmentedControl
        label={t.answer}
        fill
        options={[
          { value: "yes", label: t.yes },
          { value: "maybe", label: t.maybe },
          { value: "no", label: t.no },
        ]}
        value={answer}
        onValueChange={setAnswer}
      />
      <Input aria-label={t.note} placeholder={t.note} />
      <Slider label={t.rice} defaultValue={6} max={10} />
      <FormControlLabel control={<Checkbox defaultChecked />}>
        {t.bring}
      </FormControlLabel>
      <FormControlLabel control={<Switch defaultChecked />} controlAtEnd>
        {t.remind}
      </FormControlLabel>
      <div style={row}>
        <Toggle
          tone="outline"
          defaultPressed
          leading={<Icon icon={Pin} size={16} />}
          pressedIcon={<Icon icon={PinFilled} size={16} />}
        >
          {t.pin}
        </Toggle>
        <Menu>
          <MenuTrigger
            render={
              <Button
                tone="secondary"
                trailing={<Icon icon={ChevronDown} size={16} />}
              >
                {t.more}
              </Button>
            }
          />
          <MenuContent>
            <MenuItem>{t.calendar}</MenuItem>
            <MenuItem>{t.copy}</MenuItem>
            <MenuItem tone="danger">{t.leave}</MenuItem>
          </MenuContent>
        </Menu>
        <Button tone="primary">{t.send}</Button>
      </div>
    </>
  );
}

function TwoSides() {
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
}

export default function SurfaceDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.tones} of={Tones} />
      <Example title={t.outline} of={Outlined} />
      <Example title={t.radius} of={Corners} />
      <Example title={t.scroll} note={t.tonesNote} of={Scrolling} />
      <Example title={t.side} note={t.sideNote} of={TwoSides} />
    </Examples>
  );
}
