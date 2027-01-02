var e={texts:{basic:`Exemple de base`,basicNote:`Cliquez sur un dossier pour le replier. Sans gestionnaire de clic, les lignes de fichiers ne sont pas interactives.`,open:`Fichiers cliquables`,openNote:`Passez un gestionnaire de clic pour ouvrir un diff ou un aperçu à la sélection d’un fichier.`,opened:`Ouvert`,nothing:`Aucun fichier ouvert pour l’instant.`,title:`Titre personnalisé`,heading:`Fichiers modifiés`,contract:`Contrats/2027/Contrat de prestation.docx`,secrecy:`Contrats/2027/Accord de confidentialité Atelier Rivage révisé v4.docx`,minutes:`Comptes rendus/Réunion décembre.md`,draft:`Comptes rendus/Brouillon réunion décembre.md`,month:`Ce mois-ci.xlsx`},code:{basic:`import { FileChanges } from "./ui/file-changes";

export function Basic() {
  return (
    <FileChanges
      style={{ width: 560 }}
      files={[
        { path: "site/pages/contact/form.tsx", added: 38, removed: 12 },
        { path: "site/pages/contact/thanks.tsx", change: "added", added: 27 },
        { path: "site/styles/form.css", added: 9, removed: 4 },
      ]}
    />
  );
}`,openable:`import { useState } from "react";
import { InlineMeta } from "./ui/metadata";
import { FileChanges } from "./ui/file-changes";

export function Openable() {
  const [opened, setOpened] = useState<string>();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-5)",
        width: 560,
      }}
    >
      <FileChanges
        files={[
          {
            path: "Contrats/2027/Contrat de prestation.docx",
            added: 24,
            removed: 9,
          },
          {
            path: "Contrats/2027/Accord de confidentialité Atelier Rivage révisé v4.docx",
            change: "added",
            added: 86,
          },
          { path: "Comptes rendus/Réunion décembre.md", added: 12, removed: 3 },
          {
            path: "Comptes rendus/Brouillon réunion décembre.md",
            change: "deleted",
            removed: 41,
          },
          { path: "Ce mois-ci.xlsx", added: 5 },
        ]}
        onOpenFile={(file) => setOpened(file.path)}
      />
      <p
        style={{
          margin: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
        }}
        aria-live="polite"
      >
        {opened === undefined ? (
          "Aucun fichier ouvert pour l’instant."
        ) : (
          <InlineMeta items={["Ouvert", opened]} />
        )}
      </p>
    </div>
  );
}`,"with-title":`import { FileChanges } from "./ui/file-changes";

export function WithTitle() {
  return (
    <FileChanges
      style={{ width: 560 }}
      title="Fichiers modifiés"
      files={[
        { path: "Comptes rendus/Réunion décembre.md", added: 12, removed: 3 },
      ]}
    />
  );
}`}};export{e as default};