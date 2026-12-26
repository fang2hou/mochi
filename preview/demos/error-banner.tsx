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
    label: "ラベルの変更",
    labelNote:
      "先頭のラベルは言語設定に応じた既定値が表示され、badge で変更できます。",
    usage: "使用量を読み込めませんでした",
    offline: "オフライン",
    kept: "接続が戻るまで、変更はこの端末に保存されます",
    scene: "アクション付き",
    sceneNote: "何が起きたかを簡潔に伝え、再試行などの次の操作を添えます。",
    retry: "再試行",
    failed:
      "議事録を書き出せませんでした。通信状況を確認してから、もう一度お試しください。",
  },
  zh: {
    basic: "基本用法",
    label: "自定义徽标",
    labelNote: "左侧徽标默认跟随界面语言，也可以换成自己的文案。",
    usage: "用量数据加载失败",
    offline: "离线",
    kept: "网络恢复前，修改会先保存在本地",
    scene: "导出失败",
    sceneNote: "写明出错原因，并附上重试等下一步操作。",
    retry: "重试",
    failed: "导出会议纪要失败，请检查网络后重试。",
  },
  en: {
    basic: "Basic",
    label: "Custom badge",
    labelNote:
      "The leading badge is localized and can be overridden with badge.",
    usage: "Failed to load usage",
    offline: "Offline",
    kept: "Your edits stay on this device and sync once you’re back online",
    scene: "Failed export",
    sceneNote: "State clearly what failed and offer a direct recovery action.",
    retry: "Try again",
    failed:
      "Couldn’t export meeting notes. Check your connection and try again.",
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
