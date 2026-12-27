import { Check, Mic, TriangleAlert } from "lucide-react";
import { Badge } from "../../registry/ui/badge";
import { Icon } from "../../registry/ui/icon";
import {
  Example,
  Examples,
  Variants,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "バッジ", zh: "徽标", en: "Badge" },
  group: "display",
  order: 1,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    sizes: "サイズ",
    tones: "トーン",
    tonesNote:
      "先頭の点がトーンを表し、バッジは状態だけを示すため、タグには Chip、操作には Button を使います。",
    draft: "下書き",
    selected: "選択中",
    done: "完了",
    check: "要確認",
    expired: "期限切れ",
    ai: "AI 提案",
    withIcon: "アイコン付き",
    withIconNote:
      "点の代わりに置いたアイコンは、そのトーンの色で表示されます。",
    saved: "保存済み",
    left3: "残り3件",
    recording: "録音中",
    scene: "タスク一覧",
    sceneNote: "状態バッジは行末に揃えて配置します。",
    task1: "見積書の金額を再確認する",
    task2: "次回の打ち合わせ日を決める",
    task3: "導入スケジュールを共有する",
    overdue: "2日超過",
    numberOnly: "数字のみ",
    unread: "未読",
  },
  zh: {
    basic: "基本用法",
    sizes: "尺寸",
    tones: "色调",
    tonesNote:
      "圆点表示色调，徽标仅用于展示状态；标签请用 Chip，操作请用 Button。",
    draft: "草稿",
    selected: "已选",
    done: "已完成",
    check: "待确认",
    expired: "已过期",
    ai: "AI 建议",
    withIcon: "带图标",
    withIconNote: "用图标代替圆点时，图标会呈现对应色调的颜色。",
    saved: "已保存",
    left3: "剩余 3 项",
    recording: "录音中",
    scene: "待办列表",
    sceneNote: "",
    task1: "再次核对报价金额",
    task2: "确定下次开会的日期",
    task3: "同步上线排期",
    overdue: "逾期 2 天",
    numberOnly: "仅数字",
    unread: "未读",
  },
  en: {
    basic: "Basic",
    sizes: "Sizes",
    tones: "Tones",
    tonesNote:
      "The dot shows the tone; a badge only states a status, while tags belong in Chip and actions in Button.",
    draft: "Draft",
    selected: "Selected",
    done: "Done",
    check: "Needs review",
    expired: "Expired",
    ai: "AI suggestion",
    withIcon: "With icon",
    withIconNote: "An icon in place of the dot takes on the color of the tone.",
    saved: "Saved",
    left3: "3 left",
    recording: "Recording",
    scene: "In a list",
    sceneNote:
      "Place status badges at the right end of a row so they’re easy to scan.",
    task1: "Check the numbers in the quote",
    task2: "Set the next meeting date",
    task3: "Share the launch schedule",
    overdue: "2 days overdue",
    numberOnly: "Number only",
    unread: "Unread",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <Badge tone="success">{t.done}</Badge>;
}

function Tones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone">
      <Badge tone="neutral">{t.draft}</Badge>
      <Badge tone="info">{t.selected}</Badge>
      <Badge tone="success">{t.done}</Badge>
      <Badge tone="warning">{t.check}</Badge>
      <Badge tone="danger">{t.expired}</Badge>
      <Badge tone="ai">{t.ai}</Badge>
    </Variants>
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <Badge size="regular">{t.draft}</Badge>
      <Badge size="row">{t.draft}</Badge>
    </Variants>
  );
}

function WithIcon() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}>
      <Badge
        tone="success"
        size="row"
        leading={<Icon icon={Check} size={14} />}
      >
        {t.saved}
      </Badge>
      <Badge
        tone="warning"
        size="row"
        leading={<Icon icon={TriangleAlert} size={14} />}
      >
        {t.left3}
      </Badge>
      <Badge tone="danger" size="row" leading={<Icon icon={Mic} size={14} />}>
        {t.recording}
      </Badge>
    </div>
  );
}

function NumberOnly() {
  const t = useTexts(texts);
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--group-gap)",
      }}
    >
      {t.unread}
      <Badge leading={null}>12</Badge>
    </span>
  );
}

function InAList() {
  const t = useTexts(texts);
  const tasks = [
    { title: t.task1, tone: "warning", state: t.check },
    { title: t.task2, tone: "success", state: t.done },
    { title: t.task3, tone: "danger", state: t.overdue },
  ] as const;
  return (
    <ul style={{ width: 420, margin: 0, padding: 0, listStyle: "none" }}>
      {tasks.map(({ title, tone, state }, index) => (
        <li
          key={title}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--space-6)",
            paddingBlock: "var(--space-5)",
            borderTop: index > 0 ? "1px solid var(--color-border)" : undefined,
          }}
        >
          <span>{title}</span>
          <Badge tone={tone}>{state}</Badge>
        </li>
      ))}
    </ul>
  );
}

export default function BadgeDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.tones} note={t.tonesNote} of={Tones} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.withIcon} note={t.withIconNote} of={WithIcon} />
      <Example title={t.numberOnly} of={NumberOnly} />
      <Example title={t.scene} note={t.sceneNote} of={InAList} />
    </Examples>
  );
}
