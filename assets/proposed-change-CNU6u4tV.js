var e={texts:{basic:`Accepter ou garder tel quel`,own:`Rédigé à la main`,ownNote:`Avec own, un passage écrit par l’utilisateur n’est remplacé que s’il valide cette modification précise.`,words:`Mot à mot ou valeur entière`,wordsNote:`Les mots sont comparés un par un ; whole remplace la valeur d’un seul bloc.`,added:`Ajouts et suppressions`,together:`Plusieurs modifications liées`,togetherNote:`La barre liste chaque endroit touché et le résultat obtenu.`,before:`L’atelier a lieu mardi à 9 h en salle 4.`,after:`L’atelier a lieu jeudi à 9 h en salle 4.`,reason:`Deux participants sont absents mardi.`,ownBefore:`Apportez votre tasse, nous avons du bon café.`,ownAfter:`Le café et les tasses sont fournis sur place.`,ownReason:`La nouvelle salle dispose d’une cuisine.`,price:`1 200 €`,priceAfter:`980 €`,lunch:`Le déjeuner est compris.`,taxi:`Les taxis sont réservés à l’avance.`,title:`Décaler à jeudi`,date:`Date`,invitation:`Invitation`,dateBefore:`Mardi 9 mars`,dateAfter:`Jeudi 11 mars`,invitationBefore:`Merci de répondre avant vendredi.`,invitationAfter:`Merci de répondre avant lundi.`,outcome:`Tout le monde est disponible`},code:{"take-or-leave":`import { useState } from "react";
import { ProposedChange } from "./ui/proposed-change";

export function TakeOrLeave() {
  const [state, setState] = useState<"open" | "taken" | "left">("open");
  return (
    <div style={{ width: 480 }}>
      {state === "open" ? (
        <ProposedChange
          before="L’atelier a lieu mardi à 9 h en salle 4."
          after="L’atelier a lieu jeudi à 9 h en salle 4."
          reason="Deux participants sont absents mardi."
          onTake={() => setState("taken")}
          onLeave={() => setState("left")}
        />
      ) : (
        <p style={{ margin: 0 }}>
          {state === "taken"
            ? "L’atelier a lieu jeudi à 9 h en salle 4."
            : "L’atelier a lieu mardi à 9 h en salle 4."}
        </p>
      )}
    </div>
  );
}`,"own-words":`import { useState } from "react";
import { ProposedChange } from "./ui/proposed-change";

export function OwnWords() {
  const [state, setState] = useState<"open" | "taken" | "left">("open");
  return (
    <div style={{ width: 480 }}>
      {state === "open" ? (
        <ProposedChange
          own
          before="Apportez votre tasse, nous avons du bon café."
          after="Le café et les tasses sont fournis sur place."
          reason="La nouvelle salle dispose d’une cuisine."
          onTake={() => setState("taken")}
          onLeave={() => setState("left")}
        />
      ) : (
        <p style={{ margin: 0 }}>
          {state === "taken"
            ? "Le café et les tasses sont fournis sur place."
            : "Apportez votre tasse, nous avons du bon café."}
        </p>
      )}
    </div>
  );
}`,"words-and-values":`import { ChangedText } from "./ui/proposed-change";

export function WordsAndValues() {
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 480 }}>
      <ChangedText
        before="L’atelier a lieu mardi à 9 h en salle 4."
        after="L’atelier a lieu jeudi à 9 h en salle 4."
      />
      <ChangedText whole before="1 200 €" after="980 €" />
    </div>
  );
}`,"added-and-removed":`import { ChangedText } from "./ui/proposed-change";

export function AddedAndRemoved() {
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 480 }}>
      <ChangedText before="" after="Le déjeuner est compris." />
      <ChangedText before="Les taxis sont réservés à l’avance." after="" />
    </div>
  );
}`,together:`import { useState } from "react";
import { ChangeSummary, ProposedChange } from "./ui/proposed-change";

export function Together() {
  const [open, setOpen] = useState<readonly string[]>(["date", "invitation"]);
  const [taken, setTaken] = useState<readonly string[]>([]);
  const settle = (id: string, isTaken: boolean) => {
    setOpen(open.filter((each) => each !== id));
    if (isTaken) setTaken([...taken, id]);
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 480 }}>
      {open.includes("date") ? (
        <ProposedChange
          before="Mardi 9 mars"
          after="Jeudi 11 mars"
          onTake={() => settle("date", true)}
          onLeave={() => settle("date", false)}
        />
      ) : (
        <span>{taken.includes("date") ? "Jeudi 11 mars" : "Mardi 9 mars"}</span>
      )}
      {open.includes("invitation") ? (
        <ProposedChange
          before="Merci de répondre avant vendredi."
          after="Merci de répondre avant lundi."
          onTake={() => settle("invitation", true)}
          onLeave={() => settle("invitation", false)}
        />
      ) : (
        <span>
          {taken.includes("invitation")
            ? "Merci de répondre avant lundi."
            : "Merci de répondre avant vendredi."}
        </span>
      )}
      {open.length > 0 && (
        <ChangeSummary
          title="Décaler à jeudi"
          places={[
            { id: "date", label: "Date" },
            { id: "invitation", label: "Invitation" },
          ].filter(({ id }) => open.includes(id))}
          outcome="Tout le monde est disponible"
          onTakeAll={() => {
            setTaken([...taken, ...open]);
            setOpen([]);
          }}
          onLeaveAll={() => setOpen([])}
        />
      )}
    </div>
  );
}`}};export{e as default};