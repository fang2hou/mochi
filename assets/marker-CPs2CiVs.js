var e={texts:{basic:`Exemple de base`,busy:`Action en cours`,action:`Avec bouton`,notes:`Avec icône`,notesNote:`Utilisez Marker pour les événements, repères horaires et coupures du fil qui ne sont pas des messages.`,busyNote:`Un marqueur actif affiche un reflet animé et annonce les changements d’état aux lecteurs d’écran.`,read:`3 fichiers lus`,joined:`Camille a rejoint la conversation`,working:`Vérification de l’agenda`,condensing:`Résumé de la conversation en cours`,stopped:`Réponse interrompue`,again:`Réessayer`,lines:`Séparateurs et repères`,unread:`Non lus`,saved:`Enregistré`,scene:`Dans un fil de discussion`,question:`Une salle de réunion est-elle libre vendredi à 14 h ?`,checking:`Vérification des salles de réunion`,checked:`Salles de réunion vérifiées`,answer:`La grande salle est prise, mais celle du deuxième étage est libre de 14 h à 16 h.`,tones:`Teintes`,moved:`Réunion déplacée à jeudi`,limit:`Plus que 3 réponses aujourd’hui`,lost:`Connexion au calendrier perdue`,summed:`Conversation résumée jusqu’ici`,checkpoint:`Point de reprise`,name:`Avant la répartition du tableau par service`,returned:`Revenu à l’état avant la répartition du tableau par service`,undo:`Annuler`,ask1:`Mets les ventes d’octobre à décembre dans un tableau.`,answer1:`Voici les ventes mensuelles réunies dans un tableau. Décembre est le meilleur mois, en hausse de 14 % par rapport à octobre.`,ask2:`Maintenant ventile ces chiffres par service.`,answer2:`Voici le détail par service. L’équipe commerciale 1 porte plus de la moitié de la progression.`,goBack:`Revenir à un point de reprise`,goBackNote:`Un clic sur le bouton restaure aussitôt l’état sans boîte de confirmation et propose d’annuler.`},code:{basic:`import { FileText } from "lucide-react";
import { Marker } from "./ui/marker";

export function Basic() {
  return <Marker icon={FileText}>3 fichiers lus</Marker>;
}`,"with-icon":`import { UserRound } from "lucide-react";
import { Marker } from "./ui/marker";
import { Spinner } from "./ui/spinner";

export function WithIcon() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)" }}>
      <Marker icon={UserRound}>Camille a rejoint la conversation</Marker>
      <Marker leading={<Spinner />} role="status">
        Résumé de la conversation en cours
      </Marker>
    </div>
  );
}`,tones:`import { Marker } from "./ui/marker";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Marker tone="neutral">Réponse interrompue</Marker>
      <Marker tone="info">Réunion déplacée à jeudi</Marker>
      <Marker tone="success">Salles de réunion vérifiées</Marker>
      <Marker tone="warning">Plus que 3 réponses aujourd’hui</Marker>
      <Marker tone="danger">Connexion au calendrier perdue</Marker>
      <Marker tone="ai">Conversation résumée jusqu’ici</Marker>
    </div>
  );
}`,working:`import { Marker } from "./ui/marker";

export function Working() {
  return <Marker working>Vérification de l’agenda</Marker>;
}`,"with-action":`import { RotateCw } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";

export function WithAction() {
  return (
    <Marker
      tone="neutral"
      action={
        <Button
          tone="quiet"
          size="tiny"
          leading={<Icon icon={RotateCw} size={14} />}
        >
          Réessayer
        </Button>
      }
    >
      Réponse interrompue
    </Marker>
  );
}`,lines:`import { Bookmark } from "lucide-react";
import { DateLabel } from "./ui/date-label";
import { Marker } from "./ui/marker";

export function Lines() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 560 }}>
      <Marker line>
        <DateLabel at={new Date(2026, 11, 24).getTime()} size="small" />
      </Marker>
      <Marker line>Non lus</Marker>
      <Marker line icon={Bookmark}>
        Enregistré
      </Marker>
    </div>
  );
}`,"return-point":`import { Checkpoint } from "./ui/marker";

export function ReturnPoint() {
  return (
    <Checkpoint
      name="Avant la répartition du tableau par service"
      at="14:32"
      onReturn={() => console.log("14:32")}
    />
  );
}`,"in-a-conversation":`import { RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { DateLabel } from "./ui/date-label";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";

export function InAConversation() {
  const [round, setRound] = useState(0);
  const [checking, setChecking] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setChecking(false), 4200);
    return () => window.clearTimeout(timer);
  }, [round]);
  return (
    <Conversation style={{ width: 560 }}>
      <Marker line>
        <DateLabel at={new Date(2026, 11, 24).getTime()} size="small" />
      </Marker>
      <Message from="user">
        <MessageContent>
          Une salle de réunion est-elle libre vendredi à 14 h ?
        </MessageContent>
      </Message>
      <Marker
        working={checking}
        tone={checking ? undefined : "success"}
        action={
          checking ? undefined : (
            <Button
              tone="quiet"
              size="tiny"
              leading={<Icon icon={RotateCw} size={14} />}
              onClick={() => {
                setChecking(true);
                setRound(round + 1);
              }}
            >
              Réessayer
            </Button>
          )
        }
      >
        {checking
          ? "Vérification des salles de réunion"
          : "Salles de réunion vérifiées"}
      </Marker>
      {!checking && (
        <Message from="agent">
          <MessageContent>
            La grande salle est prise, mais celle du deuxième étage est libre de
            14 h à 16 h.
          </MessageContent>
        </Message>
      )}
    </Conversation>
  );
}`,"going-back":`import { useState } from "react";
import { Checkpoint } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";
import { ToastProvider, useToast } from "./ui/toast";

export function GoingBack() {
  return (
    <ToastProvider>
      <Turns />
    </ToastProvider>
  );
}

function Turns() {
  const toast = useToast();
  const [returned, setReturned] = useState(false);
  const goBack = () => {
    setReturned(true);
    const id = toast.add({
      description:
        "Revenu à l’état avant la répartition du tableau par service",
      actionProps: {
        children: "Annuler",
        onClick: () => {
          toast.close(id);
          setReturned(false);
        },
      },
    });
  };
  return (
    <Conversation style={{ width: 640 }}>
      <Message from="user">
        <MessageContent>
          Mets les ventes d’octobre à décembre dans un tableau.
        </MessageContent>
      </Message>
      <Message from="agent">
        <MessageContent>
          Voici les ventes mensuelles réunies dans un tableau. Décembre est le
          meilleur mois, en hausse de 14 % par rapport à octobre.
        </MessageContent>
      </Message>
      <Checkpoint
        name="Avant la répartition du tableau par service"
        at="14:32"
        onReturn={returned ? undefined : goBack}
      />
      {!returned && (
        <>
          <Message from="user">
            <MessageContent>
              Maintenant ventile ces chiffres par service.
            </MessageContent>
          </Message>
          <Message from="agent">
            <MessageContent>
              Voici le détail par service. L’équipe commerciale 1 porte plus de
              la moitié de la progression.
            </MessageContent>
          </Message>
        </>
      )}
    </Conversation>
  );
}`}};export{e as default};