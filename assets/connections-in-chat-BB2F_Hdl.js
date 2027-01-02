var e={texts:{exampleWorking:`Associer en cours de tâche`,exampleChoice:`Pour cette conversation`,chatTitle:`Réunion avec Thomas`,again:`Recommencer`,write:`Écrire un message`,question:`Trouvez une heure avec Thomas cette semaine et réservez une salle.`,needs:`Pour voir vos disponibilités communes, j’ai besoin d’accéder à votre agenda.`,reads:`Peut voir`,readsValue:`Événements, invités et salles`,changes:`Peut modifier`,changesValue:`Créer des événements après votre accord`,duration:`Durée`,durationValue:`Jusqu’à dissociation`,connect:`Associer`,notNow:`Pas maintenant`,agreed:`Accepté`,declined:`Non associé`,without:`Entendu. Indiquez-moi deux ou trois créneaux qui vous conviennent et j’écrirai à Thomas.`,waiting:`En attente de votre connexion`,cancel:`Annuler`,cancelled:`Connexion annulée`,tryAgain:`Réessayer`,connectedAs:e=>`Agenda associé au compte ${e}`,stepDays:`Comparer les deux agendas`,stepRoom:`Chercher une salle libre`,answer:`Jeudi de 14 h à 15 h vous convient à tous les deux, et la salle Chêne est libre. Voulez-vous que j’envoie l’invitation ?`,choose:`Services et skills`,chooseCount:e=>`Services et skills, ${e} activés`,services:`Services`,skills:`Skills`,calendar:`Agenda`,mail:`Messagerie`,drive:`Stockage cloud`,report:`Rapport hebdomadaire`,minutes:`Compte rendu`,connectMore:`Associer un service`},code:{"connect-while-working":`import { CalendarDays, RotateCw } from "lucide-react";
import { useEffect, useState } from "react";
import { AgentStepList, type AgentStepState } from "./ui/agent-steps";
import { Approval, type Decision } from "./ui/approval";
import { Button, IconButton } from "./ui/button";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Message, MessageContent } from "./ui/message";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";

type Stage =
  | "asks"
  | "refused"
  | "signingIn"
  | "cancelled"
  | "connected"
  | "looking"
  | "answered";

const next: Readonly<Partial<Record<Stage, readonly [Stage, number]>>> = {
  signingIn: ["connected", 2600],
  connected: ["looking", 900],
  looking: ["answered", 2000],
};

const chatFrame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: "100dvh",
} as const;

export function ConnectWhileWorking() {
  const [stage, setStage] = useState<Stage>("asks");
  const [decision, setDecision] = useState<Decision>();
  const [round, setRound] = useState(0);
  useEffect(() => {
    const following = next[stage];
    if (following === undefined) return undefined;
    const [then, after] = following;
    const timer = window.setTimeout(() => setStage(then), after);
    return () => window.clearTimeout(timer);
  }, [stage]);
  const isConnected = ["connected", "looking", "answered"].includes(stage);
  const looks: AgentStepState =
    stage === "looking" ? "running" : stage === "answered" ? "done" : "waiting";
  return (
    <div style={chatFrame}>
      <PageHeader>
        <PageTitle title="Réunion avec Thomas" />
        <PageHeaderActions>
          <IconButton
            label="Recommencer"
            tooltipAlign="end"
            onClick={() => {
              setStage("asks");
              setDecision(undefined);
              setRound(round + 1);
            }}
          >
            <Icon icon={RotateCw} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
      <ChatThread
        key={round}
        streaming={stage === "looking"}
        footer={
          <Composer onSend={() => undefined} placeholder="Écrire un message" />
        }
      >
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>
              Trouvez une heure avec Thomas cette semaine et réservez une salle.
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="request">
          <Approval
            request="Pour voir vos disponibilités communes, j’ai besoin d’accéder à votre agenda."
            facts={[
              ["Peut voir", "Événements, invités et salles"],
              ["Peut modifier", "Créer des événements après votre accord"],
              ["Durée", "Jusqu’à dissociation"],
            ]}
            hideReply
            allowLabel="Associer"
            refuseLabel="Pas maintenant"
            allowedText="Accepté"
            refusedText="Non associé"
            decision={decision}
            onDecide={(answer) => {
              setDecision(answer);
              setStage(answer === "refused" ? "refused" : "signingIn");
            }}
          />
        </ChatThreadItem>
        {stage === "refused" && (
          <ChatThreadItem message="without">
            <Message from="agent">
              <MessageContent>
                Entendu. Indiquez-moi deux ou trois créneaux qui vous
                conviennent et j’écrirai à Thomas.
              </MessageContent>
            </Message>
          </ChatThreadItem>
        )}
        {decision === "allowed" && (
          <ChatThreadItem message="sign-in">
            {isConnected ? (
              <Marker tone="success">
                Agenda associé au compte maya@example.com
              </Marker>
            ) : stage === "cancelled" ? (
              <Marker
                tone="neutral"
                action={
                  <Button
                    tone="secondary"
                    size="compact"
                    onClick={() => setStage("signingIn")}
                  >
                    Réessayer
                  </Button>
                }
              >
                Connexion annulée
              </Marker>
            ) : (
              <Marker
                working
                icon={CalendarDays}
                action={
                  <Button
                    tone="quiet"
                    size="compact"
                    onClick={() => setStage("cancelled")}
                  >
                    Annuler
                  </Button>
                }
              >
                En attente de votre connexion
              </Marker>
            )}
          </ChatThreadItem>
        )}
        {(stage === "looking" || stage === "answered") && (
          <ChatThreadItem message="work">
            <AgentStepList
              steps={[
                { id: "days", state: looks, text: "Comparer les deux agendas" },
                {
                  id: "room",
                  state: stage === "answered" ? "done" : "waiting",
                  text: "Chercher une salle libre",
                },
              ]}
            />
          </ChatThreadItem>
        )}
        {stage === "answered" && (
          <ChatThreadItem message="answer">
            <Message from="agent">
              <MessageContent>
                Jeudi de 14 h à 15 h vous convient à tous les deux, et la salle
                Chêne est libre. Voulez-vous que j’envoie l’invitation ?
              </MessageContent>
            </Message>
          </ChatThreadItem>
        )}
      </ChatThread>
    </div>
  );
}`,"for-this-conversation":`import {
  Blocks,
  CalendarDays,
  FileChartColumn,
  FolderOpen,
  Mail,
  NotebookPen,
  Plus,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Composer } from "./ui/composer";
import { Icon } from "./ui/icon";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuGroupLabel,
  MenuSeparator,
  MenuTrigger,
} from "./ui/menu";

export function ForThisConversation() {
  const [calendar, setCalendar] = useState(true);
  const [mail, setMail] = useState(false);
  const [drive, setDrive] = useState(true);
  const [report, setReport] = useState(true);
  const [minutes, setMinutes] = useState(false);
  const count = [calendar, mail, drive, report, minutes].filter(Boolean).length;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        width: 640,
        height: 440,
      }}
    >
      <Composer
        onSend={() => undefined}
        placeholder="Écrire un message"
        tools={
          <Menu>
            <MenuTrigger
              render={
                <Button
                  tone="quiet"
                  size="small"
                  leading={<Icon icon={Blocks} />}
                  aria-label={\`Services et skills, \${String(count)} activ\\xE9s\`}
                />
              }
            >
              <span className="ui-tabular">{count}</span>
            </MenuTrigger>
            <MenuContent align="start" side="top" label="Services et skills">
              <MenuGroup>
                <MenuGroupLabel>Services</MenuGroupLabel>
                <MenuCheckboxItem
                  checked={calendar}
                  onCheckedChange={setCalendar}
                >
                  <Icon icon={CalendarDays} />
                  Agenda
                </MenuCheckboxItem>
                <MenuCheckboxItem checked={mail} onCheckedChange={setMail}>
                  <Icon icon={Mail} />
                  Messagerie
                </MenuCheckboxItem>
                <MenuCheckboxItem checked={drive} onCheckedChange={setDrive}>
                  <Icon icon={FolderOpen} />
                  Stockage cloud
                </MenuCheckboxItem>
              </MenuGroup>
              <MenuSeparator />
              <MenuGroup>
                <MenuGroupLabel>Skills</MenuGroupLabel>
                <MenuCheckboxItem checked={report} onCheckedChange={setReport}>
                  <Icon icon={FileChartColumn} />
                  Rapport hebdomadaire
                </MenuCheckboxItem>
                <MenuCheckboxItem
                  checked={minutes}
                  onCheckedChange={setMinutes}
                >
                  <Icon icon={NotebookPen} />
                  Compte rendu
                </MenuCheckboxItem>
              </MenuGroup>
              <MenuSeparator />
              <MenuItem>
                <Icon icon={Plus} />
                Associer un service
              </MenuItem>
            </MenuContent>
          </Menu>
        }
      />
    </div>
  );
}`}};export{e as default};