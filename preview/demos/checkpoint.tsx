import { useState } from "react";
import { Checkpoint } from "../../registry/ui/checkpoint";
import {
  Conversation,
  Message,
  MessageContent,
} from "../../registry/ui/message";
import { ToastProvider, useToast } from "../../registry/ui/toast";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "チェックポイント", zh: "检查点", en: "Checkpoint" },
  group: "agents",
  order: 16,
};

export const texts = defineTexts({
  ja: {
    withReturn: "戻るボタン付き",
    scene: "前の時点に戻す",
    sceneNote:
      "確認ダイアログを出さずにすぐ戻し、あとから元に戻せるようにします。",
    plain: "表示のみ",
    long: "長い名前",
    name: "表を部署別に直す前",
    longName:
      "10〜12月の売上を部署別の内訳表に作り直す前の、全社合計のみをまとめた状態",
    returned: "「表を部署別に直す前」に戻りました",
    undo: "元に戻す",
    ask1: "10月から12月までの売上を表にまとめてもらえますか？",
    answer1:
      "月ごとの売上を1つの表にまとめました。12月がいちばん多く、10月より14%増えています。",
    ask2: "部署別に分けた表に直してもらえますか？",
    answer2:
      "部署別の表に直しました。伸びているのは営業一部で、増えた分の半分以上を占めています。",
  },
  zh: {
    withReturn: "带回退操作",
    scene: "回退到检查点",
    sceneNote: "点击后立即回退，不弹确认框，可在弹出的 Toast 里撤销。",
    plain: "只显示标记",
    long: "超长名称",
    name: "表格改成按部门统计之前",
    longName:
      "将 10 月至 12 月销售额拆分为各部门明细之前（仅含全公司汇总的版本）",
    returned: "已回到“表格改成按部门统计之前”",
    undo: "撤销",
    ask1: "把 10 月到 12 月的销售额列成表格。",
    answer1: "每个月的销售额都放进了一张表里。12 月最高，比 10 月增加了 14%。",
    ask2: "能改成按部门统计的表吗？",
    answer2: "已按部门拆分。增长主要来自销售一部，贡献了一半以上的增量。",
  },
  en: {
    withReturn: "With restore",
    scene: "Restoring a checkpoint",
    sceneNote:
      "Clicking Restore rolls back immediately without a confirmation dialog and offers an Undo button.",
    plain: "Basic",
    long: "Long label",
    name: "Before the table was split by department",
    longName:
      "October–December sales table before breaking out numbers by department instead of company-wide totals",
    returned: "Restored to before the table was split by department",
    undo: "Undo",
    ask1: "Put October to December sales into a table.",
    answer1:
      "Here are the monthly sales in one table. December was the best month, up 14% from October.",
    ask2: "Now break that out by department.",
    answer2:
      "Here’s the breakdown by department. Sales team 1 drove more than half of the growth.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <Checkpoint name={t.name} at="14:32" />;
}

function WithReturn() {
  const t = useTexts(texts);
  return (
    <Checkpoint
      name={t.name}
      at="14:32"
      onReturn={() => console.log("14:32")}
    />
  );
}

function LongName() {
  const t = useTexts(texts);
  return (
    <Checkpoint name={t.longName} onReturn={() => console.log("return")} />
  );
}

function GoingBack() {
  return (
    <ToastProvider>
      <Turns />
    </ToastProvider>
  );
}

function Turns() {
  const t = useTexts(texts);
  const toast = useToast();
  const [returned, setReturned] = useState(false);
  const goBack = () => {
    setReturned(true);
    const id = toast.add({
      description: t.returned,
      actionProps: {
        children: t.undo,
        onClick: () => {
          toast.close(id);
          setReturned(false);
        },
      },
    });
  };
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <MessageContent>{t.ask1}</MessageContent>
      </Message>
      <Message from="agent">
        <MessageContent>{t.answer1}</MessageContent>
      </Message>
      <Checkpoint
        name={t.name}
        at="14:32"
        onReturn={returned ? undefined : goBack}
      />
      {!returned && (
        <>
          <Message from="user">
            <MessageContent>{t.ask2}</MessageContent>
          </Message>
          <Message from="agent">
            <MessageContent>{t.answer2}</MessageContent>
          </Message>
        </>
      )}
    </Conversation>
  );
}

export default function CheckpointDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.plain} of={Basic} />
      <Example title={t.withReturn} of={WithReturn} />
      <Example title={t.long} of={LongName} />
      <Example title={t.scene} note={t.sceneNote} of={GoingBack} />
    </Examples>
  );
}
