import {
  ArrowRight,
  Download,
  MoreHorizontal,
  Pencil,
  Pin,
  Plus,
  Settings,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";
import { AgentIcon } from "../../registry/ui/agent-icons";
import { Button, IconButton } from "../../registry/ui/button";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import {
  Advice,
  DemoDo,
  DemoDont,
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ボタン", zh: "按钮", en: "Button" },
  group: "basics",
  order: 1,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    tones: "トーン",
    tonesNote:
      "画面の主要な操作には primary を 1 つだけ使い、その他は控えめなトーンから選びます。",
    onColour: "背景色の上",
    onColourNote:
      "背景の上でサーフェスとして独立させたい場合は surface を使います。",
    withIcon: "アイコン付き",
    iconOnly: "アイコンのみ",
    iconOnlyNote:
      "アクセシブルな名前を label prop に渡します。ホバーまたはフォーカス時にツールチップとして表示されます。",
    iconTones: "アイコンボタンのトーン",
    link: "リンクとしての使用",
    linkNote:
      "ページ遷移には render prop で a 要素を渡します。見た目はボタンのままです。",
    pressed: "押下状態の保持",
    disabled: "無効",
    loading: "読み込み中",
    loadingNote:
      "処理中と完了の状態をボタン内で表示し、ボタン幅を一定に保ちます。",
    sizes: "サイズ",
    sizesNote:
      "高さは 36、32、28、24 px の 4 段階で、角丸の半径は高さから自動で決まります。",
    iconSizes: "アイコンボタンのサイズ",
    saveIt: "保存する",
    backToDraft: "下書きに戻す",
    cancelIt: "キャンセル",
    details: "詳細を見る",
    later: "あとで",
    sort: "並べ替え",
    remove: "削除する",
    revoke: "取り消す",
    leave: "退出する",
    overwrite: "上書きする",
    review: "確認する",
    summary: "要約を作成",
    start: "会議を開始",
    addItem: "項目を追加",
    next: "次へ進む",
    guide: "使い方を読む",
    settings: "設定",
    pin: "ピン留め",
    edit: "編集",
    scene: "ダイアログのフッター",
    sceneNote: "横並びのボタンは同じ幅に揃え、主要な操作は 1 つに絞ります。",
    exportMinutes: "議事録を書き出す",
    close: "閉じる",
    sceneText:
      "決定事項と宿題をまとめた議事録を、参加者に共有できる形式で保存します。",
    more: "その他",
    polish: "要約を整える",
    exportIt: "書き出す",
    advice: "トーンの使い分け",
    adviceDo:
      "主要な操作だけに primary を指定し、キャンセルなどは控えめなトーンにします。",
    adviceDont:
      "複数のボタンに primary を並べないでください。優先すべき操作が判別できなくなります。",
  },
  zh: {
    basic: "基本用法",
    tones: "色调",
    tonesNote: "同一区域只放一个 primary 主操作，其余使用次级色调。",
    onColour: "有色背景上",
    onColourNote: "需要呈现为白色按钮面时使用 surface。",
    withIcon: "带图标",
    iconOnly: "纯图标按钮",
    iconOnlyNote: "通过 label 设置名称，悬停或聚焦时显示。",
    iconTones: "图标按钮色调",
    link: "渲染为链接",
    linkNote: "页面跳转时渲染为 a 元素，保留按钮外观。",
    pressed: "按下态",
    disabled: "禁用",
    loading: "加载中",
    loadingNote: "处理中与完成态均在按钮内反馈，宽度保持不变。",
    sizes: "尺寸",
    sizesNote: "高度依次为 36、32、28、24 px，圆角仅随高度变化。",
    iconSizes: "图标按钮尺寸",
    saveIt: "保存",
    backToDraft: "退回草稿",
    cancelIt: "取消",
    details: "查看详情",
    later: "稍后",
    sort: "排序",
    remove: "删除",
    revoke: "撤销",
    leave: "退出",
    overwrite: "覆盖",
    review: "核对",
    summary: "生成摘要",
    start: "开始会议",
    addItem: "添加项目",
    next: "下一步",
    guide: "查看文档",
    settings: "设置",
    pin: "置顶",
    edit: "编辑",
    scene: "对话框底部操作",
    sceneNote: "同级按钮等宽，主操作只有一个。",
    exportMinutes: "导出会议纪要",
    close: "关闭",
    sceneText: "将决议事项与待办整理为会议纪要，导出后可直接分享给参会人。",
    more: "更多",
    polish: "润色摘要",
    exportIt: "导出",
    advice: "主次层级",
    adviceDo: "只保留一个 primary，主操作一目了然。",
    adviceDont: "不要并列多个 primary，让人逐个读完才能选。",
  },
  en: {
    basic: "Basic",
    tones: "Tones",
    tonesNote:
      "Keep primary for the one action that leads, and choose a quieter tone for the rest.",
    onColour: "On a coloured ground",
    onColourNote:
      "Where the button should be a white surface itself, use surface.",
    withIcon: "With an icon",
    iconOnly: "Icon only",
    iconOnlyNote: "Its name goes into label and appears on hover and on focus.",
    iconTones: "Tones of icon buttons",
    link: "As a link",
    linkNote:
      "Where a press leads to another page, make it an a element. It looks the same.",
    pressed: "On and off",
    disabled: "Disabled",
    loading: "Loading",
    loadingNote:
      "Work and success both show inside the button, and its width stays. Press it to see.",
    sizes: "Sizes",
    sizesNote:
      "36, 32, 28 and 24 px high. The corner follows the height alone.",
    iconSizes: "Sizes of icon buttons",
    saveIt: "Save",
    backToDraft: "Back to draft",
    cancelIt: "Cancel",
    details: "See details",
    later: "Later",
    sort: "Sort",
    remove: "Delete",
    revoke: "Revoke",
    leave: "Leave",
    overwrite: "Overwrite",
    review: "Review",
    summary: "Write a summary",
    start: "Start meeting",
    addItem: "Add item",
    next: "Continue",
    guide: "Read the guide",
    settings: "Settings",
    pin: "Pin",
    edit: "Edit",
    scene: "Actions of a dialog",
    sceneNote:
      "Buttons side by side share one width, and only one of them leads.",
    exportMinutes: "Export the minutes",
    close: "Close",
    sceneText:
      "Saves the decisions and follow-ups in a format you can share with everyone who attended.",
    more: "More",
    polish: "Refine summary",
    exportIt: "Export",
    advice: "Which one leads",
    adviceDo: "You can tell at a glance what to press.",
    adviceDont: "When both are heavy, you have to read them to choose.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <Button tone="primary">{t.saveIt}</Button>;
}

function Tones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone">
      <Button tone="primary">{t.saveIt}</Button>
      <Button tone="secondary">{t.backToDraft}</Button>
      <Button tone="ghost">{t.cancelIt}</Button>
      <Button tone="quiet">{t.details}</Button>
      <Button tone="plain">{t.later}</Button>
      <Button tone="danger">{t.remove}</Button>
      <Button tone="danger-soft">{t.revoke}</Button>
      <Button tone="danger-tint">{t.leave}</Button>
      <Button tone="warning">{t.overwrite}</Button>
      <Button tone="warning-soft">{t.review}</Button>
      <Button tone="ai">{t.summary}</Button>
    </Variants>
  );
}

function OnColour() {
  const t = useTexts(texts);
  return <Button tone="surface">{t.sort}</Button>;
}

function WithIcon() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="ghost" leading={<Icon icon={Plus} />}>
        {t.addItem}
      </Button>
      <Button tone="secondary" trailing={<Icon icon={ArrowRight} />}>
        {t.next}
      </Button>
    </div>
  );
}

function IconOnly() {
  const t = useTexts(texts);
  return (
    <IconButton label={t.settings}>
      <Icon icon={Settings} size={20} />
    </IconButton>
  );
}

function IconTones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone">
      <IconButton label={t.edit} tone="primary">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label={t.edit} tone="secondary">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label={t.edit} tone="ghost">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label={t.edit} tone="quiet">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label={t.edit} tone="plain">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label={t.remove} tone="danger">
        <Icon icon={Trash2} size={20} />
      </IconButton>
    </Variants>
  );
}

function AsLink() {
  const t = useTexts(texts);
  return (
    <Button
      tone="secondary"
      nativeButton={false}
      render={<a href="https://base-ui.com" />}
    >
      {t.guide}
    </Button>
  );
}

function Pressed() {
  const t = useTexts(texts);
  const [pinned, setPinned] = useState(true);
  return (
    <IconButton
      label={t.pin}
      tone="ghost"
      aria-pressed={pinned}
      onClick={() => setPinned(!pinned)}
    >
      <Icon icon={Pin} size={20} />
    </IconButton>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Button tone="primary" disabled>
      {t.saveIt}
    </Button>
  );
}

function Loading() {
  const t = useTexts(texts);
  const { state, run } = useFeedback();
  const save = () => new Promise<void>((done) => setTimeout(done, 1500));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      onClick={() => void run(save)}
    >
      {t.saveIt}
    </FeedbackButton>
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <Button tone="primary" size="regular">
        {t.start}
      </Button>
      <Button tone="primary" size="small">
        {t.start}
      </Button>
      <Button tone="primary" size="compact">
        {t.start}
      </Button>
      <Button tone="primary" size="tiny">
        {t.start}
      </Button>
    </Variants>
  );
}

function IconSizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <IconButton label={t.settings} size="regular">
        <Icon icon={Settings} size={20} />
      </IconButton>
      <IconButton label={t.settings} size="small">
        <Icon icon={Settings} size={16} />
      </IconButton>
      <IconButton label={t.settings} size="compact">
        <Icon icon={Settings} size={16} />
      </IconButton>
      <IconButton label={t.settings} size="tiny">
        <Icon icon={Settings} size={14} />
      </IconButton>
    </Variants>
  );
}

function DialogActions() {
  const t = useTexts(texts);
  return (
    <section style={{ display: "grid", gap: "var(--space-6)", width: 360 }}>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <strong>{t.exportMinutes}</strong>
        <IconButton label={t.close} tone="plain" size="small">
          <Icon icon={X} size={16} />
        </IconButton>
      </header>
      <p style={{ margin: 0 }}>{t.sceneText}</p>
      <footer style={{ display: "flex", gap: "var(--space-4)" }}>
        <IconButton label={t.more} tone="ghost">
          <Icon icon={MoreHorizontal} size={20} />
        </IconButton>
        <Button
          tone="ai"
          leading={<Icon icon={AgentIcon} />}
          style={{ flex: 1 }}
        >
          {t.polish}
        </Button>
        <Button
          tone="primary"
          leading={<Icon icon={Download} />}
          style={{ flex: 1 }}
        >
          {t.exportIt}
        </Button>
      </footer>
    </section>
  );
}

const pair = {
  display: "grid",
  gridAutoFlow: "column",
  gridAutoColumns: "1fr",
  gap: "var(--space-4)",
} as const;

export default function ButtonDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.tones} note={t.tonesNote} of={Tones} />
      <Example
        title={t.onColour}
        note={t.onColourNote}
        ground="desk"
        of={OnColour}
      />
      <Example title={t.withIcon} of={WithIcon} />
      <Example title={t.iconOnly} note={t.iconOnlyNote} of={IconOnly} />
      <Example title={t.iconTones} of={IconTones} />
      <Example title={t.link} note={t.linkNote} of={AsLink} />
      <Example title={t.pressed} of={Pressed} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.loading} note={t.loadingNote} of={Loading} />
      <Example title={t.sizes} note={t.sizesNote} of={Sizes} />
      <Example title={t.iconSizes} of={IconSizes} />
      <Example title={t.scene} note={t.sceneNote} of={DialogActions} />
      <Advice title={t.advice}>
        <DemoDo note={t.adviceDo}>
          <div style={pair}>
            <Button tone="ghost">{t.cancelIt}</Button>
            <Button tone="primary">{t.saveIt}</Button>
          </div>
        </DemoDo>
        <DemoDont note={t.adviceDont}>
          <div style={pair}>
            <Button tone="primary">{t.cancelIt}</Button>
            <Button tone="primary">{t.saveIt}</Button>
          </div>
        </DemoDont>
      </Advice>
    </Examples>
  );
}
