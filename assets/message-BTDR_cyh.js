var e={texts:{withActions:`Actions sous la réponse`,writing:`Génération en cours`,withFile:`Avec pièce jointe`,withSources:`Étapes et citations`,turns:`Échange complet`,turnsNote:``,file:`Compte rendu réunion 22 déc.docx`,ask:`Relis ce compte rendu et sors-moi ce qui doit être fait d’ici la semaine prochaine.`,answer:`Cinq sujets ont été abordés en réunion, dont deux à boucler d’ici la semaine prochaine :`,point1:`Renvoyer le devis corrigé.`,rest1:` Pour Camille. Isoler la maintenance sur une ligne à part et l’envoyer au client avant le 29 décembre.`,point2:`Poser une option sur la salle.`,rest2:` Pour Thomas. Bloquer une salle de 80 places pour les deux journées.`,close:`Appelez le lieu en premier, l’accueil ferme plus tôt pour les fêtes. Les trois autres points attendront la réunion de janvier.`,step1:`Lecture du compte rendu complet`,step2:`Vérification des responsables dans l’agenda`,step3:`Consultation des horaires de fin d’année du lieu`,minutesTitle:`Réunion de préparation du 22 décembre`,minutesPlace:`Fichier joint`,minutesExcerpt:`Camille renvoie le devis d’ici le 29 décembre en séparant la ligne maintenance.`,venueTitle:`Guide de réservation des salles`,venuePlace:`Espace partagé d’équipe`,venueExcerpt:`Appeler pour poser une option. Dernier jour ouvré avant fermeture annuelle : le 28 décembre.`,scene:`Fil en cours d’écriture`,sceneNote:`Passez la prop streaming pendant la génération pour réserver la hauteur des actions et éviter tout décalage de mise en page à la fin.`,question:`Quel est le délai pour envoyer les notes de frais de déplacement ?`,reply:`Déposez-les dans les dix jours suivant votre retour. Une photo des justificatifs suffit si la date et le montant sont lisibles. En fin de mois, envoyez le dossier avant la clôture comptable pour être remboursé sur la paie suivante.`,nextQuestion:`Et si j’ai perdu un ticket ?`,nextReply:`Demandez d’abord un duplicata au commerçant. S’il ne peut pas en fournir, rédigez une attestation sur l’honneur avec la date, le montant, le nom de l’enseigne et le motif, faites-la signer par votre responsable et transmettez-la à la comptabilité. Joignez le relevé bancaire en cas de paiement par carte pour accélérer la validation.`,citing:`Sources dans une réponse`,citingNote:`Chaque [1] du texte devient une citation dès que le numéro est complet. « Réessayer » relance l’affichage progressif.`,cited:`Le devis révisé est attendu pour le 29 décembre, avec la maintenance sur une ligne à part.[1] La salle ne prend les options que par téléphone.[2]

Elle ferme après le 28 décembre : appelez-la d’abord et tout sera réglé avant les fêtes.[1][2]`},code:{basic:`import { Conversation, Message, MessageContent } from "./ui/message";

export function Basic() {
  return (
    <Conversation style={{ width: "100%", maxWidth: 640 }}>
      <Message from="user">
        <MessageContent>
          Quel est le délai pour envoyer les notes de frais de déplacement ?
        </MessageContent>
      </Message>
      <Message from="agent">
        <MessageContent>
          Déposez-les dans les dix jours suivant votre retour. Une photo des
          justificatifs suffit si la date et le montant sont lisibles. En fin de
          mois, envoyez le dossier avant la clôture comptable pour être
          remboursé sur la paie suivante.
        </MessageContent>
      </Message>
    </Conversation>
  );
}`,"with-actions":`import { useState } from "react";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
  MessageRating,
  MessageRetryButton,
  type Rating,
} from "./ui/message";

export function WithActions() {
  const [rating, setRating] = useState<Rating>();
  return (
    <Message from="agent" style={{ width: "100%", maxWidth: 640 }}>
      <MessageContent>
        Déposez-les dans les dix jours suivant votre retour. Une photo des
        justificatifs suffit si la date et le montant sont lisibles. En fin de
        mois, envoyez le dossier avant la clôture comptable pour être remboursé
        sur la paie suivante.
      </MessageContent>
      <MessageActions>
        <MessageCopyButton />
        <MessageRetryButton onClick={() => setRating(undefined)} />
        <MessageRating value={rating} onValueChange={setRating} />
      </MessageActions>
    </Message>
  );
}`,writing:`import { Message, MessageContent } from "./ui/message";

export function Writing() {
  return (
    <Message from="agent" streaming style={{ width: "100%", maxWidth: 640 }}>
      <MessageContent />
    </Message>
  );
}`,"with-file":`import { Attachment, AttachmentList } from "./ui/attachment";
import { Message, MessageContent } from "./ui/message";

export function WithFile() {
  return (
    <Message from="user" style={{ width: "100%", maxWidth: 640 }}>
      <AttachmentList>
        <Attachment name="Compte rendu réunion 22 déc.docx" bytes={96_000} />
      </AttachmentList>
      <MessageContent>
        Relis ce compte rendu et sors-moi ce qui doit être fait d’ici la semaine
        prochaine.
      </MessageContent>
    </Message>
  );
}`,"with-sources":`import { Message, MessageContent } from "./ui/message";
import { ProseCitations } from "./ui/prose";
import { AgentSteps } from "./ui/agent-steps";
import { SourceList } from "./ui/citation";

export function WithSources() {
  const minutes = {
    title: "Réunion de préparation du 22 décembre",
    place: "Fichier joint",
    excerpt:
      "Camille renvoie le devis d’ici le 29 décembre en séparant la ligne maintenance.",
  };
  const venue = {
    title: "Guide de réservation des salles",
    place: "Espace partagé d’équipe",
    excerpt:
      "Appeler pour poser une option. Dernier jour ouvré avant fermeture annuelle : le 28 décembre.",
    href: "#message",
  };
  return (
    <Message from="agent" style={{ width: "100%", maxWidth: 640 }}>
      <AgentSteps
        steps={[
          {
            id: "read",
            text: "Lecture du compte rendu complet",
            state: "done",
          },
          {
            id: "calendar",
            text: "Vérification des responsables dans l’agenda",
            state: "done",
          },
          {
            id: "venue",
            text: "Consultation des horaires de fin d’année du lieu",
            state: "done",
          },
        ]}
        durationMs={12_400}
      />
      <MessageContent>
        <ProseCitations sources={[minutes, venue]}>
          <p>
            Cinq sujets ont été abordés en réunion, dont deux à boucler d’ici la
            semaine prochaine :[1]
          </p>
          <ul>
            <li>
              <strong>Renvoyer le devis corrigé.</strong>
              {
                " Pour Camille. Isoler la maintenance sur une ligne à part et l’envoyer au client avant le 29 décembre."
              }
            </li>
            <li>
              <strong>Poser une option sur la salle.</strong>
              {
                " Pour Thomas. Bloquer une salle de 80 places pour les deux journées."
              }
            </li>
          </ul>
          <p>
            Appelez le lieu en premier, l’accueil ferme plus tôt pour les fêtes.
            Les trois autres points attendront la réunion de janvier.[2]
          </p>
        </ProseCitations>
      </MessageContent>
      <SourceList sources={[minutes, venue]} />
    </Message>
  );
}`,"sources-in-reply":`import { useEffect, useRef, useState } from "react";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
  MessageRetryButton,
} from "./ui/message";
import { ProseCitations } from "./ui/prose";

function useReply() {
  const [shown, setShown] = useState(0);
  const [writing, setWriting] = useState(false);
  const timer = useRef<number>(undefined);
  const stop = () => {
    window.clearInterval(timer.current);
    setWriting(false);
  };
  useEffect(() => () => window.clearInterval(timer.current), []);
  const start = (whole: number) => {
    window.clearInterval(timer.current);
    setShown(0);
    setWriting(true);
    const from = Date.now() + 1200;
    timer.current = window.setInterval(() => {
      const next = Math.max(0, Math.floor((Date.now() - from) / 90) * 3);
      setShown(next);
      if (next >= whole) stop();
    }, 90);
  };
  return { shown, writing, start, stop };
}

export function SourcesInReply() {
  const reply = useReply();
  const text = reply.writing
    ? "Le devis révisé est attendu pour le 29 décembre, avec la maintenance sur une ligne à part.[1] La salle ne prend les options que par téléphone.[2]\\n\\nElle ferme après le 28 décembre : appelez-la d’abord et tout sera réglé avant les fêtes.[1][2]".slice(
        0,
        reply.shown,
      )
    : "Le devis révisé est attendu pour le 29 décembre, avec la maintenance sur une ligne à part.[1] La salle ne prend les options que par téléphone.[2]\\n\\nElle ferme après le 28 décembre : appelez-la d’abord et tout sera réglé avant les fêtes.[1][2]";
  const sources = [
    {
      title: "Réunion de préparation du 22 décembre",
      place: "Fichier joint",
      excerpt:
        "Camille renvoie le devis d’ici le 29 décembre en séparant la ligne maintenance.",
    },
    {
      title: "Guide de réservation des salles",
      place: "Espace partagé d’équipe",
      excerpt:
        "Appeler pour poser une option. Dernier jour ouvré avant fermeture annuelle : le 28 décembre.",
    },
  ];
  return (
    <Message
      from="agent"
      streaming={reply.writing}
      style={{ width: "100%", maxWidth: 640 }}
    >
      <MessageContent>
        {text !== "" && (
          <ProseCitations sources={sources}>
            {text.split("\\n\\n").map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </ProseCitations>
        )}
      </MessageContent>
      <MessageActions>
        <MessageCopyButton />
        <MessageRetryButton onClick={() => reply.start(241)} />
      </MessageActions>
    </Message>
  );
}`,"carrying-on":`import { useEffect, useRef, useState } from "react";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
  MessageRetryButton,
} from "./ui/message";

function useReply() {
  const [shown, setShown] = useState(0);
  const [writing, setWriting] = useState(false);
  const timer = useRef<number>(undefined);
  const stop = () => {
    window.clearInterval(timer.current);
    setWriting(false);
  };
  useEffect(() => () => window.clearInterval(timer.current), []);
  const start = (whole: number) => {
    window.clearInterval(timer.current);
    setShown(0);
    setWriting(true);
    const from = Date.now() + 1200;
    timer.current = window.setInterval(() => {
      const next = Math.max(0, Math.floor((Date.now() - from) / 90) * 3);
      setShown(next);
      if (next >= whole) stop();
    }, 90);
  };
  return { shown, writing, start, stop };
}

export function CarryingOn() {
  const [asked, setAsked] = useState<string>();
  const [text, setText] = useState("Et si j’ai perdu un ticket ?");
  const reply = useReply();
  const answer =
    "Demandez d’abord un duplicata au commerçant. S’il ne peut pas en fournir, rédigez une attestation sur l’honneur avec la date, le montant, le nom de l’enseigne et le motif, faites-la signer par votre responsable et transmettez-la à la comptabilité. Joignez le relevé bancaire en cas de paiement par carte pour accélérer la validation.";
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        maxWidth: 640,
        height: 440,
      }}
    >
      <ChatThread
        streaming={reply.writing}
        footer={
          <Composer
            value={text}
            onValueChange={setText}
            working={reply.writing}
            onStop={reply.stop}
            onSend={(value) => {
              setAsked(value);
              setText("");
              reply.start(answer.length);
            }}
          />
        }
      >
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>
              Quel est le délai pour envoyer les notes de frais de déplacement ?
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply">
          <Message from="agent">
            <MessageContent>
              Déposez-les dans les dix jours suivant votre retour. Une photo des
              justificatifs suffit si la date et le montant sont lisibles. En
              fin de mois, envoyez le dossier avant la clôture comptable pour
              être remboursé sur la paie suivante.
            </MessageContent>
          </Message>
        </ChatThreadItem>
        {asked !== undefined && (
          <>
            <ChatThreadItem message="next-question" startsTurn>
              <Message from="user">
                <MessageContent>{asked}</MessageContent>
              </Message>
            </ChatThreadItem>
            <ChatThreadItem message="next-reply">
              <Message from="agent" streaming={reply.writing}>
                <MessageContent>{answer.slice(0, reply.shown)}</MessageContent>
                <MessageActions>
                  <MessageCopyButton />
                  <MessageRetryButton
                    onClick={() => reply.start(answer.length)}
                  />
                </MessageActions>
              </Message>
            </ChatThreadItem>
          </>
        )}
      </ChatThread>
    </div>
  );
}`}};export{e as default};