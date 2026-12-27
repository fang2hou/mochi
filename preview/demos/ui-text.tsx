import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Toggle } from "../../registry/ui/toggle";
import { ToggleGroup } from "../../registry/ui/toggle-group";
import {
  UiTextProvider,
  useUiLanguage,
  useUiText,
} from "../../registry/ui/ui-text";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "内蔵テキスト", zh: "组件文案", en: "Localization" },
  group: "basics",
  order: 3,
};

export const texts = defineTexts({
  ja: {
    reload: "再読み込み",
    each: "対応言語",
    eachNote:
      "コンポーネント内の標準ラベルや日付の書式を、日本語・中国語・韓国語・英語・フランス語で切り替えます。",
    change: "言語の切り替え",
    changeNote:
      "UiTextProvider で全体の言語を指定し、必要な文言だけ prop で変更できます。",
    language: "言語",
    one: "文言の個別変更",
    without: "Provider なし",
  },
  zh: {
    reload: "重新加载",
    each: "五种语言",
    eachNote: "组件自带的五种语言文案都按母语习惯编写，不是逐字翻译。",
    change: "切换组件语言",
    changeNote: "用 UiTextProvider 设置组件语言，也可以按需覆盖个别文案。",
    language: "语言",
    one: "覆盖单条文案",
    without: "不使用 Provider",
  },
  en: {
    reload: "Reload",
    each: "Built-in locales",
    eachNote:
      "Built-in component labels come in English, Japanese, Chinese, Korean, and French, with matching date formats.",
    change: "Setting the locale",
    changeNote:
      "Wrap your app in UiTextProvider to set the language globally, or override individual labels via props.",
    language: "Language",
    one: "Overriding a single label",
    without: "Without a provider",
  },
});

const own = {
  ja: { close: "閉じる", previousMonth: "前の月", retry: "もう一度試す" },
  zh: { close: "关闭", previousMonth: "上个月", retry: "重试" },
  "zh-Hant": { close: "關閉", previousMonth: "上個月", retry: "再試一次" },
  ko: { close: "닫기", previousMonth: "이전 달", retry: "다시 시도" },
  fr: {
    close: "Fermer",
    previousMonth: "Mois précédent",
    retry: "Réessayer",
  },
  en: { close: "Close", previousMonth: "Previous month", retry: "Try again" },
};

function Sample({ retryLabel }: { readonly retryLabel?: string }) {
  const text = useUiText(own, { retry: retryLabel });
  return (
    <>
      <Button tone="ghost">{text.close}</Button>
      <Button tone="ghost">{text.previousMonth}</Button>
      <Button tone="secondary">{text.retry}</Button>
    </>
  );
}

function FourLanguages() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto minmax(0, 1fr)",
        alignItems: "center",
        gap: "var(--space-5) var(--space-8)",
      }}
    >
      <span>日本語</span>
      <UiTextProvider language="ja">
        <div
          lang="ja"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>中文</span>
      <UiTextProvider language="zh">
        <div
          lang="zh"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>繁體中文</span>
      <UiTextProvider language="zh-Hant">
        <div
          lang="zh-Hant"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>한국어</span>
      <UiTextProvider language="ko">
        <div
          lang="ko"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>Français</span>
      <UiTextProvider language="fr">
        <div
          lang="fr"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
      <span>English</span>
      <UiTextProvider language="en">
        <div
          lang="en"
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
    </div>
  );
}

function Switching() {
  const t = useTexts(texts);
  const [language, setLanguage] = useState("ja");
  return (
    <div
      style={{ display: "grid", gap: "var(--space-8)", justifyItems: "center" }}
    >
      <ToggleGroup
        label={t.language}
        value={[language]}
        onValueChange={([next]) => next && setLanguage(next)}
      >
        <Toggle value="ja">日本語</Toggle>
        <Toggle value="zh">中文</Toggle>
        <Toggle value="zh-Hant">繁體中文</Toggle>
        <Toggle value="ko">한국어</Toggle>
        <Toggle value="fr">Français</Toggle>
        <Toggle value="en">English</Toggle>
      </ToggleGroup>
      <UiTextProvider language={language}>
        <div
          lang={language}
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
        >
          <Sample />
        </div>
      </UiTextProvider>
    </div>
  );
}

function Replacing() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Sample retryLabel={t.reload} />
    </div>
  );
}

function CurrentLanguage() {
  return useUiLanguage();
}

function WithoutProvider() {
  return (
    <p style={{ margin: 0 }}>
      <code>html lang</code>{" "}
      <code>
        <CurrentLanguage />
      </code>
    </p>
  );
}

export default function UiTextDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.each} note={t.eachNote} of={FourLanguages} />
      <Example title={t.change} note={t.changeNote} of={Switching} />
      <Example title={t.one} of={Replacing} />
      <Example title={t.without} of={WithoutProvider} />
    </Examples>
  );
}
