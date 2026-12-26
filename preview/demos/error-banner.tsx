import { Button } from "../../registry/ui/button";
import { ErrorBanner } from "../../registry/ui/error-banner";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "エラーバナー", zh: "错误提示条", en: "Error banner" },
  group: "display",
  order: 11,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    label: "カスタムバッジ",
    labelNote: "先頭のラベルはロケールに従い、badge で変更できます。",
    usage: "使用量を読み込めませんでした",
    offline: "オフライン",
    kept: "接続が戻るまで、変更はこの端末に保存されます",
    scene: "アクション付き",
    sceneNote: "何が起きたかを伝え、次の操作を添えます。",
    retry: "再試行",
    failed:
      "議事録を書き出せませんでした。通信状況を確認してから、もう一度お試しください。",
  },
  zh: {
    basic: "基本用法",
    label: "自定义徽标",
    labelNote: "前置徽标跟随界面语言，也可替换。",
    usage: "未能读取用量",
    offline: "离线",
    kept: "恢复连接之前，更改会保存在本机",
    scene: "导出失败",
    sceneNote: "说明出错原因，并提供下一步操作。",
    retry: "重试",
    failed: "未能导出会议纪要。请检查网络后重试。",
  },
  en: {
    basic: "Basic",
    label: "Label",
    labelNote:
      "The label in front follows the language of the page and can be replaced.",
    usage: "The usage could not be loaded",
    offline: "Offline",
    kept: "Changes stay on this device until you are back online",
    scene: "An export that failed",
    sceneNote: "Say what happened, and offer the next step.",
    retry: "Try again",
    failed:
      "The minutes could not be exported. Check your connection and try again.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <ErrorBanner>{t.usage}</ErrorBanner>;
}

function OwnLabel() {
  const t = useTexts(texts);
  return <ErrorBanner badge={t.offline}>{t.kept}</ErrorBanner>;
}

function ExportFailed() {
  const t = useTexts(texts);
  return (
    <ErrorBanner
      style={{ width: 440 }}
      action={
        <Button tone="ghost" size="small">
          {t.retry}
        </Button>
      }
    >
      {t.failed}
    </ErrorBanner>
  );
}

export default function ErrorBannerDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.label} note={t.labelNote} of={OwnLabel} />
      <Example title={t.scene} note={t.sceneNote} of={ExportFailed} />
    </Examples>
  );
}
