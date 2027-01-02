var e={texts:{lazy:`預先延遲載入`,lazyNote:`滑鼠移入按鈕時即預先載入編輯器模組，點擊後可立即開啟，不會閃過載入骨架。`,write:`在這裡開始輸入內容。`,closed:`編輯器已關閉。`,close:`關閉`,edit:`編輯`},code:{"when-needed":`import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { type LazyModule, lazyModule, useLazyModule } from "./ui/lazy-module";
import { Skeleton } from "./ui/skeleton";
import { TextMorph } from "./ui/text-morph";

function Editor() {
  return <p style={{ margin: 0 }}>在這裡開始輸入內容。</p>;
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
  return Loaded === undefined ? (
    <Skeleton width={180} line="var(--leading-body)" />
  ) : (
    <Loaded />
  );
}

export function WhenNeeded() {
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
        <TextMorph
          text={open ? "關閉" : "編輯"}
          variants={["關閉", "編輯"]}
          align="center"
        />
      </Button>
      <Card style={{ width: 420, maxWidth: "100%" }}>
        {open ? <LazyEditor code={code} /> : "編輯器已關閉。"}
      </Card>
    </div>
  );
}`}};export{e as default};