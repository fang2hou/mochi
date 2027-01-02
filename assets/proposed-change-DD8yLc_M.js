var e={texts:{inText:`Une modification à la fois dans un texte`,inTextNote:`Une seule proposition est ouverte ; les autres se limitent à un soulignement et à un repère en marge, sans gêner la lecture.`,thanks:`Nous tenons à vous exprimer notre profonde gratitude pour la confiance que vous nous témoignez.`,thanksAfter:`Merci de votre confiance.`,thanksReason:`La même idée, avec des mots de tous les jours.`,hours:`Dès le mois prochain, nos lignes restent ouvertes une heure de plus. Le samedi aussi, vous `,hoursWord:`avez la faculté de nous joindre par téléphone`,hoursWordAfter:`pouvez nous appeler`,hoursWordReason:`Plus proche de la langue parlée.`,hoursEnd:`.`,omitted:`Par ailleurs, faute de place, les raisons de ce changement ne sont pas exposées dans le présent avis.`,omittedReason:`Il dit seulement qu’il ne dira rien : il ne manquera à personne.`,left:e=>e===1?`1 suggestion`:`${e} suggestions`,screen:`Voir dans un éditeur`,basic:`Accepter ou garder tel quel`,own:`Rédigé à la main`,ownNote:`Avec own, un passage écrit par l’utilisateur n’est remplacé que s’il valide cette modification précise.`,words:`Mot à mot ou valeur entière`,wordsNote:`Les mots sont comparés un par un ; whole remplace la valeur d’un seul bloc.`,added:`Ajouts et suppressions`,together:`Plusieurs modifications liées`,togetherNote:`La barre liste chaque endroit touché et le résultat obtenu.`,before:`L’atelier a lieu mardi à 9 h en salle 4.`,after:`L’atelier a lieu jeudi à 9 h en salle 4.`,reason:`Deux participants sont absents mardi.`,ownBefore:`Apportez votre tasse, nous avons du bon café.`,ownAfter:`Le café et les tasses sont fournis sur place.`,ownReason:`La nouvelle salle dispose d’une cuisine.`,price:`1 200 €`,priceAfter:`980 €`,lunch:`Le déjeuner est compris.`,taxi:`Les taxis sont réservés à l’avance.`,title:`Décaler à jeudi`,date:`Date`,invitation:`Invitation`,dateBefore:`Mardi 9 mars`,dateAfter:`Jeudi 11 mars`,invitationBefore:`Merci de répondre avant vendredi.`,invitationAfter:`Merci de répondre avant lundi.`,outcome:`Tout le monde est disponible`},code:{"in-text":`import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ChangeBar } from "./ui/change-bar";
import { Icon } from "./ui/icon";
import { Prose } from "./ui/prose";
import { changeKeys, ProposedChanges } from "./ui/change-in-text";
import { ProposedChange } from "./ui/proposed-change";
import { ScrollArea } from "./ui/scroll-area";

export function InText() {
  const [current, setCurrent] = useState<string | undefined>("thanks");
  const [states, setStates] = useState<
    Readonly<Record<string, "open" | "taken" | "left">>
  >({ thanks: "open", hours: "open", omitted: "open" });
  const open = [
    { id: "thanks", label: "Merci de votre confiance." },
    { id: "hours", label: "pouvez nous appeler" },
    {
      id: "omitted",
      label: "Il dit seulement qu’il ne dira rien : il ne manquera à personne.",
    },
  ].filter(({ id }) => states[id] === "open");
  const settle = (id: string, state: "taken" | "left") => {
    const at = open.findIndex((each) => each.id === id);
    setStates({ ...states, [id]: state });
    setCurrent((open[at + 1] ?? open.find((each) => each.id !== id))?.id);
  };
  const step = (by: 1 | -1) => {
    const at = open.findIndex(({ id }) => id === current);
    setCurrent(open[(Math.max(at, 0) + by + open.length) % open.length]?.id);
  };
  return (
    <ScrollArea
      style={{ height: 400 }}
      foot={
        <ChangeBar
          showsKeys
          title={
            open.length === 1 ? "1 suggestion" : \`\${open.length} suggestions\`
          }
          places={open}
          current={current}
          onCurrentChange={setCurrent}
          onTakeAll={() => {
            setStates({ thanks: "taken", hours: "taken", omitted: "taken" });
            setCurrent(undefined);
          }}
          onLeaveAll={() => {
            setStates({ thanks: "left", hours: "left", omitted: "left" });
            setCurrent(undefined);
          }}
        />
      }
      onKeyDown={changeKeys({
        onNext: () => step(1),
        onPrevious: () => step(-1),
        onTake: () => current !== undefined && settle(current, "taken"),
        onLeave: () => current !== undefined && settle(current, "left"),
      })}
    >
      <div
        style={{
          maxWidth: 560,
          margin: "0 auto",
          padding: "var(--space-12) 0",
        }}
      >
        <ProposedChanges
          showsKeys
          current={current}
          onCurrentChange={setCurrent}
          style={{ paddingInline: "42px 16px" }}
        >
          <Prose>
            <p>
              <ProposedChange
                id="thanks"
                unit="sentence"
                before="Nous tenons à vous exprimer notre profonde gratitude pour la confiance que vous nous témoignez."
                after="Merci de votre confiance."
                reason="La même idée, avec des mots de tous les jours."
                state={states["thanks"] ?? "open"}
                onTake={() => settle("thanks", "taken")}
                onLeave={() => settle("thanks", "left")}
              />
            </p>
            <p>
              {
                "Dès le mois prochain, nos lignes restent ouvertes une heure de plus. Le samedi aussi, vous "
              }
              <ProposedChange
                id="hours"
                unit="word"
                before="avez la faculté de nous joindre par téléphone"
                after="pouvez nous appeler"
                reason="Plus proche de la langue parlée."
                state={states["hours"] ?? "open"}
                onTake={() => settle("hours", "taken")}
                onLeave={() => settle("hours", "left")}
              />
              .
            </p>
            <p>
              <ProposedChange
                id="omitted"
                unit="paragraph"
                before="Par ailleurs, faute de place, les raisons de ce changement ne sont pas exposées dans le présent avis."
                after=""
                reason="Il dit seulement qu’il ne dira rien : il ne manquera à personne."
                state={states["omitted"] ?? "open"}
                onTake={() => settle("omitted", "taken")}
                onLeave={() => settle("omitted", "left")}
              />
            </p>
          </Prose>
        </ProposedChanges>
        <div style={{ padding: "var(--space-10) 42px 0" }}>
          <Button
            tone="secondary"
            size="small"
            trailing={<Icon icon={ArrowRight} />}
            nativeButton={false}
            render={<a href="#/writing-with-agent" />}
          >
            Voir dans un éditeur
          </Button>
        </div>
      </div>
    </ScrollArea>
  );
}`,"take-or-leave":`import { useState } from "react";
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