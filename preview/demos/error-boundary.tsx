import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { ErrorBoundary } from "../../registry/ui/error-boundary";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "エラーバウンダリ", zh: "错误边界", en: "Error boundary" },
  group: "layout",
  order: 16,
};

const texts = defineTexts({
  ja: {
    card: "カードフレーム",
    dialog: "ダイアログ内のエラー",
    words: "カスタムエラー文言",
    dialogNote:
      "ダイアログではエラーをトーストで通知し、開き直すと再試行します。",
    message: "利用状況を読み込めませんでした",
    again: "読み込み直す",
    kept: "エラー境界の分離",
    keptNote:
      "ほかの部分はそのまま使えます。再試行すると、その部分だけを再マウントします。",
    usage: "利用状況",
    usageText: "今月は128件の文書を作成しました。",
    raise: "エラーを起こす",
    custom: "カスタムフレーム",
  },
  zh: {
    card: "卡片容器",
    dialog: "对话框内降级",
    words: "自定义文案",
    dialogNote: "对话框出错时弹出 Toast，重开即重试。",
    message: "使用情况加载失败",
    again: "重新加载",
    kept: "局部错误隔离",
    keptNote: "其余区域照常可用，重试时只重新渲染出错的部分。",
    usage: "使用情况",
    usageText: "本月创建了 128 份文档。",
    raise: "触发错误",
    custom: "自定义外框",
  },
  en: {
    card: "Framed as a card",
    dialog: "In a dialog",
    words: "Your own words",
    dialogNote: "A dialog leaves a toast, and opening it again tries again.",
    message: "The usage is not available",
    again: "Load again",
    kept: "Isolated error",
    keptNote:
      "Everything else goes on working. Trying again draws only this part anew.",
    usage: "Usage",
    usageText: "128 documents this month.",
    raise: "Cause an error",
    custom: "A frame of your own",
  },
});

function Usage({ broken }: { readonly broken: boolean }) {
  const t = useTexts(texts);
  if (broken) throw new Error("The usage has no total");
  return <p>{t.usageText}</p>;
}

const column = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-6)",
  width: 480,
} as const;

function Basic() {
  const t = useTexts(texts);
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        {t.raise}
      </Button>
      <ErrorBoundary
        id="usage"
        name={t.usage}
        frame="bar"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}

function AsCard() {
  const t = useTexts(texts);
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        {t.raise}
      </Button>
      <ErrorBoundary
        id="usage"
        name={t.usage}
        frame="card"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}

function FromDialog() {
  const t = useTexts(texts);
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        {t.raise}
      </Button>
      <ErrorBoundary
        id="usage"
        name={t.usage}
        frame="dialog"
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}

function OwnWords() {
  const t = useTexts(texts);
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        {t.raise}
      </Button>
      <ErrorBoundary
        id="usage"
        name={t.usage}
        frame="bar"
        message={t.message}
        retryLabel={t.again}
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}

function OwnFrame() {
  const t = useTexts(texts);
  const [broken, setBroken] = useState(false);
  return (
    <div style={column}>
      <Button tone="danger-soft" size="small" onClick={() => setBroken(true)}>
        {t.raise}
      </Button>
      <ErrorBoundary
        id="usage"
        name={t.usage}
        frame={(notice) => (
          <Card>
            <CardHeader>
              <CardTitle>{t.usage}</CardTitle>
            </CardHeader>
            {notice}
          </Card>
        )}
        onRetry={() => setBroken(false)}
      >
        {() => <Usage broken={broken} />}
      </ErrorBoundary>
    </div>
  );
}

export default function ErrorBoundaryDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.kept} note={t.keptNote} ground="desk" of={Basic} />
      <Example title={t.card} ground="desk" of={AsCard} />
      <Example
        title={t.dialog}
        note={t.dialogNote}
        ground="desk"
        of={FromDialog}
      />
      <Example title={t.words} ground="desk" of={OwnWords} />
      <Example title={t.custom} ground="desk" of={OwnFrame} />
    </Examples>
  );
}
