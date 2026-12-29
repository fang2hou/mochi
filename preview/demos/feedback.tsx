import { ArrowRight, Copy, RefreshCw, Save } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  DrawnCheck,
  FeedbackButton,
  Thinking,
  useFeedback,
} from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: {
    ja: "フィードバックボタン",
    zh: "状态反馈按钮",
    en: "Feedback button",
  },
  group: "actions",
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    atRest: "待機中",
    workingTitle: "処理中",
    doneTitle: "完了",
    failedTitle: "失敗",
    failedNote: "スクリーンリーダーに通知され、すぐに押し直せます。",
    notSaved: "保存できませんでした",
    thinking: "処理中のドット",
    check: "完了のチェックマーク",
    states: "状態",
    statesNote:
      "処理中から完了までボタンの幅が変わらないため、周囲の要素がずれません。",
    saveChanges: "変更を保存",
    copy: "コピー",
    rewrite: "書き直す",
    alone: "パーツ単体",
    drafting: "下書きを作成中",
    working: "処理中",
    again: "もう一度再生",
    scene: "保存やコピーのボタン",
    sceneNote: "",
    saving: "保存中",
    saved: "保存しました",
    copyMinutes: "議事録をコピー",
    copying: "コピー中",
    copied: "コピーしました",
    summarise: "要約を作成",
    writing: "作成中",
    written: "作成しました",
  },
  zh: {
    basic: "基本用法",
    atRest: "默认",
    workingTitle: "处理中",
    doneTitle: "已完成",
    failedTitle: "失败",
    failedNote: "向屏幕阅读器播报失败状态，且可立即再次点击。",
    notSaved: "保存失败",
    thinking: "等待圆点",
    check: "完成对勾",
    states: "状态",
    statesNote: "从点击、处理到完成，按钮宽度保持不变。",
    saveChanges: "保存更改",
    copy: "复制",
    rewrite: "改写",
    alone: "单独使用",
    drafting: "正在起草",
    working: "处理中",
    again: "重新播放",
    scene: "异步操作按钮",
    sceneNote: "点击后在按钮内显示加载和完成对勾，边框闪动一次提示完成。",
    saving: "正在保存",
    saved: "已保存",
    copyMinutes: "复制会议纪要",
    copying: "正在复制",
    copied: "已复制",
    summarise: "生成摘要",
    writing: "正在生成",
    written: "已生成",
  },
  en: {
    basic: "Basic",
    atRest: "Idle",
    workingTitle: "Working",
    doneTitle: "Done",
    failedTitle: "Failed",
    failedNote:
      "Announces the failure to screen readers and can be pressed again right away.",
    notSaved: "Couldn’t save",
    thinking: "Loading dots",
    check: "Animated checkmark",
    states: "States",
    statesNote:
      "The button keeps a fixed width across idle, working, and done states so neighboring controls don’t shift.",
    saveChanges: "Save changes",
    copy: "Copy",
    rewrite: "Rewrite",
    alone: "Standalone",
    drafting: "Drafting",
    working: "Working",
    again: "Play again",
    scene: "Async actions",
    sceneNote:
      "Click any button to preview the spinner, checkmark, and subtle border flash on completion.",
    saving: "Saving",
    saved: "Saved",
    copyMinutes: "Copy notes",
    copying: "Copying",
    copied: "Copied",
    summarise: "Summarize",
    writing: "Summarizing",
    written: "Done",
  },
});

function Basic() {
  const t = useTexts(texts);
  const { state, run } = useFeedback();
  const save = () => new Promise<void>((done) => setTimeout(done, 1400));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      leading={<Icon icon={Save} />}
      onClick={() => void run(save)}
    >
      {t.saveChanges}
    </FeedbackButton>
  );
}

function AtRest() {
  const t = useTexts(texts);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="idle"
        leading={<Icon icon={Save} />}
      >
        {t.saveChanges}
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="idle"
        leading={<Icon icon={Copy} />}
      >
        {t.copy}
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="idle"
        trailing={<Icon icon={ArrowRight} />}
      >
        {t.rewrite}
      </FeedbackButton>
    </div>
  );
}

function Working() {
  const t = useTexts(texts);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="working"
        leading={<Icon icon={Save} />}
      >
        {t.saveChanges}
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="working"
        leading={<Icon icon={Copy} />}
      >
        {t.copy}
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="working"
        trailing={<Icon icon={ArrowRight} />}
      >
        {t.rewrite}
      </FeedbackButton>
    </div>
  );
}

function Done() {
  const t = useTexts(texts);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="done"
        leading={<Icon icon={Save} />}
      >
        {t.saveChanges}
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="done"
        leading={<Icon icon={Copy} />}
      >
        {t.copy}
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="done"
        trailing={<Icon icon={ArrowRight} />}
      >
        {t.rewrite}
      </FeedbackButton>
    </div>
  );
}

function Failed() {
  const t = useTexts(texts);
  const { state, run } = useFeedback();
  const save = async () => {
    await new Promise<void>((done) => setTimeout(done, 1400));
    throw new Error("No connection");
  };
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      failedLabel={t.notSaved}
      leading={<Icon icon={Save} />}
      onClick={() => void run(save)}
    >
      {t.saveChanges}
    </FeedbackButton>
  );
}

function ThinkingDots() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <Thinking label={t.drafting} />
      <Thinking aria-label={t.working} />
    </div>
  );
}

function Check() {
  const t = useTexts(texts);
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
      }}
    >
      <span
        key={round}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-5)",
          color: "var(--color-success)",
        }}
      >
        <DrawnCheck size={16} />
        <DrawnCheck />
      </span>
      <Button
        tone="quiet"
        size="compact"
        leading={<Icon icon={RefreshCw} />}
        onClick={() => setRound(round + 1)}
      >
        {t.again}
      </Button>
    </div>
  );
}

function ToTheEnd() {
  const t = useTexts(texts);
  const saving = useFeedback();
  const copying = useFeedback();
  const writing = useFeedback();
  const wait = (ms: number) =>
    new Promise<void>((done) => setTimeout(done, ms));
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback={saving.state}
        workingLabel={t.saving}
        doneLabel={t.saved}
        leading={<Icon icon={Save} />}
        onClick={() => void saving.run(() => wait(1400))}
      >
        {t.saveChanges}
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        feedback={copying.state}
        workingLabel={t.copying}
        doneLabel={t.copied}
        leading={<Icon icon={Copy} />}
        onClick={() => void copying.run(() => wait(200))}
      >
        {t.copyMinutes}
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        feedback={writing.state}
        workingLabel={t.writing}
        doneLabel={t.written}
        onClick={() => void writing.run(() => wait(2400))}
      >
        {t.summarise}
      </FeedbackButton>
    </div>
  );
}

export default function FeedbackDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.atRest} of={AtRest} />
      <Example title={t.workingTitle} note={t.statesNote} of={Working} />
      <Example title={t.doneTitle} of={Done} />
      <Example title={t.failedTitle} note={t.failedNote} of={Failed} />
      <Example title={t.thinking} of={ThinkingDots} />
      <Example title={t.check} of={Check} />
      <Example title={t.scene} note={t.sceneNote} of={ToTheEnd} />
    </Examples>
  );
}
