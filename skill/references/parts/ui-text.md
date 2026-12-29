# ui-text

Localizes built-in UI strings (Japanese, Chinese, Korean, French, or English fallback) and sets the date locale via `UiTextProvider` or `<html lang>` alone. Server rendering requires `UiTextProvider` because `<html lang>` cannot be read on the server; without it, server-rendered HTML falls back to English.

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
