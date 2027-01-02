var e={texts:{basic:`Question unique`,basicNote:`Avec une seule question, le choix est envoyé aussitôt sans passer par un écran de relecture.`,multiple:`Choix multiples`,text:`Réponse libre`,several:`Plusieurs étapes`,severalNote:`Les questions défilent une par une et un récapitulatif permet de vérifier les réponses avant envoi.`,filled:`Réponses préremplies`,filledNote:`Préremplissez les réponses connues via defaultAnswers pour ne laisser que la relecture et l’envoi.`,earlier:`Réponses précédentes`,earlierNote:`Transmettez les réponses enregistrées à answers pour afficher leur résumé à la réouverture d’une conversation.`,only:`Choix fermés`,onlyNote:`Masquez la ligne de saisie libre lorsque la réponse doit obligatoirement figurer parmi les options.`,closed:`Répondu dans le fil`,closedNote:`Si l’utilisateur répond directement dans la zone de message en dessous, le questionnaire se ferme.`,again:`Rejouer`,format:`Quel format de document vous faut-il ?`,page:`Synthèse d’une page`,slides:`Support de présentation pour la réunion`,full:`Rapport complet avec sources`,transport:`Comment souhaitez-vous aller à Lyon ?`,transportNote:`La réunion commence jeudi à 13 h.`,morning:`TGV du matin`,morningNote:`Départ à 7 h 04, arrivée à 9 h 04.`,evening:`TGV la veille au soir`,eveningNote:`Ajoute une nuit d’hôtel.`,plane:`Vol du matin`,hotel:`Que doit proposer l’hôtel ?`,hotelMore:`Autre souhait, par ex. une salle de sport`,near:`À pied du lieu de réunion`,breakfast:`Petit-déjeuner inclus`,quiet:`Une chambre au calme pour travailler`,wishes:`Autre chose à prendre en compte ?`,wishesExample:`Par exemple, retour à Paris vendredi avant 15 h`,terms:`Dois-je réserver cet hôtel ?`,termsNote:`Ce tarif n’est ni échangeable ni remboursable.`,yes:`Accepter les conditions et réserver`,no:`Ne pas réserver`,gym:`Une salle de sport ouverte tôt`,message:`Finalement je participe à distance, inutile de réserver le déplacement.`},code:{basic:`import { Questionnaire } from "./ui/questionnaire";

export function Basic() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "format",
          question: "Quel format de document vous faut-il ?",
          kind: "single",
          options: [
            { value: "page", label: "Synthèse d’une page" },
            {
              value: "slides",
              label: "Support de présentation pour la réunion",
            },
            { value: "full", label: "Rapport complet avec sources" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,multiple:`import { Questionnaire } from "./ui/questionnaire";

export function Multiple() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "hotel",
          question: "Que doit proposer l’hôtel ?",
          kind: "multiple",
          placeholder: "Autre souhait, par ex. une salle de sport",
          options: [
            { value: "near", label: "À pied du lieu de réunion" },
            { value: "breakfast", label: "Petit-déjeuner inclus" },
            { value: "quiet", label: "Une chambre au calme pour travailler" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,"own-words":`import { Questionnaire } from "./ui/questionnaire";

export function OwnWords() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "wishes",
          question: "Autre chose à prendre en compte ?",
          kind: "text",
          optional: true,
          placeholder: "Par exemple, retour à Paris vendredi avant 15 h",
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,several:`import { useState } from "react";
import { Button } from "./ui/button";
import { Questionnaire } from "./ui/questionnaire";

export function Several() {
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Questionnaire
        key={round}
        style={{ justifySelf: "stretch" }}
        questions={[
          {
            id: "transport",
            question: "Comment souhaitez-vous aller à Lyon ?",
            note: "La réunion commence jeudi à 13 h.",
            kind: "single",
            options: [
              {
                value: "morning",
                label: "TGV du matin",
                note: "Départ à 7 h 04, arrivée à 9 h 04.",
              },
              {
                value: "evening",
                label: "TGV la veille au soir",
                note: "Ajoute une nuit d’hôtel.",
              },
              { value: "plane", label: "Vol du matin" },
            ],
          },
          {
            id: "hotel",
            question: "Que doit proposer l’hôtel ?",
            kind: "multiple",
            placeholder: "Autre souhait, par ex. une salle de sport",
            options: [
              { value: "near", label: "À pied du lieu de réunion" },
              { value: "breakfast", label: "Petit-déjeuner inclus" },
              { value: "quiet", label: "Une chambre au calme pour travailler" },
            ],
          },
          {
            id: "wishes",
            question: "Autre chose à prendre en compte ?",
            kind: "text",
            optional: true,
            placeholder: "Par exemple, retour à Paris vendredi avant 15 h",
          },
        ]}
        onSubmit={(answers) => console.log(answers)}
      />
      <Button tone="quiet" size="compact" onClick={() => setRound(round + 1)}>
        Rejouer
      </Button>
    </div>
  );
}`,filled:`import { Questionnaire } from "./ui/questionnaire";

export function Filled() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "transport",
          question: "Comment souhaitez-vous aller à Lyon ?",
          note: "La réunion commence jeudi à 13 h.",
          kind: "single",
          options: [
            {
              value: "morning",
              label: "TGV du matin",
              note: "Départ à 7 h 04, arrivée à 9 h 04.",
            },
            {
              value: "evening",
              label: "TGV la veille au soir",
              note: "Ajoute une nuit d’hôtel.",
            },
            { value: "plane", label: "Vol du matin" },
          ],
        },
        {
          id: "hotel",
          question: "Que doit proposer l’hôtel ?",
          kind: "multiple",
          placeholder: "Autre souhait, par ex. une salle de sport",
          options: [
            { value: "near", label: "À pied du lieu de réunion" },
            { value: "breakfast", label: "Petit-déjeuner inclus" },
            { value: "quiet", label: "Une chambre au calme pour travailler" },
          ],
        },
      ]}
      defaultAnswers={{
        transport: { chosen: ["evening"], text: "" },
        hotel: {
          chosen: ["near", "quiet"],
          text: "Une salle de sport ouverte tôt",
        },
      }}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,earlier:`import { Questionnaire } from "./ui/questionnaire";

export function Earlier() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "transport",
          question: "Comment souhaitez-vous aller à Lyon ?",
          note: "La réunion commence jeudi à 13 h.",
          kind: "single",
          options: [
            {
              value: "morning",
              label: "TGV du matin",
              note: "Départ à 7 h 04, arrivée à 9 h 04.",
            },
            {
              value: "evening",
              label: "TGV la veille au soir",
              note: "Ajoute une nuit d’hôtel.",
            },
            { value: "plane", label: "Vol du matin" },
          ],
        },
        {
          id: "hotel",
          question: "Que doit proposer l’hôtel ?",
          kind: "multiple",
          placeholder: "Autre souhait, par ex. une salle de sport",
          options: [
            { value: "near", label: "À pied du lieu de réunion" },
            { value: "breakfast", label: "Petit-déjeuner inclus" },
            { value: "quiet", label: "Une chambre au calme pour travailler" },
          ],
        },
        {
          id: "wishes",
          question: "Autre chose à prendre en compte ?",
          kind: "text",
          optional: true,
        },
      ]}
      answers={{
        transport: { chosen: ["evening"], text: "" },
        hotel: {
          chosen: ["near", "quiet"],
          text: "Une salle de sport ouverte tôt",
        },
      }}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,"only-options":`import { Questionnaire } from "./ui/questionnaire";

export function OnlyOptions() {
  return (
    <Questionnaire
      style={{ width: 560 }}
      questions={[
        {
          id: "terms",
          question: "Dois-je réserver cet hôtel ?",
          note: "Ce tarif n’est ni échangeable ni remboursable.",
          kind: "single",
          onlyOptions: true,
          options: [
            { value: "yes", label: "Accepter les conditions et réserver" },
            { value: "no", label: "Ne pas réserver" },
          ],
        },
      ]}
      onSubmit={(answers) => console.log(answers)}
    />
  );
}`,"answered-below":`import { useState } from "react";
import { Button } from "./ui/button";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import { Questionnaire } from "./ui/questionnaire";

export function AnsweredBelow() {
  const [round, setRound] = useState(0);
  const [closed, setClosed] = useState(false);
  const [message, setMessage] = useState(
    "Finalement je participe à distance, inutile de réserver le déplacement.",
  );
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: 592,
        height: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setRound(round + 1);
          setClosed(false);
          setMessage(
            "Finalement je participe à distance, inutile de réserver le déplacement.",
          );
        }}
      >
        Rejouer
      </Button>
      <ChatThread
        style={{ alignSelf: "stretch" }}
        footer={
          <Composer
            value={message}
            onValueChange={setMessage}
            onSend={() => {
              setClosed(true);
              setMessage("");
            }}
          />
        }
      >
        <ChatThreadItem message="questions">
          <Questionnaire
            key={round}
            closed={closed}
            questions={[
              {
                id: "transport",
                question: "Comment souhaitez-vous aller à Lyon ?",
                note: "La réunion commence jeudi à 13 h.",
                kind: "single",
                options: [
                  {
                    value: "morning",
                    label: "TGV du matin",
                    note: "Départ à 7 h 04, arrivée à 9 h 04.",
                  },
                  {
                    value: "evening",
                    label: "TGV la veille au soir",
                    note: "Ajoute une nuit d’hôtel.",
                  },
                  { value: "plane", label: "Vol du matin" },
                ],
              },
            ]}
            onSubmit={(answers) => console.log(answers)}
          />
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`}};export{e as default};