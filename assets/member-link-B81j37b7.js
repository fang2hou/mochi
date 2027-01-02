var e={texts:{link:`Associer une carte`,linkNote:`Saisissez 13 chiffres au choix ou appuyez sur le bouton de scan. onCheck s’exécute dès que le numéro est complet.`,problems:`Cas d’erreur`,problemsNote:`Le numéro reste toujours dans le champ pour éviter d’avoir à le retaper.`,checkDigit:`Fautes de frappe`,checkDigitNote:`Renseignez check dans rule uniquement si le programme publie le calcul de sa clé. Ici, le dernier chiffre attendu est 8.`,unlinking:`Dissocier et annuler`,advice:`Indiquer la cause de l’erreur`,adviceDo:`Préciser la raison du refus et conserver le numéro saisi.`,adviceDont:`Un message flou et un champ vidé obligent à deviner et à tout retaper.`,vague:`Une erreur est survenue.`,heading:`Associer une carte de fidélité`,programme:`Points Valprix`,second:`Espace Para`,shop:`Valprix`,linkIt:`Associer cette carte`,linkedCards:`Cartes associées`,linkedSince:`Associée le 12 mai 2026`,linkedLater:`Associée le 3 sept. 2026`,unlinked:`Dissociée`,unlink:`Dissocier`,undo:`Annuler`,digits:13,number:`2913048572164`,currency:`EUR`,points:640,worth:6.4},code:{"link-a-card":`import { useRef, useState } from "react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { MemberCard } from "./ui/member-card";
import { MemberLink, type MemberLinkState } from "./ui/member-link";

export function LinkACard() {
  const [number, setNumber] = useState("");
  const [state, setState] = useState<MemberLinkState>("idle");
  const asked = useRef(0);
  const { state: linking, run } = useFeedback();
  const check = () => {
    asked.current += 1;
    const question = asked.current;
    setState("checking");
    setTimeout(() => {
      if (question === asked.current) setState("found");
    }, 1100);
  };
  return (
    <Card style={{ width: 400 }}>
      <CardHeader>
        <CardTitle>Associer une carte de fidélité</CardTitle>
      </CardHeader>
      <MemberLink
        name="Points Valprix"
        value={number}
        rule={{ digits: 13 }}
        state={state}
        onValueChange={(next) => {
          asked.current += 1;
          setNumber(next);
          setState("idle");
        }}
        onCheck={check}
        onScan={() => {
          setNumber("2913048572164");
          check();
        }}
      >
        <MemberCard
          name="Points Valprix"
          color="var(--color-warning)"
          number={number}
          points={640}
          worth={6.4}
          currency="EUR"
        />
        <FeedbackButton
          tone="primary"
          feedback={linking}
          onClick={() =>
            void run(() => new Promise<void>((done) => setTimeout(done, 900)))
          }
        >
          Associer cette carte
        </FeedbackButton>
      </MemberLink>
    </Card>
  );
}`,problems:`import { MemberLink } from "./ui/member-link";

const nothing = () => undefined;

export function Problems() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <MemberLink
        state="taken"
        name="Points Valprix"
        value="2913048572164"
        rule={{ digits: 13 }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
      <MemberLink
        state="missing"
        name="Points Valprix"
        value="2913048572164"
        rule={{ digits: 13 }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
      <MemberLink
        state="down"
        name="Points Valprix"
        value="2913048572164"
        rule={{ digits: 13 }}
        onValueChange={nothing}
        onCheck={nothing}
        style={{ minHeight: 198 }}
      />
    </div>
  );
}`,"check-digit":`import { useState } from "react";
import { MemberLink } from "./ui/member-link";

const nothing = () => undefined;

export function CheckDigit() {
  const [number, setNumber] = useState("2938105746091");
  return (
    <MemberLink
      name="Valprix"
      value={number}
      rule={{ digits: 13, groups: [1, 6, 6], check: "ean" }}
      state="idle"
      onValueChange={setNumber}
      onCheck={nothing}
      style={{ width: 360 }}
    />
  );
}`,unlink:`import { useState } from "react";
import { Button } from "./ui/button";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Unlink() {
  const [unlinked, setUnlinked] = useState<readonly string[]>(["second"]);
  const cards = [
    { id: "first", name: "Points Valprix", note: "Associée le 12 mai 2026" },
    { id: "second", name: "Espace Para", note: "Associée le 3 sept. 2026" },
  ];
  return (
    <List divided aria-label="Cartes associées" style={{ width: 400 }}>
      {cards.map(({ id, name, note }) => {
        const isUnlinked = unlinked.includes(id);
        return (
          <ListItem key={id}>
            <ListRow render={<div />}>
              <ListText
                title={name}
                description={isUnlinked ? "Dissociée" : note}
              />
              <Button
                tone={isUnlinked ? "secondary" : "ghost"}
                size="small"
                style={{ minWidth: 88 }}
                onClick={() =>
                  setUnlinked(
                    isUnlinked
                      ? unlinked.filter((each) => each !== id)
                      : [...unlinked, id],
                  )
                }
              >
                {isUnlinked ? "Annuler" : "Dissocier"}
              </Button>
            </ListRow>
          </ListItem>
        );
      })}
    </List>
  );
}`}};export{e as default};