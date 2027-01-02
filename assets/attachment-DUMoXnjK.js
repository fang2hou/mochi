var e={texts:{basic:`Exemple de base`,longName:`Nom de fichier long`,retry:`Échec avec nouvel essai`,sizes:`Tailles`,sizesNote:`Les noms longs sont tronqués au milieu pour laisser visibles la version, la date et l’extension.`,picture:`Image`,uploading:`Envoi en cours`,preparing:`Préparation`,failed:`Échec`,scene:`Plusieurs fichiers`,sceneNote:`Un fichier peut être retiré même pendant son envoi.`,restore:`Réinitialiser`,tooLarge:`Dépasse 20 Mo`,contract:`Contrat de prestation.pdf`,expenses:`Notes_de_frais_Region_Nord_2026_S2_Final_v3.xlsx`,slides:`Présentation comité.pptx`,recording:`Point hebdo 22 déc.m4a`,photo:`Tableau blanc salle B.jpg`,archive:`Factures des trois dernières années.zip`},code:{basic:`import { Attachment } from "./ui/attachment";

export function Basic() {
  return (
    <Attachment
      name="Contrat de prestation.pdf"
      bytes={842_000}
      onOpen={() => console.log("open")}
    />
  );
}`,"long-name":`import { Attachment } from "./ui/attachment";

export function LongName() {
  return (
    <Attachment
      name="Notes_de_frais_Region_Nord_2026_S2_Final_v3.xlsx"
      bytes={2_440_000}
    />
  );
}`,sizes:`import { Attachment } from "./ui/attachment";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Attachment
        size="regular"
        name="Contrat de prestation.pdf"
        bytes={842_000}
      />
      <Attachment
        size="compact"
        name="Contrat de prestation.pdf"
        bytes={842_000}
      />
    </div>
  );
}`,picture:`import { Attachment } from "./ui/attachment";

const picture = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#8fa3b0" d="M0 0h64v64H0z"/><path fill="#f7f5ef" d="M6 10h52v36H6z"/><path fill="#f2c94c" d="M12 16h11v11H12z"/><path fill="#e88a7d" d="M27 20h11v11H27z"/><path fill="#7fb69a" d="M42 15h11v11H42z"/><path stroke="#5b6b75" stroke-width="2" d="M12 36h30M12 41h20"/><path fill="#6b5a4a" d="M0 52h64v12H0z"/></svg>',
)}\`;

export function Picture() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Attachment
        size="regular"
        name="Tableau blanc salle B.jpg"
        bytes={4_100_000}
        thumbnail={picture}
        onOpen={() => console.log("open")}
      />
      <Attachment
        size="compact"
        name="Tableau blanc salle B.jpg"
        bytes={4_100_000}
        thumbnail={picture}
        onRemove={() => console.log("remove")}
      />
    </div>
  );
}`,uploading:`import { Attachment } from "./ui/attachment";

export function Uploading() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Attachment
        size="regular"
        name="Présentation comité.pptx"
        progress={64}
        onRemove={() => console.log("remove")}
      />
      <Attachment
        size="compact"
        name="Présentation comité.pptx"
        progress={64}
        onRemove={() => console.log("remove")}
      />
    </div>
  );
}`,preparing:`import { Attachment } from "./ui/attachment";

export function Preparing() {
  return (
    <Attachment
      name="Point hebdo 22 déc.m4a"
      progress={null}
      onRemove={() => console.log("remove")}
    />
  );
}`,"too-large":`import { Attachment } from "./ui/attachment";

export function TooLarge() {
  return (
    <Attachment
      name="Factures des trois dernières années.zip"
      failed="Dépasse 20 Mo"
      onRemove={() => console.log("remove")}
    />
  );
}`,retry:`import { useState } from "react";
import { Attachment } from "./ui/attachment";

export function Retry() {
  const [failed, setFailed] = useState(true);
  return (
    <Attachment
      name="Contrat de prestation.pdf"
      failed={failed}
      progress={failed ? undefined : null}
      onRetry={() => setFailed(false)}
      onRemove={() => setFailed(true)}
    />
  );
}`,"several-files":`import { useEffect, useState } from "react";
import { Attachment, AttachmentList } from "./ui/attachment";
import { Button } from "./ui/button";

export function SeveralFiles() {
  const chosen = [
    { name: "Notes_de_frais_Region_Nord_2026_S2_Final_v3.xlsx", progress: 12 },
    { name: "Présentation comité.pptx", progress: 9 },
    { name: "Point hebdo 22 déc.m4a", progress: 6 },
  ];
  const [files, setFiles] = useState(chosen);
  useEffect(() => {
    const timer = window.setInterval(
      () =>
        setFiles((all) =>
          all.map((file) => ({
            ...file,
            progress: Math.min(100, file.progress + 7),
          })),
        ),
      400,
    );
    return () => window.clearInterval(timer);
  }, []);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-6)",
        width: 520,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => setFiles(chosen)}
        style={{ justifySelf: "center" }}
      >
        Réinitialiser
      </Button>
      <AttachmentList>
        {files.map(({ name, progress }) => (
          <Attachment
            key={name}
            name={name}
            bytes={3_240_000}
            progress={progress < 100 ? progress : undefined}
            onRemove={() =>
              setFiles((all) => all.filter((file) => file.name !== name))
            }
          />
        ))}
      </AttachmentList>
    </div>
  );
}`}};export{e as default};