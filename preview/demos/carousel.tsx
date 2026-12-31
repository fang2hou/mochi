import { useState } from "react";
import { Avatar } from "../../registry/ui/avatar";
import { Button } from "../../registry/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselCount,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselThumbs,
} from "../../registry/ui/carousel";
import { Surface } from "../../registry/ui/surface";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "カルーセル", zh: "轮播", en: "Carousel" },
  group: "layout",
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    sizes: "サイズ",
    sizesNote:
      "itemWidth で最小幅を指定すると収まる数だけ並び、peek で次のアイテムの見え幅を調整します。",
    count: "件数表示",
    countNote:
      "アイテムが多くドットが収まらない場合は、CarouselCount で現在位置を数値で示せます。",
    controlled: "外部からの制御",
    controlledNote:
      "index と onIndexChange を使ってサムネイルやタブと連動できます。",
    single: "1件ずつ表示",
    singleNote: "peek={0} にすると、1つのアイテムが横幅いっぱいに広がります。",
    few: "すべて収まる場合",
    fewNote:
      "スクロールの必要がないときは、前後のボタンとドットが自動で隠れます。",
    label: "会議室",
    rooms: ["けやき", "さくら", "かえで", "ひのき", "あおば", "みずほ"],
    floors: ["2階", "2階", "3階", "3階", "5階", "6階"],
    steps: ["ワークスペースを作成", "メンバーを招待", "最初の週の予定を登録"],
    stepTexts: [
      "チームでわかりやすい名前をつけます。",
      "招待リンクを送るか、メールアドレスで追加します。",
      "決まっている定例や打ち合わせをカレンダーに入れます。",
    ],
    stepsLabel: "はじめに",
    quotes: [
      "週次レポートの作成が10分で終わるようになりました。",
      "誰が担当しているか一目でわかります。",
      "ファイルを何度も送り合う手間がなくなりました。",
    ],
    people: ["佐藤 美咲", "高橋 健太", "山本 彩"] as [string, string, string],
    teams: ["業務推進部 マネージャー", "サポートリーダー", "デザイナー"],
    quotesLabel: "導入の声",
    thumbs: "サムネイル",
    gallery: "リネンシャツ",
    views: ["正面", "襟元", "袖口", "裾"],
  },
  zh: {
    basic: "基本用法",
    sizes: "尺寸",
    sizesNote:
      "itemWidth 设定单项的最小宽度以在容器内并排容纳多项，peek 控制下一项露出的宽度。",
    count: "显示计数",
    countNote:
      "项目较多不适合用圆点时，可用 CarouselCount 以数字展示当前位置。",
    controlled: "受控模式",
    controlledNote: "通过 index 和 onIndexChange 可与缩略图或标签页联动。",
    single: "单屏展示",
    singleNote: "将 peek={0} 设为零时，单个项目会占满整个容器宽度。",
    few: "无需滚动时",
    fewNote: "当所有项目都能完整放下时，翻页按钮与圆点会自动隐藏。",
    label: "会议室",
    rooms: ["听涛", "栖霞", "云杉", "竹林", "望江", "晴岚"],
    floors: ["2 层", "2 层", "3 层", "3 层", "5 层", "6 层"],
    steps: ["创建工作区", "邀请团队成员", "安排首周日程"],
    stepTexts: [
      "取一个团队成员都能认出的名称。",
      "发送邀请链接，或通过邮箱添加同事。",
      "把已经排好的例会填进日历。",
    ],
    stepsLabel: "快速上手",
    quotes: [
      "现在写周报只要十分钟。",
      "谁在值班一目了然。",
      "再也不用把文件来回发了。",
    ],
    people: ["林舒", "陈远", "周嘉宁"] as [string, string, string],
    teams: ["运营负责人", "客服主管", "设计师"],
    quotesLabel: "用户评价",
    thumbs: "缩略图",
    gallery: "亚麻衬衫",
    views: ["正面", "领口", "袖口", "下摆"],
  },
  en: {
    basic: "Basic",
    sizes: "Sizes",
    sizesNote:
      "itemWidth sets the minimum width of each item so as many fit side by side as space allows, and peek controls how much of the next item shows.",
    count: "With a counter",
    countNote:
      "CarouselCount displays the current position as numbers when there are too many items for dots.",
    controlled: "Controlled",
    controlledNote:
      "Use index and onIndexChange to sync the carousel with thumbnails or tabs.",
    single: "One at a time",
    singleNote:
      "With peek={0}, each item spans the full width of the container.",
    few: "When all items fit",
    fewNote:
      "Navigation buttons and dots hide automatically when there’s nothing left to scroll.",
    label: "Meeting rooms",
    rooms: ["Harbor", "Maple", "Atlas", "Studio", "Garden", "Loft"],
    floors: [
      "2nd floor",
      "2nd floor",
      "3rd floor",
      "3rd floor",
      "5th floor",
      "6th floor",
    ],
    steps: ["Create your workspace", "Invite your team", "Plan the first week"],
    stepTexts: [
      "Give it a name people will recognize.",
      "Send an invite link, or add colleagues by email.",
      "Add the meetings you already have on the calendar.",
    ],
    stepsLabel: "Getting started",
    quotes: [
      "The weekly report now takes ten minutes.",
      "Everyone can see who’s on duty.",
      "We stopped sending files back and forth.",
    ],
    people: ["Emma Clark", "Daniel Reed", "Olivia Hughes"] as [
      string,
      string,
      string,
    ],
    teams: ["Head of Operations", "Support Lead", "Product Designer"],
    quotesLabel: "Customer stories",
    thumbs: "Thumbnails",
    gallery: "Linen shirt",
    views: ["Front", "Collar", "Cuff", "Hem"],
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Carousel label={t.label} itemWidth={200}>
      <CarouselContent>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>
              {t.rooms[0]}
            </strong>
            <p style={{ margin: "56px 0 0" }}>{t.floors[0]}</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>
              {t.rooms[1]}
            </strong>
            <p style={{ margin: "56px 0 0" }}>{t.floors[1]}</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>
              {t.rooms[2]}
            </strong>
            <p style={{ margin: "56px 0 0" }}>{t.floors[2]}</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>
              {t.rooms[3]}
            </strong>
            <p style={{ margin: "56px 0 0" }}>{t.floors[3]}</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>
              {t.rooms[4]}
            </strong>
            <p style={{ margin: "56px 0 0" }}>{t.floors[4]}</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>
              {t.rooms[5]}
            </strong>
            <p style={{ margin: "56px 0 0" }}>{t.floors[5]}</p>
          </Surface>
        </CarouselItem>
      </CarouselContent>
      <CarouselControls />
    </Carousel>
  );
}

function ItemWidth() {
  const t = useTexts(texts);
  return (
    <Carousel label={t.label} itemWidth={120} gap={8} peek={48}>
      <CarouselContent>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>{t.rooms[0]}</strong>
            <p style={{ margin: 0 }}>{t.floors[0]}</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>{t.rooms[1]}</strong>
            <p style={{ margin: 0 }}>{t.floors[1]}</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>{t.rooms[2]}</strong>
            <p style={{ margin: 0 }}>{t.floors[2]}</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>{t.rooms[3]}</strong>
            <p style={{ margin: 0 }}>{t.floors[3]}</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>{t.rooms[4]}</strong>
            <p style={{ margin: 0 }}>{t.floors[4]}</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="control" style={{ padding: 14 }}>
            <strong>{t.rooms[5]}</strong>
            <p style={{ margin: 0 }}>{t.floors[5]}</p>
          </Surface>
        </CarouselItem>
      </CarouselContent>
      <CarouselControls />
    </Carousel>
  );
}

function OneAtATime() {
  const t = useTexts(texts);
  return (
    <Carousel label={t.quotesLabel} peek={0} style={{ width: 440 }}>
      <CarouselContent>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
            <p
              style={{
                minHeight: 56,
                margin: "0 0 20px",
                fontSize: "var(--text-subtitle)",
                lineHeight: "var(--leading-title)",
              }}
            >
              {t.quotes[0]}
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-5)",
              }}
            >
              <Avatar name={t.people[0]} face="sakura" />
              {t.teams[0]}
            </div>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
            <p
              style={{
                minHeight: 56,
                margin: "0 0 20px",
                fontSize: "var(--text-subtitle)",
                lineHeight: "var(--leading-title)",
              }}
            >
              {t.quotes[1]}
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-5)",
              }}
            >
              <Avatar name={t.people[1]} face="matcha" />
              {t.teams[1]}
            </div>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
            <p
              style={{
                minHeight: 56,
                margin: "0 0 20px",
                fontSize: "var(--text-subtitle)",
                lineHeight: "var(--leading-title)",
              }}
            >
              {t.quotes[2]}
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-5)",
              }}
            >
              <Avatar name={t.people[2]} face="mandarin" />
              {t.teams[2]}
            </div>
          </Surface>
        </CarouselItem>
      </CarouselContent>
      <CarouselControls />
    </Carousel>
  );
}

function WithCount() {
  const t = useTexts(texts);
  return (
    <Carousel label={t.label} itemWidth={200}>
      <CarouselContent>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>
              {t.rooms[0]}
            </strong>
            <p style={{ margin: "56px 0 0" }}>{t.floors[0]}</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>
              {t.rooms[1]}
            </strong>
            <p style={{ margin: "56px 0 0" }}>{t.floors[1]}</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>
              {t.rooms[2]}
            </strong>
            <p style={{ margin: "56px 0 0" }}>{t.floors[2]}</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>
              {t.rooms[3]}
            </strong>
            <p style={{ margin: "56px 0 0" }}>{t.floors[3]}</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>
              {t.rooms[4]}
            </strong>
            <p style={{ margin: "56px 0 0" }}>{t.floors[4]}</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong style={{ fontSize: "var(--text-heading)" }}>
              {t.rooms[5]}
            </strong>
            <p style={{ margin: "56px 0 0" }}>{t.floors[5]}</p>
          </Surface>
        </CarouselItem>
      </CarouselContent>
      <CarouselControls style={{ justifyContent: "flex-end" }}>
        <CarouselCount style={{ marginInlineEnd: "auto" }} />
        <CarouselPrevious />
        <CarouselNext />
      </CarouselControls>
    </Carousel>
  );
}

function Controlled() {
  const t = useTexts(texts);
  const [step, setStep] = useState(0);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 440 }}>
      <div style={{ display: "flex", gap: "var(--group-gap)" }}>
        <Button
          size="small"
          tone={step === 0 ? "secondary" : "ghost"}
          aria-pressed={step === 0}
          onClick={() => setStep(0)}
        >
          1
        </Button>
        <Button
          size="small"
          tone={step === 1 ? "secondary" : "ghost"}
          aria-pressed={step === 1}
          onClick={() => setStep(1)}
        >
          2
        </Button>
        <Button
          size="small"
          tone={step === 2 ? "secondary" : "ghost"}
          aria-pressed={step === 2}
          onClick={() => setStep(2)}
        >
          3
        </Button>
      </div>
      <Carousel
        label={t.stepsLabel}
        peek={0}
        index={step}
        onIndexChange={setStep}
      >
        <CarouselContent>
          <CarouselItem>
            <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
              <strong style={{ fontSize: "var(--text-heading)" }}>
                {t.steps[0]}
              </strong>
              <p style={{ margin: "var(--space-4) 0 0" }}>{t.stepTexts[0]}</p>
            </Surface>
          </CarouselItem>
          <CarouselItem>
            <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
              <strong style={{ fontSize: "var(--text-heading)" }}>
                {t.steps[1]}
              </strong>
              <p style={{ margin: "var(--space-4) 0 0" }}>{t.stepTexts[1]}</p>
            </Surface>
          </CarouselItem>
          <CarouselItem>
            <Surface tone="subtle" radius="section" style={{ padding: 24 }}>
              <strong style={{ fontSize: "var(--text-heading)" }}>
                {t.steps[2]}
              </strong>
              <p style={{ margin: "var(--space-4) 0 0" }}>{t.stepTexts[2]}</p>
            </Surface>
          </CarouselItem>
        </CarouselContent>
      </Carousel>
    </div>
  );
}

function AllFit() {
  const t = useTexts(texts);
  return (
    <Carousel label={t.label} itemWidth={140}>
      <CarouselContent>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong>{t.rooms[0]}</strong>
            <p style={{ margin: 0 }}>{t.floors[0]}</p>
          </Surface>
        </CarouselItem>
        <CarouselItem>
          <Surface tone="subtle" radius="section" style={{ padding: 20 }}>
            <strong>{t.rooms[1]}</strong>
            <p style={{ margin: 0 }}>{t.floors[1]}</p>
          </Surface>
        </CarouselItem>
      </CarouselContent>
      <CarouselControls />
    </Carousel>
  );
}

function Shirt({ part }: { readonly part: string }) {
  return (
    <svg viewBox={part} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="200" height="160" fill="var(--color-subtle)" />
      <path
        fill="#a9b9a0"
        d="M82 30 58 42 36 74l20 14 8-10v58h72V78l8 10 20-14-22-32-24-12c-4 8-10 12-18 12s-14-4-18-12Z"
      />
      <path
        fill="none"
        stroke="#00000038"
        strokeWidth="2"
        strokeLinecap="round"
        d="M100 42v94M82 30l18 26 18-26M64 78l2-14M136 78l-2-14"
      />
    </svg>
  );
}

function Gallery() {
  const t = useTexts(texts);
  const whole = "0 0 200 160";
  const collar = "70 20 60 48";
  const cuff = "30 52 50 40";
  const hem = "70 100 60 48";
  const picture = {
    display: "grid",
    aspectRatio: "5 / 4",
    borderRadius: "var(--surface-radius-control)",
    overflow: "hidden",
  };
  return (
    <Carousel label={t.gallery} peek={0} style={{ width: 340 }}>
      <CarouselContent>
        <CarouselItem>
          <div role="img" aria-label={t.views[0]} style={picture}>
            <Shirt part={whole} />
          </div>
        </CarouselItem>
        <CarouselItem>
          <div role="img" aria-label={t.views[1]} style={picture}>
            <Shirt part={collar} />
          </div>
        </CarouselItem>
        <CarouselItem>
          <div role="img" aria-label={t.views[2]} style={picture}>
            <Shirt part={cuff} />
          </div>
        </CarouselItem>
        <CarouselItem>
          <div role="img" aria-label={t.views[3]} style={picture}>
            <Shirt part={hem} />
          </div>
        </CarouselItem>
      </CarouselContent>
      <CarouselThumbs>
        <Shirt part={whole} />
        <Shirt part={collar} />
        <Shirt part={cuff} />
        <Shirt part={hem} />
      </CarouselThumbs>
    </Carousel>
  );
}

export default function CarouselDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.sizes} note={t.sizesNote} of={ItemWidth} />
      <Example title={t.single} note={t.singleNote} of={OneAtATime} />
      <Example title={t.count} note={t.countNote} of={WithCount} />
      <Example title={t.controlled} note={t.controlledNote} of={Controlled} />
      <Example title={t.few} note={t.fewNote} of={AllFit} />
      <Example title={t.thumbs} of={Gallery} />
    </Examples>
  );
}
