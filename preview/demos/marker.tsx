import { Bookmark, FileText, RotateCw, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import { DateLabel } from "../../registry/ui/date-label";
import { Icon } from "../../registry/ui/icon";
import { Checkpoint, Marker } from "../../registry/ui/marker";
import {
  Conversation,
  Message,
  MessageContent,
} from "../../registry/ui/message";
import { Spinner } from "../../registry/ui/spinner";
import { ToastProvider, useToast } from "../../registry/ui/toast";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "チャットマーカー", zh: "对话分隔条", en: "Chat marker" },
  group: "conversation",
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    busy: "作業中",
    action: "ボタン付き",
    notes: "アイコンとスピナー",
    notesNote: "会話の途中に、日時や出来事、区切り線を1行で挟みます。",
    busyNote:
      "working の間はシマーが表示され、スクリーンリーダーにも伝わります。",
    read: "ファイルを3つ読みました",
    joined: "佐藤さんがこの会話に加わりました",
    working: "予定表を確認しています",
    condensing: "これまでの会話を要約しています",
    stopped: "回答を途中で停止しました",
    again: "再試行",
    lines: "日付と区切り",
    unread: "ここから未読",
    saved: "ここまで保存しました",
    scene: "会話内での表示",
    question: "会議室を金曜日の14時から取れますか？",
    checking: "会議室の空きを確認しています",
    checked: "会議室の空きを確認しました",
    answer:
      "大会議室は埋まっていますが、2階の会議室なら14時から16時まで空いています。",
    tones: "トーン",
    moved: "会議が木曜日に変更されました",
    limit: "本日の回答は残り3回です",
    lost: "カレンダーとの接続が切れました",
    summed: "これまでの会話を要約しました",
    checkpoint: "チェックポイント",
    name: "表を部署別に直す前",
    returned: "「表を部署別に直す前」に戻りました",
    undo: "元に戻す",
    ask1: "10月から12月までの売上を表にまとめてもらえますか？",
    answer1:
      "月ごとの売上を1つの表にまとめました。12月がいちばん多く、10月より14%増えています。",
    ask2: "部署別に分けた表に直してもらえますか？",
    answer2:
      "部署別の表に直しました。伸びているのは営業一部で、増えた分の半分以上を占めています。",
    goBack: "前の時点に戻す",
    goBackNote:
      "確認ダイアログを出さずにすぐ戻し、あとから元に戻せるようにします。",
  },
  zh: {
    basic: "基本用法",
    busy: "进行中",
    action: "带按钮",
    notes: "图标与加载指示器",
    notesNote: "穿插在对话中间的状态、事件或日期提示，不属于任何一方的发言。",
    busyNote: "加上 working 后文字带扫光动效，并向屏幕阅读器播报进度。",
    read: "已阅读 3 个文件",
    joined: "林晓雯加入了对话",
    working: "正在查看日程表",
    condensing: "正在整理之前的对话",
    stopped: "回答已停止",
    again: "重新回答",
    lines: "日期与分割线",
    unread: "以下为未读消息",
    saved: "以上消息已保存",
    scene: "嵌入对话流",
    question: "周五下午两点有空的会议室吗？",
    checking: "正在查看会议室的空闲时间",
    checked: "已查看会议室的空闲时间",
    answer: "大会议室已经有人订了，二楼会议室下午两点到四点空着。",
    tones: "色调",
    moved: "会议已改到周四",
    limit: "今天还剩 3 次回复",
    lost: "日历连接已断开",
    summed: "已总结以上对话",
    checkpoint: "检查点",
    name: "表格改成按部门统计之前",
    returned: "已回到“表格改成按部门统计之前”",
    undo: "撤销",
    ask1: "把 10 月到 12 月的销售额列成表格。",
    answer1: "每个月的销售额都放进了一张表里。12 月最高，比 10 月增加了 14%。",
    ask2: "能改成按部门统计的表吗？",
    answer2: "已按部门拆分。增长主要来自销售一部，贡献了一半以上的增量。",
    goBack: "回退到检查点",
    goBackNote: "点击后立即回退，不弹确认框，可在弹出的 Toast 里撤销。",
  },
  en: {
    basic: "Basic",
    busy: "Working state",
    action: "With action",
    notes: "With icon",
    notesNote:
      "Use Marker for events, timestamps, and dividers in a thread that aren’t messages from either side.",
    busyNote:
      "Active markers show a shimmer and announce status updates to screen readers.",
    read: "Read 3 files",
    joined: "Emma joined the conversation",
    working: "Checking calendar",
    condensing: "Summarizing conversation so far",
    stopped: "Response stopped",
    again: "Try again",
    lines: "Dividers and timestamps",
    unread: "Unread",
    saved: "Saved",
    scene: "In a chat thread",
    question: "Is a conference room free Friday at 2:00 PM?",
    checking: "Checking conference rooms",
    checked: "Checked conference rooms",
    answer:
      "The large room is booked, but the second-floor room is open from 2:00 to 4:00 PM.",
    tones: "Tones",
    moved: "Meeting moved to Thursday",
    limit: "3 replies left today",
    lost: "Calendar connection lost",
    summed: "Summarized conversation so far",
    checkpoint: "Checkpoint",
    name: "Before the table was split by department",
    returned: "Restored to before the table was split by department",
    undo: "Undo",
    ask1: "Put October to December sales into a table.",
    answer1:
      "Here are the monthly sales in one table. December was the best month, up 14% from October.",
    ask2: "Now break that out by department.",
    answer2:
      "Here’s the breakdown by department. Sales team 1 drove more than half of the growth.",
    goBack: "Restoring a checkpoint",
    goBackNote:
      "Clicking Restore rolls back immediately without a confirmation dialog and offers an Undo button.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <Marker icon={FileText}>{t.read}</Marker>;
}

function WithIcon() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)" }}>
      <Marker icon={UserRound}>{t.joined}</Marker>
      <Marker leading={<Spinner />} role="status">
        {t.condensing}
      </Marker>
    </div>
  );
}

function Tones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone" wide>
      <Marker tone="neutral">{t.stopped}</Marker>
      <Marker tone="info">{t.moved}</Marker>
      <Marker tone="success">{t.checked}</Marker>
      <Marker tone="warning">{t.limit}</Marker>
      <Marker tone="danger">{t.lost}</Marker>
      <Marker tone="ai">{t.summed}</Marker>
    </Variants>
  );
}

function Working() {
  const t = useTexts(texts);
  return <Marker working>{t.working}</Marker>;
}

function WithAction() {
  const t = useTexts(texts);
  return (
    <Marker
      tone="neutral"
      action={
        <Button
          tone="quiet"
          size="tiny"
          leading={<Icon icon={RotateCw} size={14} />}
        >
          {t.again}
        </Button>
      }
    >
      {t.stopped}
    </Marker>
  );
}

function Lines() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 560 }}>
      <Marker line>
        <DateLabel at={new Date(2026, 11, 24).getTime()} size="small" />
      </Marker>
      <Marker line>{t.unread}</Marker>
      <Marker line icon={Bookmark}>
        {t.saved}
      </Marker>
    </div>
  );
}

function InAConversation() {
  const t = useTexts(texts);
  const [round, setRound] = useState(0);
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setChecking(false), 4200);
    return () => window.clearTimeout(timer);
  }, [round]);
  return (
    <Conversation style={{ width: 560 }}>
      <Marker line>
        <DateLabel at={new Date(2026, 11, 24).getTime()} size="small" />
      </Marker>
      <Message from="user">
        <MessageContent>{t.question}</MessageContent>
      </Message>
      <Marker
        working={checking}
        tone={checking ? undefined : "success"}
        action={
          checking ? undefined : (
            <Button
              tone="quiet"
              size="tiny"
              leading={<Icon icon={RotateCw} size={14} />}
              onClick={() => {
                setChecking(true);
                setRound(round + 1);
              }}
            >
              {t.again}
            </Button>
          )
        }
      >
        {checking ? t.checking : t.checked}
      </Marker>
      {!checking && (
        <Message from="agent">
          <MessageContent>{t.answer}</MessageContent>
        </Message>
      )}
    </Conversation>
  );
}

function ReturnPoint() {
  const t = useTexts(texts);
  return (
    <Checkpoint
      name={t.name}
      at="14:32"
      onReturn={() => console.log("14:32")}
    />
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

export default function MarkerDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.notesNote} of={Basic} />
      <Example title={t.notes} of={WithIcon} />
      <Example title={t.tones} of={Tones} />
      <Example title={t.busy} note={t.busyNote} of={Working} />
      <Example title={t.action} of={WithAction} />
      <Example title={t.lines} of={Lines} />
      <Example title={t.checkpoint} of={ReturnPoint} />
      <Example title={t.scene} of={InAConversation} />
      <Example title={t.goBack} note={t.goBackNote} of={GoingBack} />
    </Examples>
  );
}
