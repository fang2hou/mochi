var e={texts:{basic:`文章側邊目錄`,line:`窄螢幕單行顯示`,lineNote:`寬度小於 breakpoint 時會收合為單行顯示目前標題，點擊即可展開列表。`,progress:`閱讀進度`,read:`閱讀進度`,before:`出發前`,beforeText:`請至少提前 1 週向主管提出核准申請。填寫目的地、日期與預估費用。`,booking:`預訂`,bookingText:`請透過差旅平台預訂，讓費用直接由公司結算。若從其他管道預訂，請保留確認信。`,trains:`高鐵與火車`,trainsText:`請預訂標準車廂對號座。車程超過 4 小時可搭乘商務車廂。`,hotels:`住宿`,hotelsText:`每晚住宿上限為含稅 4,500 元。若找不到符合預算的飯店，請事先詢問。`,receipts:`收據與發票`,receiptsText:`請在取得單據當天拍照上傳。公司不再收取紙本收據。`,allowance:`出差日支費`,allowanceText:`日支費會隨下個月薪資一併發放。`,questions:`聯絡窗口`,questionsText:`如有疑問請聯絡差旅服務窗口。`},code:{"beside-an-article":`import { PageContents } from "./ui/page-contents";
import { Prose } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";

export function BesideAnArticle() {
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
          <h3 id="before">出發前</h3>
          <p>請至少提前 1 週向主管提出核准申請。填寫目的地、日期與預估費用。</p>
          <h3 id="booking">預訂</h3>
          <p>
            請透過差旅平台預訂，讓費用直接由公司結算。若從其他管道預訂，請保留確認信。
          </p>
          <h4 id="trains">高鐵與火車</h4>
          <p>請預訂標準車廂對號座。車程超過 4 小時可搭乘商務車廂。</p>
          <h4 id="hotels">住宿</h4>
          <p>
            每晚住宿上限為含稅 4,500 元。若找不到符合預算的飯店，請事先詢問。
          </p>
          <h3 id="receipts">收據與發票</h3>
          <p>請在取得單據當天拍照上傳。公司不再收取紙本收據。</p>
          <h3 id="allowance">出差日支費</h3>
          <p>日支費會隨下個月薪資一併發放。</p>
          <h3 id="questions">聯絡窗口</h3>
          <p>如有疑問請聯絡差旅服務窗口。</p>
        </Prose>
      </ScrollArea>
      <PageContents
        breakpoint={600}
        style={{ flex: "1 1 160px", maxHeight: 320 }}
        items={[
          { id: "before", label: "出發前" },
          { id: "booking", label: "預訂" },
          { id: "trains", label: "高鐵與火車", level: 2 },
          { id: "hotels", label: "住宿", level: 2 },
          { id: "receipts", label: "收據與發票" },
          { id: "allowance", label: "出差日支費" },
          { id: "questions", label: "聯絡窗口" },
        ]}
      />
    </div>
  );
}`,"on-one-line":`import { PageContents } from "./ui/page-contents";
import { Prose } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";

export function OnOneLine() {
  return (
    <ScrollArea style={{ width: 360, height: 320 }}>
      <article style={{ paddingInline: "var(--space-6)" }}>
        <PageContents
          breakpoint={100_000}
          items={[
            { id: "line-before", label: "出發前" },
            { id: "line-booking", label: "預訂" },
            { id: "line-hotels", label: "住宿" },
            { id: "line-receipts", label: "收據與發票" },
            { id: "line-allowance", label: "出差日支費" },
          ]}
        />
        <Prose size="compact">
          <h3 id="line-before">出發前</h3>
          <p>請至少提前 1 週向主管提出核准申請。填寫目的地、日期與預估費用。</p>
          <h3 id="line-booking">預訂</h3>
          <p>
            請透過差旅平台預訂，讓費用直接由公司結算。若從其他管道預訂，請保留確認信。
          </p>
          <h3 id="line-hotels">住宿</h3>
          <p>
            每晚住宿上限為含稅 4,500 元。若找不到符合預算的飯店，請事先詢問。
          </p>
          <h3 id="line-receipts">收據與發票</h3>
          <p>請在取得單據當天拍照上傳。公司不再收取紙本收據。</p>
          <h3 id="line-allowance">出差日支費</h3>
          <p>日支費會隨下個月薪資一併發放。</p>
        </Prose>
      </article>
    </ScrollArea>
  );
}`,"reading-progress":`import { Progress } from "./ui/progress";
import { Prose } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";
import { useReadingBar, useReadingShare } from "./ui/use-reading";

export function ReadingProgress() {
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
        label="閱讀進度"
        tone="accent"
        value={share * 100}
        fillRef={bar}
      />
      <ScrollArea style={{ height: 240, marginTop: "var(--space-6)" }}>
        <article>
          <Prose size="compact">
            <h3 id="progress-before">出發前</h3>
            <p>
              請至少提前 1 週向主管提出核准申請。填寫目的地、日期與預估費用。
            </p>
            <h3 id="progress-booking">預訂</h3>
            <p>
              請透過差旅平台預訂，讓費用直接由公司結算。若從其他管道預訂，請保留確認信。
            </p>
            <h3 id="progress-hotels">住宿</h3>
            <p>
              每晚住宿上限為含稅 4,500 元。若找不到符合預算的飯店，請事先詢問。
            </p>
          </Prose>
        </article>
      </ScrollArea>
    </div>
  );
}`}};export{e as default};