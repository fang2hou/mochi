import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Card } from "../../registry/ui/card";
import {
  type LazyModule,
  lazyModule,
  useLazyModule,
} from "../../registry/ui/lazy-module";
import { Skeleton } from "../../registry/ui/skeleton";
import { StableWidthText } from "../../registry/ui/stable-width-text";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "遅延読み込み", zh: "懒加载", en: "Lazy loading" },
  group: "motion",
  order: 3,
};

const texts = defineTexts({
  ja: {
    lazy: "オンデマンド読み込みとプリロード",
    lazyNote:
      "ホバー時点でプリロードを開始します。読み込み済みのコンポーネントはスケルトンのちらつきなしに即座に描画されます。",
    write: "本文を入力できます。",
    closed: "編集画面は閉じています。",
    close: "閉じる",
    edit: "編集する",
  },
  zh: {
    lazy: "懒加载",
    lazyNote: "悬停时预加载，代码就绪后立即渲染，不会闪现骨架屏。",
    write: "可以输入正文了。",
    closed: "编辑界面已关闭。",
    close: "关闭",
    edit: "编辑",
  },
  en: {
    lazy: "Lazy loading",
    lazyNote:
      "Preloads on hover and renders loaded modules immediately without flashing a skeleton.",
    write: "Start typing here.",
    closed: "Editor closed.",
    close: "Close",
    edit: "Edit",
  },
});

function Editor() {
  const t = useTexts(texts);
  return <p style={{ margin: 0 }}>{t.write}</p>;
}

const slowEditor = () =>
  lazyModule(
    () =>
      new Promise<typeof Editor>((resolve) => {
        window.setTimeout(() => resolve(Editor), 1200);
      }),
  );

function LazyEditor({ code }: { readonly code: LazyModule<typeof Editor> }) {
  const Loaded = useLazyModule(code);
  return Loaded === undefined ? <Skeleton width={180} line={22} /> : <Loaded />;
}

function WhenNeeded() {
  const t = useTexts(texts);
  const [code, setCode] = useState(slowEditor);
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Button
        tone="ghost"
        onPointerEnter={() => void code.preload()}
        onClick={() => {
          if (open) setCode(slowEditor);
          setOpen(!open);
        }}
      >
        <StableWidthText
          current={open ? t.close : t.edit}
          variants={[t.close, t.edit]}
          align="center"
        />
      </Button>
      <Card style={{ width: 420, maxWidth: "100%" }}>
        {open ? <LazyEditor code={code} /> : t.closed}
      </Card>
    </div>
  );
}

export default function LazyModuleDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.lazy} note={t.lazyNote} ground="desk" of={WhenNeeded} />
    </Examples>
  );
}
