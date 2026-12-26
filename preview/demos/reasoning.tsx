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

const texts = defineTexts({
  ja: {
    basic: "思考完了後",
    basicNote: "1行に折りたたまれ、押すと展開できます。",
    nothing: "テキスト出力前",
    thinking: "思考中",
    scene: "思考開始から完了まで",
    sceneNote: "thinking の間は展開されたまま、新しい行に追従します。",
    again: "もう一度再生",
    begun:
      "会議室の希望は、来週の火曜か水曜の午後で、8人が入れる部屋。\n\n火曜の午後は、大会議室が15時まで営業部の研修で埋まっている。第2会議室は空いているが、定員は6人なので足りない。",
    thought:
      "会議室の希望は、来週の火曜か水曜の午後で、8人が入れる部屋。\n\n火曜の午後は、大会議室が15時まで営業部の研修で埋まっている。第2会議室は空いているが、定員は6人なので足りない。\n\n水曜は、大会議室が13時から17時まで空いている。ただし田村さんは14時まで外出の予定が入っている。\n\nそうすると、水曜の14時半からなら全員がそろう。移動の時間を考えても、30分あれば間に合うはず。\n\n念のため、木曜の午前も候補として添えておく。",
  },
  zh: {
    basic: "思考完成",
    basicNote: "完成后收起为单行，点击可展开查看。",
    nothing: "尚无内容",
    thinking: "正在思考",
    scene: "实时思考过程",
    sceneNote: "思考期间保持展开，并自动滚动到最新一行。",
    again: "重新播放",
    begun:
      "会议室的要求是下周二或周三下午，能坐下 8 个人。\n\n周二下午，大会议室到 15 点之前都被销售部的培训占用。第二会议室空着，但只能坐 6 个人，不够。",
    thought:
      "会议室的要求是下周二或周三下午，能坐下 8 个人。\n\n周二下午，大会议室到 15 点之前都被销售部的培训占用。第二会议室空着，但只能坐 6 个人，不够。\n\n周三大会议室 13 点到 17 点都空着，不过陈立群 14 点之前在外面拜访客户。\n\n这样看来，周三 14 点半开始，所有人都能到。算上路上的时间，留半小时应该来得及。\n\n保险起见，再把周四上午作为备选一起列出来。",
  },
  en: {
    basic: "Completed",
    basicNote: "Collapses to a summary line that expands on click.",
    nothing: "Waiting for output",
    thinking: "In progress",
    scene: "Streaming",
    sceneNote:
      "Stays expanded while streaming and auto-scrolls to the latest line.",
    again: "Play again",
    begun:
      "They need a room for eight people on Tuesday or Wednesday afternoon next week.\n\nOn Tuesday, the large room is booked for sales training until 3:00 PM. The second room is open, but it only seats six.",
    thought:
      "They need a room for eight people on Tuesday or Wednesday afternoon next week.\n\nOn Tuesday, the large room is booked for sales training until 3:00 PM. The second room is open, but it only seats six.\n\nOn Wednesday, the large room is open from 1:00 PM to 5:00 PM. James is out with a client until 2:00 PM, though.\n\nStarting at 2:30 PM on Wednesday works for everyone and leaves 30 minutes for travel back.\n\nI’ll offer Thursday morning as a backup.",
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
