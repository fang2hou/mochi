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

export const texts = defineTexts({
  ja: {
    basic: "基本",
    usage: "使用量を読み込めませんでした",
    scene: "アクション付き",
    sceneNote: "何が起きたかを簡潔に伝え、再試行などの次の操作を添えます。",
    retry: "再試行",
    failed: "議事録を書き出せませんでした",
    failedNote: "通信状況を確認してから、もう一度お試しください。",
  },
  zh: {
    basic: "基本用法",
    usage: "用量数据加载失败",
    scene: "导出失败",
    sceneNote: "写明出错原因，并附上重试等下一步操作。",
    retry: "重试",
    failed: "导出会议纪要失败",
    failedNote: "请检查网络后重试。",
  },
  en: {
    basic: "Basic",
    usage: "Failed to load usage",
    scene: "Failed export",
    sceneNote: "State clearly what failed and offer a direct recovery action.",
    retry: "Try again",
    failed: "Couldn’t export meeting notes",
    failedNote: "Check your connection and try again.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <ErrorBanner>{t.usage}</ErrorBanner>;
}

function ExportFailed() {
  const t = useTexts(texts);
  return (
    <ErrorBanner
      title={t.failed}
      style={{ width: 440 }}
      action={
        <Button tone="ghost" size="compact">
          {t.retry}
        </Button>
      }
    >
      {t.failedNote}
    </ErrorBanner>
  );
}

export default function ErrorBannerDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.scene} note={t.sceneNote} of={ExportFailed} />
    </Examples>
  );
}
