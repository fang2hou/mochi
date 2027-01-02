var e={texts:{emptyTitle:`Vide`,hint:`Saisir le titre de la réunion`,click:`Cliquer pour modifier`,clickNote:`Un clic active l’édition sur place sans décalage de mise en page. Validez avec Entrée ou un clic extérieur, annulez avec Échap.`,title:`Titre`,wraps:`Texte sur plusieurs lignes`,name:`Titre de la réunion`,kickoff:`Lancement de la V2`,point:`À valider`,question:`Confirmer la date cible de mise en ligne, le passage de relais à l’équipe technique et le raccordement aux outils existants.`,selection:`Sélection`,selectionNote:`La sélection du texte adopte des coins arrondis au lieu du rectangle brut du navigateur.`,agenda:`Sujet`,plans:`Revoir l’organisation de l’équipe au T3 et les postes ouverts`},code:{title:`import { useState } from "react";
import { InlineEdit } from "./ui/inline-edit";

const plain = {
  flex: 1,
  margin: 0,
  padding: 0,
  border: 0,
  background: "none",
  font: "inherit",
  textAlign: "start",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  cursor: "text",
} as const;

export function Title() {
  const [text, setText] = useState("Lancement de la V2");
  const [editing, setEditing] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        fontSize: "var(--text-subtitle)",
        lineHeight: "var(--leading-title)",
        fontWeight: 700,
      }}
    >
      {editing ? (
        <InlineEdit
          label="Titre de la réunion"
          initial={text}
          selectAll
          onSave={(next) => {
            setEditing(false);
            if (next.trim() !== "") setText(next.trim());
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <button
          type="button"
          className="ui-touch ui-typed"
          style={plain}
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}`,wrapping:`import { useState } from "react";
import { InlineEdit } from "./ui/inline-edit";

const plain = {
  flex: 1,
  margin: 0,
  padding: 0,
  border: 0,
  background: "none",
  font: "inherit",
  textAlign: "start",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  cursor: "text",
} as const;

export function Wrapping() {
  const [text, setText] = useState(
    "Confirmer la date cible de mise en ligne, le passage de relais à l’équipe technique et le raccordement aux outils existants.",
  );
  const [editing, setEditing] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        lineHeight: "var(--leading-heading)",
      }}
    >
      {editing ? (
        <InlineEdit
          label="À valider"
          initial={text}
          onSave={(next) => {
            setEditing(false);
            if (next.trim() !== "") setText(next.trim());
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <button
          type="button"
          className="ui-touch ui-typed"
          style={plain}
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}`,empty:`import { InlineEdit } from "./ui/inline-edit";

export function Empty() {
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        lineHeight: "var(--leading-heading)",
      }}
    >
      <InlineEdit
        label="Titre de la réunion"
        initial=""
        placeholder="Saisir le titre de la réunion"
        focusOnMount={false}
        saveOnBlur={false}
      />
    </div>
  );
}`,selection:`import { InlineEdit } from "./ui/inline-edit";

export function Selection() {
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        lineHeight: "var(--leading-heading)",
      }}
    >
      <InlineEdit
        label="Sujet"
        initial="Revoir l’organisation de l’équipe au T3 et les postes ouverts"
        focusOnMount={false}
        saveOnBlur={false}
      />
    </div>
  );
}`}};export{e as default};