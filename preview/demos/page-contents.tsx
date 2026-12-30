import { PageContents } from "../../registry/ui/page-contents";
import { Progress } from "../../registry/ui/progress";
import { Prose } from "../../registry/ui/prose";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { useReadingBar, useReadingShare } from "../../registry/ui/use-reading";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ページ目次", zh: "页面目录", en: "Page contents" },
  group: "navigation",
};

export const texts = defineTexts({
  ja: {
    basic: "記事の横に配置",
    line: "狭い画面での1行表示",
    lineNote:
      "breakpoint 未満の幅では現在の見出しを1行で表示し、押すと目次を開きます。",
    progress: "読了率の表示",
    read: "読了率",
    before: "出発前の手続き",
    beforeText:
      "出発の1週間前までに上長の承認を受けてください。行き先、日程、見込み費用を入力します。",
    booking: "予約",
    bookingText:
      "会社へ直接請求されるよう、出張ポータルから予約してください。他のサイトで予約した場合は予約確認書を保管します。",
    trains: "鉄道",
    trainsText:
      "普通車の指定席を予約してください。乗車時間が4時間を超える区間ではグリーン車を利用できます。",
    hotels: "宿泊",
    hotelsText:
      "上限は1泊あたり税込15,000円です。該当する宿がない場合は事前に相談してください。",
    receipts: "領収書",
    receiptsText:
      "領収書は受け取った当日に撮影して登録してください。紙の原本の提出は不要です。",
    allowance: "日当",
    allowanceText: "翌月の給与とあわせて支給されます。",
    questions: "問い合わせ",
    questionsText: "出張サポート窓口までご連絡ください。",
  },
  zh: {
    basic: "文章侧边目录",
    line: "窄屏单行显示",
    lineNote: "宽度小于 breakpoint 时会收成一行显示当前标题，点击可展开目录。",
    progress: "阅读进度",
    read: "阅读进度",
    before: "出行前",
    beforeText: "请至少提前 1 周向主管申请审批。填写目的地、日期与预计费用。",
    booking: "预订",
    bookingText:
      "请通过差旅平台预订，以便费用由公司直接结算。如通过其他渠道预订，请保留确认单。",
    trains: "高铁与火车",
    trainsText: "请预订二等座。车程超过 4 小时可乘坐一等座。",
    hotels: "酒店",
    hotelsText:
      "每晚住宿上限为含税 800 元。如果找不到符合标准的酒店，请提前说明。",
    receipts: "票据",
    receiptsText: "请在取得票据当天拍照上传。公司不再收取纸质票据。",
    allowance: "出差补贴",
    allowanceText: "补贴随下月工资一并发放。",
    questions: "咨询",
    questionsText: "有疑问请联系差旅服务台。",
  },
  en: {
    basic: "Beside an article",
    line: "Single line when narrow",
    lineNote:
      "Below breakpoint, it collapses to one line with the current heading and opens the list on click.",
    progress: "Reading progress",
    read: "Reading progress",
    before: "Before you travel",
    beforeText:
      "Ask your manager for approval at least one week ahead. Enter the destination, dates, and expected costs.",
    booking: "Booking",
    bookingText:
      "Book through the travel portal so the company is billed directly. If you book elsewhere, keep the confirmation.",
    trains: "Trains",
    trainsText:
      "Reserve a standard-class seat. First class is allowed for rides over four hours.",
    hotels: "Hotels",
    hotelsText:
      "The limit is $250 per night including tax. Ask first if nothing is available at that price.",
    receipts: "Receipts",
    receiptsText:
      "Photograph each receipt on the day you get it. Paper receipts are no longer collected.",
    allowance: "Daily allowance",
    allowanceText: "It’s paid with your next paycheck.",
    questions: "Questions",
    questionsText: "Write to the travel desk.",
  },
});

function BesideAnArticle() {
  const t = useTexts(texts);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap-reverse",
        gap: "var(--space-6) var(--space-12)",
        width: "100%",
      }}
    >
      <ScrollArea style={{ flex: "3 1 280px", height: 320 }}>
        <Prose>
          <h3 id="before">{t.before}</h3>
          <p>{t.beforeText}</p>
          <h3 id="booking">{t.booking}</h3>
          <p>{t.bookingText}</p>
          <h4 id="trains">{t.trains}</h4>
          <p>{t.trainsText}</p>
          <h4 id="hotels">{t.hotels}</h4>
          <p>{t.hotelsText}</p>
          <h3 id="receipts">{t.receipts}</h3>
          <p>{t.receiptsText}</p>
          <h3 id="allowance">{t.allowance}</h3>
          <p>{t.allowanceText}</p>
          <h3 id="questions">{t.questions}</h3>
          <p>{t.questionsText}</p>
        </Prose>
      </ScrollArea>
      <PageContents
        breakpoint={600}
        style={{ flex: "1 1 160px", maxHeight: 320 }}
        items={[
          { id: "before", label: t.before },
          { id: "booking", label: t.booking },
          { id: "trains", label: t.trains, level: 2 },
          { id: "hotels", label: t.hotels, level: 2 },
          { id: "receipts", label: t.receipts },
          { id: "allowance", label: t.allowance },
          { id: "questions", label: t.questions },
        ]}
      />
    </div>
  );
}

function OnOneLine() {
  const t = useTexts(texts);
  return (
    <ScrollArea style={{ width: 360, height: 320 }}>
      <article style={{ paddingInline: "var(--space-6)" }}>
        <PageContents
          breakpoint={100_000}
          items={[
            { id: "line-before", label: t.before },
            { id: "line-booking", label: t.booking },
            { id: "line-hotels", label: t.hotels },
            { id: "line-receipts", label: t.receipts },
            { id: "line-allowance", label: t.allowance },
          ]}
        />
        <Prose size="compact">
          <h3 id="line-before">{t.before}</h3>
          <p>{t.beforeText}</p>
          <h3 id="line-booking">{t.booking}</h3>
          <p>{t.bookingText}</p>
          <h3 id="line-hotels">{t.hotels}</h3>
          <p>{t.hotelsText}</p>
          <h3 id="line-receipts">{t.receipts}</h3>
          <p>{t.receiptsText}</p>
          <h3 id="line-allowance">{t.allowance}</h3>
          <p>{t.allowanceText}</p>
        </Prose>
      </article>
    </ScrollArea>
  );
}

function ReadingProgress() {
  const t = useTexts(texts);
  const parts = [
    { id: "progress-before" },
    { id: "progress-booking" },
    { id: "progress-hotels" },
  ];
  const share = useReadingShare(parts);
  const bar = useReadingBar(parts);
  return (
    <div style={{ width: 360 }}>
      <Progress
        label={t.read}
        tone="accent"
        value={share * 100}
        fillRef={bar}
      />
      <ScrollArea style={{ height: 240, marginTop: "var(--space-6)" }}>
        <article>
          <Prose size="compact">
            <h3 id="progress-before">{t.before}</h3>
            <p>{t.beforeText}</p>
            <h3 id="progress-booking">{t.booking}</h3>
            <p>{t.bookingText}</p>
            <h3 id="progress-hotels">{t.hotels}</h3>
            <p>{t.hotelsText}</p>
          </Prose>
        </article>
      </ScrollArea>
    </div>
  );
}

export default function PageContentsDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={BesideAnArticle} />
      <Example title={t.line} note={t.lineNote} of={OnOneLine} />
      <Example title={t.progress} of={ReadingProgress} />
    </Examples>
  );
}
