import { useEffect, useState } from "react";
import { AttendeeList } from "../../registry/ui/attendee-list";
import { Button } from "../../registry/ui/button";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "参加者リスト", zh: "参会人列表", en: "Attendee list" },
  group: "time",
};

export const texts = defineTexts({
  ja: {
    before: "招待を送る前の確認",
    beforeNote:
      "空いている人は控えめに表示し、busy、off、nightの状態だけを目立たせます。",
    answers: "出欠の回答状況",
    answersNote:
      "状態が変わるとその場で切り替わり、スクリーンリーダーにも読み上げられます。",
    note: "一言添えられた回答",
    noteNote:
      "noteを渡すと、都市名と現地時刻の代わりにメッセージを表示します。",
    again: "再確認",
    priya: "佐藤 美咲",
    grace: "鈴木 健太",
    daniel: "高橋 直樹",
    mateo: "渡辺 遥",
    here: "東京",
    london: "サンフランシスコ",
    tokyo: "ベルリン",
    hereTime: "火 15:00",
    londonTime: "月 22:00",
    tokyoTime: "火 07:00",
    leaves: "前半30分しか出られません",
  },
  zh: {
    before: "发出邀请前",
    beforeNote: "有空的成员保持弱化，busy、off 和 night 会醒目提示。",
    answers: "实时更新回复",
    answersNote: "新状态在原位置渐显切换，并向屏幕阅读器播报。",
    note: "附带留言的回复",
    noteNote: "传入 note 后会取代城市与当地时间。",
    again: "再发一次",
    priya: "林知夏",
    grace: "周雯",
    daniel: "陈宇航",
    mateo: "顾言",
    here: "上海",
    london: "旧金山",
    tokyo: "柏林",
    hereTime: "周二 14:00",
    londonTime: "周一 22:00",
    tokyoTime: "周二 07:00",
    leaves: "半小时后我得先走",
  },
  en: {
    before: "Before sending invites",
    beforeNote:
      "Available attendees stay quiet so busy, off, and night stand out.",
    answers: "Incoming responses",
    answersNote: "Status changes fade in and are announced to screen readers.",
    note: "Response with a note",
    noteNote: "When set, note replaces the attendee’s city and local time.",
    again: "Ask again",
    priya: "Priya Shah",
    grace: "Grace Miller",
    daniel: "Daniel Brooks",
    mateo: "Mateo Reyes",
    here: "New York",
    london: "London",
    tokyo: "Tokyo",
    hereTime: "Tue 17:00",
    londonTime: "Tue 22:00",
    tokyoTime: "Wed 07:00",
    leaves: "I need to leave after 30 minutes",
  },
});

function BeforeSending() {
  const t = useTexts(texts);
  return (
    <AttendeeList
      style={{ width: 360 }}
      people={[
        {
          id: "priya",
          name: t.priya,
          place: t.here,
          time: t.hereTime,
          state: "free",
        },
        {
          id: "grace",
          name: t.grace,
          place: t.here,
          time: t.hereTime,
          state: "busy",
        },
        {
          id: "daniel",
          name: t.daniel,
          place: t.tokyo,
          time: t.tokyoTime,
          state: "off",
        },
        {
          id: "mateo",
          name: t.mateo,
          face: "yuzu",
          place: t.london,
          time: t.londonTime,
          state: "night",
        },
      ]}
    />
  );
}

function Answers() {
  const t = useTexts(texts);
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (count === 3) return undefined;
    const timer = window.setTimeout(() => setCount(count + 1), 1200);
    return () => window.clearTimeout(timer);
  }, [count]);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <AttendeeList
        people={[
          {
            id: "priya",
            name: t.priya,
            state: count > 0 ? "accepted" : "waiting",
          },
          {
            id: "grace",
            name: t.grace,
            state: count > 1 ? "accepted" : "waiting",
          },
          {
            id: "mateo",
            name: t.mateo,
            face: "yuzu",
            state: count > 2 ? "accepted" : "waiting",
          },
        ]}
      />
      <Button
        tone="quiet"
        onClick={() => setCount(0)}
        style={{ justifySelf: "start" }}
      >
        {t.again}
      </Button>
    </div>
  );
}

function WithWords() {
  const t = useTexts(texts);
  return (
    <AttendeeList
      style={{ width: 360 }}
      people={[
        { id: "grace", name: t.grace, state: "accepted" },
        {
          id: "daniel",
          name: t.daniel,
          state: "declined",
          note: t.leaves,
        },
      ]}
    />
  );
}

export default function AttendeeListDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.before} note={t.beforeNote} of={BeforeSending} />
      <Example title={t.answers} note={t.answersNote} of={Answers} />
      <Example title={t.note} note={t.noteNote} of={WithWords} />
    </Examples>
  );
}
