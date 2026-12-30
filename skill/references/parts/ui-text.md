# ui-text

Set the locale for built-in text and date formatting with `UiTextProvider` or `<html lang>`. Built-in text is available in Japanese, Simplified Chinese, Traditional Chinese, Korean, French, and English. Unsupported languages use English. If Traditional Chinese text is not supplied, Chinese locales use Simplified Chinese. Server rendering requires `UiTextProvider` because `<html lang>` cannot be read on the server; without it, server-rendered HTML falls back to English.

Not for: your app’s own text.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz ui-text
```

Files: `ui-text.tsx`. Comes with: `locale`.

## Components

- `UiTextProvider`: `language: string`, `children: ReactNode`
  - `language`: Any language tag, such as "ja", "en-GB" or "zh-TW".

Also exports: `useUiLocale(given?: string): string`, `useUiLanguage(): UiLanguage`, `mergeUiText<Key extends string>( text: UiText<Key>, replaced: UiTextReplaced<NoInfer<Key>>, ): UiText<Key>`, `useUiText<Key extends string>( texts: UiTexts<Key>, replaced?: UiTextReplaced<NoInfer<Key>>, locale?: string, ): UiText<Key>`.

## Sample

```tsx
import { UiTextProvider } from "./ui-text";

<UiTextProvider language="ja">
  <div
    lang="ja"
    style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}
  >
    <Sample />
  </div>
</UiTextProvider>;
```
