import { FileText, Mail, Maximize2, Mic } from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "../../registry/ui/button";
import {
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../registry/ui/dialog";
import { Icon } from "../../registry/ui/icon";
import { Prose } from "../../registry/ui/prose";
import {
  EvidenceHighlight,
  SourceQuote,
  Statement,
  StatementSource,
  ChangeAnchor,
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
  title: {
    ja: "根拠付きテキスト",
    zh: "带出处的文本",
    en: "Text with sources",
  },
  group: "evidence",
};

export const texts = defineTexts({
  ja: {
    sources: "文のすぐ下に開く出典",
    sourcesNote: "文を押すと、根拠になった箇所の原文がすぐ下に開きます。",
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
      "営業時間の指定がなかったため、もう一店舗の時間をそのまま入れています。",
    permit: "テラス席の使用許可は10月まで有効です。",
    expired: "更新あり",
    permitWhy: "先週、新しい許可証が届いています。",
    start: "5月10日に工事を始めます。",
    kitchen: "5月24日に厨房機器が搬入されます。",
    open: "6月3日に開店します。",
    show: "影響範囲を見る",
    hide: "閉じる",
    several: "複数の出典と共通の引用",
    severalNote:
      "`of`に複数の文を指定でき、1つの`StatementSource`に複数の`SourceQuote`を並べられます。",
    whole: "出典の全文",
    wholeNote: "`action`に独自のボタンを渡すと、出典の該当箇所を直接開けます。",
    buildBefore: "内装工事は",
    buildStart: "5月10日に始まり",
    buildBetween: "、厨房機器は",
    buildDelivery: "5月24日に届きます",
    buildAfter: "。",
    startBefore: "許可が下りたので、",
    startWords: "5月10日から工事に入ります",
    startAfter: "。",
    deliveryBefore: "機器一式は",
    deliveryWords: "5月24日に搬入",
    deliveryAfter: "予定で、8時から12時の間にお伺いします。",
    terraceBefore: "全40席のうち",
    terraceWords: "16席はテラス席",
    terraceAfter: "です。",
    awningBefore: "雨の日もそのまま使えるのは、",
    awningWords: "全席にひさしがかかっている",
    awningAfter: "ためです。",
    plannedBefore: "店内24席、",
    plannedSeats: "テラス16席",
    plannedBetween: "（",
    plannedAwning: "全席ひさしあり",
    plannedAfter: "）",
    manager: "現場監督",
    mail: "厨房機器の搬入について",
    mailPlace: "5月6日",
    openSource: "出典全体をこの箇所で開く",
    otherHours: "7時から17時に変える",
    hoursSet: "営業時間は7時から17時までです。",
  },
  zh: {
    sources: "就地查看出处",
    sourcesNote: "点击任意一句，紧挨着下方就会展开它所依据的原文。",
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
    hours: "门店每天 8 点到 18 点营业。",
    hoursWhy: "大家还没定下营业时间，我先借用了另一家店的时段。",
    permit: "露台外摆许可有效期至十月。",
    expired: "已过期",
    permitWhy: "上周已经拿到了新的外摆许可。",
    start: "5 月 10 日进场施工。",
    kitchen: "5 月 24 日后厨设备到场。",
    open: "6 月 3 日正式开业。",
    show: "查看联动影响",
    hide: "收起",
    several: "多处出处与共用引文",
    severalNote:
      "同一处引文可以在 `of` 中关联多句话，一个 `StatementSource` 里也可以放进多个 `SourceQuote`。",
    whole: "完整原文",
    wholeNote: "通过 `action` 传入自定义按钮，就能直接打开原文对应的位置。",
    buildBefore: "室内装修将于 ",
    buildStart: "5 月 10 日开工",
    buildBetween: "，厨房设备将于 ",
    buildDelivery: "5 月 24 日进场",
    buildAfter: "。",
    startBefore: "施工许可已经批下来了，我们 ",
    startWords: "5 月 10 日进场开工",
    startAfter: "。",
    deliveryBefore: "整套设备定于 ",
    deliveryWords: "5 月 24 日送达",
    deliveryAfter: "，预计在上午 8 点至 12 点之间到货。",
    terraceBefore: "全场 40 个座位中，",
    terraceWords: "有 16 个在露台",
    terraceAfter: "。",
    awningBefore: "下雨天也照常能坐，因为",
    awningWords: "这些位置全在遮阳篷下",
    awningAfter: "。",
    plannedBefore: "室内 24 座，",
    plannedSeats: "露台 16 座",
    plannedBetween: "，",
    plannedAwning: "均由遮阳篷覆盖",
    plannedAfter: "。",
    manager: "现场负责人",
    mail: "厨房设备送货安排",
    mailPlace: "5 月 6 日",
    openSource: "在完整原文中打开此处",
    otherHours: "改成 7 点到 17 点",
    hoursSet: "门店每天 7 点到 17 点营业。",
  },
  en: {
    sources: "Sources in place",
    sourcesNote:
      "Select a sentence to see the exact source passage directly below it.",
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
    hours: "The café is open from 8\u00a0a.m. to 6\u00a0p.m.",
    hoursWhy:
      "No one specified the hours yet, so I used the other café’s schedule.",
    permit: "The patio permit runs through October.",
    expired: "Outdated",
    permitWhy: "An updated permit came in last week.",
    start: "Construction starts May 10.",
    kitchen: "The kitchen arrives May 24.",
    open: "We open June 3.",
    show: "Show affected dates",
    hide: "Hide",
    several: "Multiple sources and shared passages",
    severalNote:
      "A source can name several sentences in `of`, and several `SourceQuote` items can stand inside one `StatementSource`.",
    whole: "Full source",
    wholeNote:
      "Pass your own button to `action` to open the source right at that passage.",
    buildBefore: "Interior work ",
    buildStart: "begins on May 10",
    buildBetween: " and the kitchen ",
    buildDelivery: "arrives on May 24",
    buildAfter: ".",
    startBefore: "The permits are through, so we ",
    startWords: "start work on May 10",
    startAfter: ".",
    deliveryBefore: "We’ll have the equipment ",
    deliveryWords: "delivered on May 24",
    deliveryAfter: ", between 8 a.m. and noon.",
    terraceBefore: "Of the 40 seats, ",
    terraceWords: "16 are on the terrace",
    terraceAfter: ".",
    awningBefore: "They stay usable in the rain because ",
    awningWords: "all of them sit under the awning",
    awningAfter: ".",
    plannedBefore: "24 seats indoors, ",
    plannedSeats: "16 on the terrace",
    plannedBetween: ", ",
    plannedAwning: "all covered by the awning",
    plannedAfter: ".",
    manager: "Site manager",
    mail: "Kitchen delivery",
    mailPlace: "May 6",
    openSource: "Open in full source",
    otherHours: "Use 7 a.m. to 5 p.m. instead",
    hoursSet: "The café is open from 7\u00a0a.m. to 5\u00a0p.m.",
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
        place={[t.manager, t.minute]}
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

function Several() {
  const t = useTexts(texts);
  return (
    <TracedText defaultOpen="build" style={{ width: 480 }}>
      <p style={{ margin: 0 }}>
        <Statement id="build">
          {t.buildBefore}
          <EvidenceHighlight style={{ whiteSpace: "nowrap" }}>
            {t.buildStart}
          </EvidenceHighlight>
          {t.buildBetween}
          <EvidenceHighlight style={{ whiteSpace: "nowrap" }}>
            {t.buildDelivery}
          </EvidenceHighlight>
          {t.buildAfter}
        </Statement>{" "}
        <Statement id="terrace">
          {t.terraceBefore}
          <EvidenceHighlight style={{ whiteSpace: "nowrap" }}>
            {t.terraceWords}
          </EvidenceHighlight>
          {t.terraceAfter}
        </Statement>{" "}
        <Statement id="awning">
          {t.awningBefore}
          <EvidenceHighlight>{t.awningWords}</EvidenceHighlight>
          {t.awningAfter}
        </Statement>
      </p>
      <StatementSource of="build">
        <SourceQuote
          icon={Mic}
          title={t.minutes}
          place={[t.manager, "03:15"]}
          before={t.startBefore}
          words={t.startWords}
          after={t.startAfter}
        />
        <SourceQuote
          icon={Mail}
          title={t.mail}
          place={t.mailPlace}
          before={t.deliveryBefore}
          words={t.deliveryWords}
          after={t.deliveryAfter}
        />
      </StatementSource>
      <StatementSource of={["terrace", "awning"]}>
        <SourceQuote icon={FileText} title={t.plan} place={t.page}>
          {t.plannedBefore}
          <EvidenceHighlight of="terrace">{t.plannedSeats}</EvidenceHighlight>
          {t.plannedBetween}
          <EvidenceHighlight of="awning">{t.plannedAwning}</EvidenceHighlight>
          {t.plannedAfter}
        </SourceQuote>
      </StatementSource>
    </TracedText>
  );
}

function WholeSource() {
  const t = useTexts(texts);
  const [isShown, setShown] = useState(false);
  return (
    <>
      <TracedText style={{ width: 480 }}>
        <Statement id="opening">{t.opening}</Statement>
        <StatementSource
          of="opening"
          icon={Mic}
          title={t.minutes}
          place={[t.manager, t.minute]}
          before={t.openingBefore}
          words={t.openingWords}
          after={t.openingAfter}
          action={
            <IconButton
              label={t.openSource}
              size="compact"
              onClick={() => setShown(true)}
            >
              <Icon icon={Maximize2} size={14} />
            </IconButton>
          }
        />
      </TracedText>
      <Dialog open={isShown} onOpenChange={setShown}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.minutes}</DialogTitle>
            <DialogCloseButton />
          </DialogHeader>
          <Prose>
            <p>
              {t.startBefore}
              {t.startWords}
              {t.startAfter}
            </p>
            <p>
              {t.openingBefore}
              <mark>{t.openingWords}</mark>
              {t.openingAfter}
            </p>
          </Prose>
        </DialogContent>
      </Dialog>
    </>
  );
}

function Assumed() {
  const t = useTexts(texts);
  const [isSet, setSet] = useState(false);
  if (isSet) return <p style={{ width: 480, margin: 0 }}>{t.hoursSet}</p>;
  return (
    <TracedText style={{ width: 480 }}>
      <Statement id="hours" certainty="assumed">
        {t.hours}
      </Statement>
      <StatementSource of="hours" reason={t.hoursWhy}>
        <Button
          tone="primary"
          size="small"
          style={{ alignSelf: "start" }}
          onClick={() => setSet(true)}
        >
          {t.otherHours}
        </Button>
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
          <ChangeAnchor id="start">{t.start}</ChangeAnchor>
          <ChangeAnchor id="kitchen">{t.kitchen}</ChangeAnchor>
          <ChangeAnchor id="open">{t.open}</ChangeAnchor>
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
      <Example title={t.several} note={t.severalNote} of={Several} />
      <Example title={t.whole} note={t.wholeNote} of={WholeSource} />
      <Example title={t.assumed} note={t.assumedNote} of={Assumed} />
      <Example title={t.flag} of={OwnMark} />
      <Example title={t.change} note={t.changeNote} of={Change} />
    </Examples>
  );
}
