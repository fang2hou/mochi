var e={texts:{reload:`Actualiser`,each:`Langues intégrées`,eachNote:`Les libellés natifs des composants existent en français, anglais, japonais, chinois et coréen, avec les formats de date associés.`,change:`Choisir la langue`,changeNote:`Enveloppez l’application dans UiTextProvider pour fixer la langue globale, ou remplacez un libellé précis par prop.`,language:`Langue`,one:`Remplacer un seul libellé`,without:`Sans provider`},code:{"four-languages":`import { Button } from "./ui/button";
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
        label="Langue"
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
      <Sample retryLabel="Actualiser" />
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