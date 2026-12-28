import {
  ArrowRight,
  Bell,
  Download,
  MoreHorizontal,
  Pencil,
  Pin,
  Plus,
  Settings,
  ShoppingCart,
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
  group: "actions",
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    tones: "トーン",
    tonesNote:
      "primary は画面の主要な操作1つだけに使い、ほかは控えめなトーンにします。",
    onColour: "色付きの背景",
    onColourNote:
      "surface を指定すると白いボタンになり、色付きの背景でも埋もれません。",
    withIcon: "アイコン付き",
    iconOnly: "アイコンのみ",
    iconOnlyNote:
      "label に操作名を渡すと、ホバーやフォーカスでツールチップに表示されます。",
    iconTones: "アイコンボタンのトーン",
    link: "リンクにする",
    linkNote:
      "render に a 要素を渡すと、ボタンの見た目のままページ遷移に使えます。",
    pressed: "押された状態",
    disabled: "無効",
    loading: "読み込み中",
    loadingNote: "ボタンの幅を変えずに、処理中と完了の状態を表示します。",
    sizes: "サイズ",
    sizesNote:
      "高さは36px、32px、28px、24pxの4段階です。角丸は高さに応じて自動で決まります。",
    iconSizes: "アイコンボタンのサイズ",
    saveIt: "保存する",
    backToDraft: "下書きに戻す",
    cancelIt: "キャンセル",
    details: "詳細を見る",
    later: "あとで",
    sort: "並べ替え",
    remove: "削除する",
    revoke: "取り消す",
    leave: "退出",
    overwrite: "上書きする",
    review: "確認する",
    summary: "要約を作成",
    start: "会議を開始",
    addItem: "項目を追加",
    next: "次へ進む",
    guide: "使い方を見る",
    settings: "設定",
    pin: "ピン留め",
    edit: "編集",
    scene: "ダイアログのフッター",
    sceneNote: "並べるボタンは幅を揃え、主要な操作は1つに絞ります。",
    exportMinutes: "議事録を書き出す",
    close: "閉じる",
    sceneText:
      "決定事項とタスクをまとめた議事録を、参加者に共有できる形式で保存します。",
    more: "その他",
    polish: "要約を整える",
    exportIt: "書き出す",
    advice: "トーンの使い分け",
    adviceDo: "主要な操作だけを primary にします。",
    adviceDont:
      "primary を並べません。どちらが主要な操作かわからなくなります。",
    count: "件数付き",
    countNote:
      "スクリーンリーダーはlabelの後にcountを読み上げるため、件数がないときは省略します。",
    basket: "カート",
    news: "通知",
  },
  zh: {
    basic: "基本用法",
    tones: "色调",
    tonesNote: "同一组操作只保留一个 primary，其余用其他色调区分主次。",
    onColour: "用在有色背景上",
    onColourNote: "surface 会显示为白底按钮，适合放在有色背景上。",
    withIcon: "带图标",
    iconOnly: "纯图标按钮",
    iconOnlyNote: "用 label 设置无障碍名称，悬停或聚焦时也会作为文字提示显示。",
    iconTones: "图标按钮色调",
    link: "渲染为链接",
    linkNote: "需要跳转页面时，向 render 传入 a 元素即可保留按钮样式。",
    pressed: "保持按下",
    disabled: "禁用",
    loading: "加载中",
    loadingNote: "加载和完成状态都在按钮内显示，按钮宽度保持不变。",
    sizes: "尺寸",
    sizesNote: "高度分别为 36、32、28、24 px，圆角随尺寸调整。",
    iconSizes: "图标按钮尺寸",
    saveIt: "保存",
    backToDraft: "转为草稿",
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
    scene: "对话框底部按钮",
    sceneNote: "并排按钮等宽，只留一个主操作。",
    exportMinutes: "导出会议纪要",
    close: "关闭",
    sceneText: "把会上定下的事和待办整理成纪要，导出后可以直接发给参会人。",
    more: "更多",
    polish: "润色摘要",
    exportIt: "导出",
    advice: "只放一个主按钮",
    adviceDo: "只留一个 primary，一眼就能看出主操作。",
    adviceDont: "不要并排放置多个 primary，以免用户难以分辨主操作。",
    count: "带数量",
    countNote: "屏幕阅读器会在label之后朗读count，没有数量时请省略。",
    basket: "购物车",
    news: "通知",
  },
  en: {
    basic: "Basic",
    tones: "Tones",
    tonesNote:
      "Use primary for the single main action, and subtler tones for the rest.",
    onColour: "On colored backgrounds",
    onColourNote:
      "Use surface when you need a white button on a colored background.",
    withIcon: "With icon",
    iconOnly: "Icon only",
    iconOnlyNote: "Pass label to set the accessible name and hover tooltip.",
    iconTones: "Icon button tones",
    link: "As a link",
    linkNote:
      "Pass an <a> tag to the render prop when linking to another page.",
    pressed: "Pressed state",
    disabled: "Disabled",
    loading: "Loading",
    loadingNote:
      "The button keeps its width while showing loading and completion states.",
    sizes: "Sizes",
    sizesNote:
      "Buttons come in 36, 32, 28, and 24 px heights, with corner radius scaled to match.",
    iconSizes: "Icon button sizes",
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
    summary: "Write summary",
    start: "Start meeting",
    addItem: "Add item",
    next: "Continue",
    guide: "Read the guide",
    settings: "Settings",
    pin: "Pin",
    edit: "Edit",
    scene: "Dialog footer",
    sceneNote:
      "In a dialog footer, buttons split the width evenly and only one is primary.",
    exportMinutes: "Export meeting notes",
    close: "Close",
    sceneText:
      "Exports decisions and action items ready to share with everyone who attended.",
    more: "More",
    polish: "Refine summary",
    exportIt: "Export",
    advice: "Guidelines",
    adviceDo: "Use primary only for the main action.",
    adviceDont: "Don’t put two primary buttons side by side.",
    count: "With count",
    countNote:
      "Screen readers announce count after label, so omit it when there is nothing to count.",
    basket: "Cart",
    news: "Notifications",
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

function WithCount() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <IconButton label={t.news} tone="plain" count={3}>
        <Icon icon={Bell} size={20} />
      </IconButton>
      <IconButton label={t.basket} count={2}>
        <Icon icon={ShoppingCart} size={20} />
      </IconButton>
    </div>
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
      <Example title={t.count} note={t.countNote} of={WithCount} />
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
