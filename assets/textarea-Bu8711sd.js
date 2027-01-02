var e={texts:{basic:`Exemple de base`,memo:`Le client vise une mise en ligne le mois prochain.
Envoyer deux options de devis en séparant la maintenance.
Associer l’équipe technique au prochain point.`,grows:`Hauteur automatique`,growsNote:`Le champ grandit au fil de la frappe jusqu’à maxRows, puis défile.`,fromOne:`Départ sur une ligne`,note:`Notes`,notePlaceholder:`Prendre une note rapide`,short:`Message court`,oneLine:`Commence sur une seule ligne et s’agrandit au fil de la saisie.`,minutes:`Compte rendu`,invalid:`Invalide`,reason:`Motif`,undecided:`À préciser`,readOnly:`Lecture seule`,lastNotes:`Notes précédentes`,disabled:`Désactivé`,locked:`Disponible à la fin de la réunion.`,scene:`Zone de commentaire`,sceneNote:`Appuyez sur ⌘ + Entrée pour envoyer.`,comment:`Commentaire`,write:`Écrire un commentaire`,send:`Envoyer`,none:`Aucun commentaire pour le moment`,left:e=>`${e} restant${e>1?`s`:``}`},code:{basic:`import { Textarea } from "./ui/textarea";

export function Basic() {
  return (
    <Textarea
      aria-label="Notes"
      placeholder="Prendre une note rapide"
      style={{ width: 440 }}
    />
  );
}`,"from-one-row":`import { Textarea } from "./ui/textarea";

export function FromOneRow() {
  return (
    <Textarea
      aria-label="Message court"
      minRows={1}
      maxRows={5}
      defaultValue="Commence sur une seule ligne et s’agrandit au fil de la saisie."
      style={{ width: 440 }}
    />
  );
}`,scrolling:`import { Textarea } from "./ui/textarea";

export function Scrolling() {
  return (
    <Textarea
      aria-label="Compte rendu"
      maxRows={5}
      defaultValue={[
        "Le client vise une mise en ligne le mois prochain.\\nEnvoyer deux options de devis en séparant la maintenance.\\nAssocier l’équipe technique au prochain point.",
        "Le client vise une mise en ligne le mois prochain.\\nEnvoyer deux options de devis en séparant la maintenance.\\nAssocier l’équipe technique au prochain point.",
        "Le client vise une mise en ligne le mois prochain.\\nEnvoyer deux options de devis en séparant la maintenance.\\nAssocier l’équipe technique au prochain point.",
      ].join("\\n")}
      style={{ width: 440 }}
    />
  );
}`,invalid:`import { Textarea } from "./ui/textarea";

export function Invalid() {
  return (
    <Textarea
      aria-label="Motif"
      aria-invalid
      minRows={2}
      defaultValue="À préciser"
      style={{ width: 440 }}
    />
  );
}`,"read-only":`import { Textarea } from "./ui/textarea";

export function ReadOnly() {
  return (
    <Textarea
      aria-label="Notes précédentes"
      readOnly
      minRows={2}
      defaultValue={
        "Le client vise une mise en ligne le mois prochain.\\nEnvoyer deux options de devis en séparant la maintenance.\\nAssocier l’équipe technique au prochain point."
      }
      style={{ width: 440 }}
    />
  );
}`,disabled:`import { Textarea } from "./ui/textarea";

export function Disabled() {
  return (
    <Textarea
      aria-label="Notes"
      disabled
      minRows={2}
      defaultValue="Disponible à la fin de la réunion."
      style={{ width: 440 }}
    />
  );
}`,commenting:`import { useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";

export function Commenting() {
  const [text, setText] = useState("");
  const [sent, setSent] = useState<string>();
  const send = () => {
    if (text.trim() === "") return;
    setSent(text.trim());
    setText("");
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 480 }}>
      <Textarea
        aria-label="Commentaire"
        placeholder="Écrire un commentaire"
        minRows={2}
        maxRows={8}
        maxLength={200}
        value={text}
        onValueChange={setText}
        onSubmit={send}
        footer={
          <>
            <span className="ui-tabular">{\`\${200 - text.length} restant\${200 - text.length > 1 ? "s" : ""}\`}</span>
            <Button
              tone="primary"
              size="small"
              disabled={text.trim() === ""}
              onClick={send}
            >
              Envoyer
            </Button>
          </>
        }
      />
      <p
        aria-live="polite"
        style={{
          margin: 0,
          padding: "0 var(--space-6)",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
          whiteSpace: "pre-wrap",
        }}
      >
        {sent ?? "Aucun commentaire pour le moment"}
      </p>
    </div>
  );
}`}};export{e as default};