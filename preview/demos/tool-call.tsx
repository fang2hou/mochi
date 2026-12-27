import { BookUser, CalendarSearch, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import { ToolCall } from "../../registry/ui/tool-call";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ツール呼び出し", zh: "工具调用", en: "Tool call" },
  group: "agents",
  order: 9,
};

export const texts = defineTexts({
  ja: {
    done: "完了",
    doneNote: "クリックすると展開し、入力と結果を確認できます。",
    running: "実行中",
    failed: "失敗",
    failedNote: "失敗時は自動で展開し、エラー内容を表示します。",
    simple: "1行表示",
    scene: "実行から完了まで",
    again: "もう一度再生",
    looking: "来週の会議室の空きを調べています",
    looked: "来週の会議室の空きを調べました",
    daysLabel: "期間",
    days: "1月5日（月）から9日（金）",
    peopleLabel: "人数",
    people: "8人以上",
    timeLabel: "時間帯",
    time: "13:00から17:00",
    free: "水曜の13時から17時まで大会議室が空いています。ほかの部屋は定員が足りません。",
    contacts: "取引先の連絡先を顧客台帳で調べました",
    companyLabel: "会社名",
    company: "みなと工業",
    departmentLabel: "部署",
    department: "購買部",
    found:
      "購買部の窓口は中井さんです。電話は平日の10時以降がつながりやすいとのことです。",
    mail: "中井さんにメールを送れませんでした",
    toLabel: "宛先",
    to: "みなと工業 購買部 中井様",
    subjectLabel: "件名",
    subject: "お見積もりの有効期限について",
    refused:
      "添付ファイルが25MBを超えているため、送信先のメールサーバーに拒否されました。",
  },
  zh: {
    done: "已完成",
    doneNote: "点击可展开查看传入参数和返回结果。",
    running: "进行中",
    failed: "失败",
    failedNote: "调用失败时自动展开错误信息。",
    simple: "单行展示",
    scene: "完整调用过程",
    again: "重新播放",
    looking: "正在查询下周会议室的空闲时间",
    looked: "查好了下周会议室的空闲时间",
    daysLabel: "日期",
    days: "1月5日（周一）至9日（周五）",
    peopleLabel: "人数",
    people: "8 人以上",
    timeLabel: "时段",
    time: "13:00 到 17:00",
    free: "大会议室周三 13 点到 17 点空闲，其余会议室容量不够。",
    contacts: "在客户档案里查到了联系人",
    companyLabel: "公司",
    company: "海港工业",
    departmentLabel: "部门",
    department: "采购部",
    found: "采购部联系人：周敏（工作日上午 10 点后方便接听电话）。",
    mail: "给周敏的邮件没能发出去",
    toLabel: "收件人",
    to: "海港工业采购部 周敏",
    subjectLabel: "主题",
    subject: "关于报价的有效期",
    refused: "附件超过 25 MB，对方邮件服务器拒收。",
  },
  en: {
    done: "Done",
    doneNote: "Click a completed call to inspect its input and result.",
    running: "Running",
    failed: "Failed",
    failedNote:
      "Failed calls expand automatically so the error is visible right away.",
    simple: "Without details",
    scene: "Running to completion",
    again: "Play again",
    looking: "Checking available meeting rooms for next week",
    looked: "Checked available meeting rooms for next week",
    daysLabel: "Days",
    days: "Mon, Jan 5 to Fri, Jan 9",
    peopleLabel: "People",
    people: "8 or more",
    timeLabel: "Time",
    time: "1:00 PM to 5:00 PM",
    free: "The large room is open Wednesday from 1:00 PM to 5:00 PM. Other rooms are too small.",
    contacts: "Looked up contact in customer records",
    companyLabel: "Company",
    company: "Harbor Works",
    departmentLabel: "Department",
    department: "Purchasing",
    found:
      "Your purchasing contact is Helen Marsh. She’s easiest to reach by phone after 10:00 AM.",
    mail: "Couldn’t send email to Helen Marsh",
    toLabel: "To",
    to: "Helen Marsh, Harbor Works",
    subjectLabel: "Subject",
    subject: "Your Harbor Works quote",
    refused:
      "The attachment exceeds 25 MB and was rejected by their mail server.",
  },
});

function Done() {
  const t = useTexts(texts);
  return (
    <ToolCall
      icon={BookUser}
      state="done"
      text={t.contacts}
      durationMs={1400}
      input={[
        [t.companyLabel, t.company],
        [t.departmentLabel, t.department],
      ]}
      output={t.found}
      style={{ width: 560 }}
    />
  );
}

function LineAlone() {
  const t = useTexts(texts);
  return <ToolCall state="done" text={t.looked} durationMs={3200} />;
}

function Running() {
  const t = useTexts(texts);
  const [since] = useState(() => Date.now() - 2000);
  return (
    <ToolCall
      defaultOpen
      icon={CalendarSearch}
      state="running"
      text={t.looking}
      since={since}
      input={[
        [t.daysLabel, t.days],
        [t.peopleLabel, t.people],
        [t.timeLabel, t.time],
      ]}
      style={{ width: 560 }}
    />
  );
}

function Failed() {
  const t = useTexts(texts);
  return (
    <ToolCall
      icon={Mail}
      state="failed"
      text={t.mail}
      durationMs={5200}
      input={[
        [t.toLabel, t.to],
        [t.subjectLabel, t.subject],
      ]}
      error={t.refused}
      style={{ width: 560 }}
    />
  );
}

function Lookup() {
  const t = useTexts(texts);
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
        {t.again}
      </Button>
      <ToolCall
        key={since}
        icon={CalendarSearch}
        state={done ? "done" : "running"}
        text={done ? t.looked : t.looking}
        since={since}
        durationMs={done ? 3200 : undefined}
        input={[
          [t.daysLabel, t.days],
          [t.peopleLabel, t.people],
          [t.timeLabel, t.time],
        ]}
        output={done ? t.free : undefined}
        style={{ justifySelf: "stretch" }}
      />
    </div>
  );
}

export default function ToolCallDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.done} note={t.doneNote} of={Done} />
      <Example title={t.simple} of={LineAlone} />
      <Example title={t.running} of={Running} />
      <Example title={t.failed} note={t.failedNote} of={Failed} />
      <Example title={t.scene} of={Lookup} />
    </Examples>
  );
}
