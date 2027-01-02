var e={texts:{done:`已完成`,doneNote:`點擊已完成的呼叫列即可查看輸入參數與回傳結果。`,running:`執行中`,failed:`執行失敗`,failedNote:`失敗的呼叫會自動展開，直接顯示錯誤原因。`,simple:`無詳細內容`,scene:`從執行到完成`,again:`重新播放`,looking:`正在查詢下週空閒的會議室`,looked:`已查詢下週空閒的會議室`,daysLabel:`日期`,days:`1月5日（一）至 1月9日（五）`,peopleLabel:`人數`,people:`8 人以上`,timeLabel:`時段`,time:`13:00 至 17:00`,free:`大會議室週三 13:00 至 17:00 有空，其餘會議室座位不足。`,contacts:`已從客戶資料查詢聯絡窗口`,companyLabel:`公司`,company:`澄海科技`,departmentLabel:`部門`,department:`採購部`,found:`採購窗口為郭怡君，上午 10:00 後撥打電話較容易聯絡上。`,mail:`無法寄信給郭怡君`,toLabel:`收件人`,to:`澄海科技 郭怡君`,subjectLabel:`主旨`,subject:`澄海科技報價單`,refused:`附件超過 25 MB，遭對方郵件伺服器退信。`},code:{done:`import { BookUser } from "lucide-react";
import { ToolCall } from "./ui/tool-call";

export function Done() {
  return (
    <ToolCall
      icon={BookUser}
      state="done"
      text="已從客戶資料查詢聯絡窗口"
      durationMs={1400}
      input={[
        ["公司", "澄海科技"],
        ["部門", "採購部"],
      ]}
      output="採購窗口為郭怡君，上午 10:00 後撥打電話較容易聯絡上。"
      style={{ width: 560 }}
    />
  );
}`,"line-alone":`import { ToolCall } from "./ui/tool-call";

export function LineAlone() {
  return (
    <ToolCall state="done" text="已查詢下週空閒的會議室" durationMs={3200} />
  );
}`,running:`import { CalendarSearch } from "lucide-react";
import { useState } from "react";
import { ToolCall } from "./ui/tool-call";

export function Running() {
  const [since] = useState(() => Date.now() - 2000);
  return (
    <ToolCall
      defaultOpen
      icon={CalendarSearch}
      state="running"
      text="正在查詢下週空閒的會議室"
      since={since}
      input={[
        ["日期", "1月5日（一）至 1月9日（五）"],
        ["人數", "8 人以上"],
        ["時段", "13:00 至 17:00"],
      ]}
      style={{ width: 560 }}
    />
  );
}`,failed:`import { Mail } from "lucide-react";
import { ToolCall } from "./ui/tool-call";

export function Failed() {
  return (
    <ToolCall
      icon={Mail}
      state="failed"
      text="無法寄信給郭怡君"
      durationMs={5200}
      input={[
        ["收件人", "澄海科技 郭怡君"],
        ["主旨", "澄海科技報價單"],
      ]}
      error="附件超過 25 MB，遭對方郵件伺服器退信。"
      style={{ width: 560 }}
    />
  );
}`,lookup:`import { CalendarSearch } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { ToolCall } from "./ui/tool-call";

export function Lookup() {
  const [done, setDone] = useState(false);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (done) return undefined;
    const timer = window.setTimeout(() => setDone(true), 3200);
    return () => window.clearTimeout(timer);
  }, [done]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setDone(false);
          setSince(Date.now());
        }}
      >
        重新播放
      </Button>
      <ToolCall
        key={since}
        icon={CalendarSearch}
        state={done ? "done" : "running"}
        text={done ? "已查詢下週空閒的會議室" : "正在查詢下週空閒的會議室"}
        since={since}
        durationMs={done ? 3200 : undefined}
        input={[
          ["日期", "1月5日（一）至 1月9日（五）"],
          ["人數", "8 人以上"],
          ["時段", "13:00 至 17:00"],
        ]}
        output={
          done
            ? "大會議室週三 13:00 至 17:00 有空，其餘會議室座位不足。"
            : undefined
        }
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}`}};export{e as default};