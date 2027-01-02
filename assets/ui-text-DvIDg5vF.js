var e={texts:{reload:`새로고침`,each:`기본 지원 언어`,eachNote:`컴포넌트 내장 문구는 한국어, 영어, 일본어, 중국어, 프랑스어를 지원하며 날짜 표기 형식도 언어에 맞게 바뀝니다.`,change:`언어 변경하기`,changeNote:`앱 전체를 UiTextProvider로 감싸 언어를 한 번에 지정하거나, 개별 컴포넌트의 prop으로 특정 문구만 덮어쓸 수 있습니다.`,language:`언어`,one:`개별 문구 덮어쓰기`,without:`Provider 없이 사용`},code:{"four-languages":`import { Button } from "./ui/button";
import { UiTextProvider, useUiText } from "./ui/ui-text";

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

export function FourLanguages() {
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
}`,switching:`import { useState } from "react";
import { Button } from "./ui/button";
import { Toggle, ToggleGroup } from "./ui/toggle";
import { UiTextProvider, useUiText } from "./ui/ui-text";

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

export function Switching() {
  const [language, setLanguage] = useState("ja");
  return (
    <div
      style={{ display: "grid", gap: "var(--space-8)", justifyItems: "center" }}
    >
      <ToggleGroup
        label="언어"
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
}`,replacing:`import { Button } from "./ui/button";
import { useUiText } from "./ui/ui-text";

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

export function Replacing() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Sample retryLabel="새로고침" />
    </div>
  );
}`,"without-provider":`import { useUiLanguage } from "./ui/ui-text";

function CurrentLanguage() {
  return useUiLanguage();
}

export function WithoutProvider() {
  return (
    <p style={{ margin: 0 }}>
      <code>html lang</code>{" "}
      <code>
        <CurrentLanguage />
      </code>
    </p>
  );
}`}};export{e as default};