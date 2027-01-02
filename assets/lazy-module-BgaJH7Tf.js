var e={texts:{lazy:`Chargement différé`,lazyNote:`Survoler le bouton précharge l’éditeur pour qu’il s’ouvre aussitôt, sans afficher de skeleton.`,write:`Commencez à écrire ici.`,closed:`Éditeur fermé.`,close:`Fermer`,edit:`Modifier`},code:{"when-needed":`import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { type LazyModule, lazyModule, useLazyModule } from "./ui/lazy-module";
import { Skeleton } from "./ui/skeleton";
import { TextMorph } from "./ui/text-morph";

function Editor() {
  return <p style={{ margin: 0 }}>Commencez à écrire ici.</p>;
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
          text={open ? "Fermer" : "Modifier"}
          variants={["Fermer", "Modifier"]}
          align="center"
        />
      </Button>
      <Card style={{ width: 420, maxWidth: "100%" }}>
        {open ? <LazyEditor code={code} /> : "Éditeur fermé."}
      </Card>
    </div>
  );
}`}};export{e as default};