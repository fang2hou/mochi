var e={texts:{lazy:`지연 로딩`,lazyNote:`버튼에 마우스를 올리는 순간 편집기를 미리 불러오므로, 클릭했을 때 스켈레톤 깜빡임 없이 바로 열립니다.`,write:`여기에 내용을 입력하세요.`,closed:`편집기가 닫혀 있습니다.`,close:`닫기`,edit:`편집`},code:{"when-needed":`import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { type LazyModule, lazyModule, useLazyModule } from "./ui/lazy-module";
import { Skeleton } from "./ui/skeleton";
import { TextMorph } from "./ui/text-morph";

function Editor() {
  return <p style={{ margin: 0 }}>여기에 내용을 입력하세요.</p>;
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
          text={open ? "닫기" : "편집"}
          variants={["닫기", "편집"]}
          align="center"
        />
      </Button>
      <Card style={{ width: 420, maxWidth: "100%" }}>
        {open ? <LazyEditor code={code} /> : "편집기가 닫혀 있습니다."}
      </Card>
    </div>
  );
}`}};export{e as default};