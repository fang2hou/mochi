import { useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import { Reasoning } from "../../registry/ui/reasoning";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "思考過程", zh: "思考过程", en: "Reasoning" },
  group: "agents",
  order: 8,
};

export const texts = defineTexts({
  ja: {
    basic: "完了",
    basicNote: "1行にまとまり、クリックすると展開できます。",
    nothing: "開始直後",
    thinking: "思考中",
    scene: "開始から完了まで",
    sceneNote:
      "thinking の間は開いたまま新しい行へ追従し、終わると自動で折りたたまれます。",
    again: "もう一度再生",
    begun:
      "希望条件は、来週の火曜か水曜の午後で8名が入れる会議室です。\n\n火曜の午後は、大会議室が15時まで営業部の研修で埋まっています。第2会議室は空いていますが、定員6名のため足りません。",
    thought:
      "希望条件は、来週の火曜か水曜の午後で8名が入れる会議室です。\n\n火曜の午後は、大会議室が15時まで営業部の研修で埋まっています。第2会議室は空いていますが、定員6名のため足りません。\n\n水曜の午後は、大会議室が13時から17時まで空いています。ただ、田村さんに14時まで外出の予定が入っています。\n\n移動時間を30分見込むと、水曜の14時半からなら全員が揃います。\n\n念のため、木曜の午前も予備の候補として添えておきます。",
  },
  zh: {
    basic: "已完成",
    basicNote: "思考结束后自动收起为一行，点击可展开查看完整过程。",
    nothing: "无展开内容",
    thinking: "正在思考",
    scene: "实时思考过程",
    sceneNote: "思考过程中默认展开，新内容输出时自动滚到底部。",
    again: "重新播放",
    begun:
      "用户要订下周二或周三下午的会议室，参会人数 8 人。\n\n先看周二下午：大会议室 15 点前有销售部培训；第二会议室虽然空闲，但最多容纳 6 人，坐不下。",
    thought:
      "用户要订下周二或周三下午的会议室，参会人数 8 人。\n\n先看周二下午：大会议室 15 点前有销售部培训；第二会议室虽然空闲，但最多容纳 6 人，坐不下。\n\n再看周三下午：大会议室 13 点到 17 点都空闲，不过陈立群 14 点前在外拜访客户。\n\n如果定在周三 14 点半，留出半小时返程时间，所有人都能赶上。\n\n稳妥起见，把周四上午也作为备选方案一并附上。",
  },
  en: {
    basic: "Completed",
    basicNote:
      "Finished reasoning collapses to a single line you can click to expand.",
    nothing: "Waiting for output",
    thinking: "In progress",
    scene: "Streaming",
    sceneNote:
      "The block stays open while streaming and scrolls with new lines.",
    again: "Play again",
    begun:
      "Let’s find a room that fits eight people next Tuesday or Wednesday afternoon.\n\nLooking at Tuesday: the large conference room is booked for sales training until 3:00 PM. The other room is open, but it only seats six.",
    thought:
      "Let’s find a room that fits eight people next Tuesday or Wednesday afternoon.\n\nLooking at Tuesday: the large conference room is booked for sales training until 3:00 PM. The other room is open, but it only seats six.\n\nWednesday looks better: the large room is free from 1:00 PM to 5:00 PM. Checking calendars, James is out with a client until 2:00 PM.\n\nStarting at 2:30 PM on Wednesday gives him 30 minutes to get back and works for everyone else.\n\nI’ll suggest Wednesday at 2:30 PM and offer Thursday morning as a backup.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Reasoning durationMs={11_800} style={{ width: 560 }}>
      {t.thought}
    </Reasoning>
  );
}

function Nothing() {
  return <Reasoning thinking />;
}

function Thinking() {
  const t = useTexts(texts);
  const [since] = useState(() => Date.now() - 7000);
  return (
    <Reasoning thinking since={since} style={{ width: 560 }}>
      {t.begun}
    </Reasoning>
  );
}

function Stream({ text }: { readonly text: string }) {
  const [length, setLength] = useState(0);
  const [since] = useState(Date.now);
  const thinking = length < text.length;
  useEffect(() => {
    if (!thinking) return undefined;
    const timer = window.setTimeout(() => setLength(length + 4), 60);
    return () => window.clearTimeout(timer);
  }, [length, thinking]);
  return (
    <Reasoning
      thinking={thinking}
      since={since}
      durationMs={thinking ? undefined : text.length * 15}
    >
      {text.slice(0, length)}
    </Reasoning>
  );
}

function AsItComes() {
  const t = useTexts(texts);
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button tone="quiet" size="compact" onClick={() => setRound(round + 1)}>
        {t.again}
      </Button>
      <div key={round} style={{ justifySelf: "stretch" }}>
        <Stream text={t.thought} />
      </div>
    </div>
  );
}

export default function ReasoningDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.nothing} of={Nothing} />
      <Example title={t.thinking} of={Thinking} />
      <Example title={t.scene} note={t.sceneNote} of={AsItComes} />
    </Examples>
  );
}
