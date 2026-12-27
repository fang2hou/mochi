import { FileText, Mic } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  Statement,
  StatementSource,
  ThreadPlace,
  TracedText,
} from "../../registry/ui/traced-text";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "根拠付きテキスト", zh: "溯源文本", en: "Traced text" },
  group: "agents",
  order: 37,
};

export const texts = defineTexts({
  ja: {
    sources: "文から根拠の箇所をたどる",
    sourcesNote: "文を押すと、元になった発言や記述まで線が伸びます。",
    assumed: "仮置きの文",
    assumedNote:
      "根拠のない文には印がつき、その内容で書いた理由を添えられます。",
    flag: "独自の目印をつける",
    change: "変更が波及する箇所",
    changeNote:
      "change には影響が及ぶすべての id を、起点となる箇所から順に渡します。",
    opening: "カフェは夏休みの2週間前にあたる6月3日に開店します。",
    seats: "客席は40席で、そのうち16席がテラス席です。",
    minutes: "現地打ち合わせ",
    minute: "12:40",
    openingBefore: "厨房機器が予定通り届けば、",
    openingWords: "夏休みの2週間前には開店できます",
    openingAfter: "が、それより前は難しいですね。",
    plan: "平面図",
    page: "2ページ",
    seatsBefore: "店内24席、",
    seatsWords: "テラス16席",
    seatsAfter: "で、すべて日よけの下に収まります。",
    hours: "営業時間は8時から18時までです。",
    hoursWhy:
      "営業時間についての言及がなかったため、既存店の時間を仮に入れています。",
    confirm: "確定する",
    permit: "テラス席の使用許可は10月まで有効です。",
    expired: "更新あり",
    permitWhy: "先週、新しい許可証が届いています。",
    start: "5月10日に工事を始めます。",
    kitchen: "5月24日に厨房機器が搬入されます。",
    open: "6月3日に開店します。",
    show: "影響範囲を見る",
    hide: "閉じる",
  },
  zh: {
    sources: "点击句子查看出处",
    sourcesNote: "点击正文中的句子，页边连线会指向它所依据的原文。",
    assumed: "无出处的假定",
    assumedNote: "没有原文依据的句子会标出，并附上这样写的理由。",
    flag: "自定义标记",
    change: "改动牵动的位置",
    changeNote: "把受影响各处的 id 传给 change，改动起点排在最前面。",
    opening: "咖啡馆定于 6 月 3 日开业，比端午假期早两周。",
    seats: "店内共可容纳 40 位客人，其中露台有 16 个座位。",
    minutes: "现场碰头会",
    minute: "12:40",
    openingBefore: "只要后厨设备按时进场，",
    openingWords: "就能在端午假期前两周开业",
    openingAfter: "，再早肯定来不及。",
    plan: "平面布置图",
    page: "第 2 页",
    seatsBefore: "室内 24 个座位，",
    seatsWords: "露台 16 个座位",
    seatsAfter: "，全部在遮阳棚下面。",
    hours: "营业时间为 8:00 至 18:00。",
    hoursWhy: "目前还没人提过营业时间，这里先沿用老店的时间。",
    confirm: "确认",
    permit: "露台外摆许可有效期至十月。",
    expired: "已过期",
    permitWhy: "上周已经拿到了新的外摆许可。",
    start: "5 月 10 日进场施工。",
    kitchen: "5 月 24 日后厨设备到场。",
    open: "6 月 3 日正式开业。",
    show: "查看联动影响",
    hide: "收起",
  },
  en: {
    sources: "Tracing sentences to sources",
    sourcesNote:
      "Select a sentence to trace a thread to the exact source wording.",
    assumed: "Assumptions",
    assumedNote:
      "Sentences without a source are flagged along with why they were included.",
    flag: "Custom status flags",
    change: "Showing what a change affects",
    changeNote:
      "Pass all affected IDs to change, starting with the place where the change begins.",
    opening: "The cafe opens June 3, two weeks before summer break.",
    seats: "It seats 40 guests, including 16 on the patio.",
    minutes: "Site meeting",
    minute: "12:40",
    openingBefore: "As long as the kitchen equipment arrives on time, ",
    openingWords: "we can open two weeks before summer break",
    openingAfter: ", no earlier.",
    plan: "Floor plan",
    page: "Page 2",
    seatsBefore: "24 seats indoors, ",
    seatsWords: "16 seats on the patio",
    seatsAfter: ", all covered by the awning.",
    hours: "We’re open from 8:00 AM to 6:00 PM.",
    hoursWhy: "No one mentioned hours yet, so these match your other cafe.",
    confirm: "Confirm",
    permit: "The patio permit runs through October.",
    expired: "Outdated",
    permitWhy: "An updated permit came in last week.",
    start: "Construction starts May 10.",
    kitchen: "The kitchen arrives May 24.",
    open: "We open June 3.",
    show: "Show affected dates",
    hide: "Hide",
  },
});

function Sources() {
  const t = useTexts(texts);
  return (
    <TracedText defaultOpen="opening" style={{ width: 480 }}>
      <p style={{ margin: 0 }}>
        <Statement id="opening">{t.opening}</Statement>{" "}
        <Statement id="seats">{t.seats}</Statement>
      </p>
      <StatementSource
        of="opening"
        icon={Mic}
        title={t.minutes}
        place={t.minute}
        before={t.openingBefore}
        words={t.openingWords}
        after={t.openingAfter}
      />
      <StatementSource
        of="seats"
        icon={FileText}
        title={t.plan}
        place={t.page}
        before={t.seatsBefore}
        words={t.seatsWords}
        after={t.seatsAfter}
      />
    </TracedText>
  );
}

function Assumed() {
  const t = useTexts(texts);
  const [confirmed, setConfirmed] = useState(false);
  const [open, setOpen] = useState<string>();
  return (
    <TracedText
      open={open ?? null}
      onOpenChange={setOpen}
      style={{ width: 480 }}
    >
      <Statement id="hours" certainty={confirmed ? "sourced" : "assumed"}>
        {t.hours}
      </Statement>
      <StatementSource of="hours" reason={t.hoursWhy}>
        {!confirmed && (
          <Button
            tone="primary"
            size="small"
            style={{ justifySelf: "start" }}
            onClick={() => {
              setConfirmed(true);
              setOpen(undefined);
            }}
          >
            {t.confirm}
          </Button>
        )}
      </StatementSource>
    </TracedText>
  );
}

function OwnMark() {
  const t = useTexts(texts);
  return (
    <TracedText style={{ width: 480 }}>
      <Statement id="permit" certainty="missing" flag={t.expired}>
        {t.permit}
      </Statement>
      <StatementSource of="permit" reason={t.permitWhy} />
    </TracedText>
  );
}

function Change() {
  const t = useTexts(texts);
  const [shown, setShown] = useState(true);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 480 }}>
      <Button
        tone="secondary"
        style={{ justifySelf: "start" }}
        onClick={() => setShown(!shown)}
      >
        {shown ? t.hide : t.show}
      </Button>
      <TracedText change={shown ? ["start", "kitchen", "open"] : undefined}>
        <div style={{ display: "grid", gap: "var(--space-6)" }}>
          <ThreadPlace id="start">{t.start}</ThreadPlace>
          <ThreadPlace id="kitchen">{t.kitchen}</ThreadPlace>
          <ThreadPlace id="open">{t.open}</ThreadPlace>
        </div>
      </TracedText>
    </div>
  );
}

export default function TracedTextDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.sources} note={t.sourcesNote} of={Sources} />
      <Example title={t.assumed} note={t.assumedNote} of={Assumed} />
      <Example title={t.flag} of={OwnMark} />
      <Example title={t.change} note={t.changeNote} of={Change} />
    </Examples>
  );
}
