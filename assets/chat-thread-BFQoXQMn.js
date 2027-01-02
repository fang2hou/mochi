var e={texts:{basic:`Exemple de base`,live:`Réponse en continu`,liveNote:`Chaque nouveau prompt se fixe en haut pendant que la réponse s’affiche, et le défilement automatique s’arrête dès que vous remontez.`,thinking:`Réflexion`,question:`Que faut-il pour référencer un nouveau fournisseur ?`,answer:`Il vous faut sa raison sociale, son adresse, un RIB et le nom d’un interlocuteur. Vérifiez les coordonnées bancaires à partir d’un RIB officiel ou d’une facture.`,draft:`Comment se passe le référencement étape par étape ?`,reply:[`Le référencement d’un fournisseur passe par un contrôle comptable puis par la validation de votre direction. Comptez au moins trois jours ouvrés.`,`Remplissez d’abord le formulaire de demande, joignez un RIB et envoyez le tout à la comptabilité. Indiquez la raison sociale exacte : les noms abrégés sont généralement refusés.`,`La comptabilité vérifie le titulaire du compte et s’assure que le fournisseur n’existe pas déjà dans notre base. Cela prend un à deux jours, et un jour de plus sur les trois derniers jours du mois lors de l’envoi des factures.`,`Dès validation par votre responsable, vous recevez une notification et pouvez sélectionner le fournisseur dans vos bons de commande et factures.`,`En cas d’urgence, précisez la date souhaitée et le motif. Et si la première commande dépasse 10 000 €, joignez directement le contrat pour regrouper les deux contrôles.`],long:`Chargement des messages précédents`,longNote:`Les messages plus anciens s’ajoutent en haut sans faire sauter votre position de lecture.`,first:`Première question chargée`,lastWeek:`Jeudi dernier`,ask:`Combien de commandes avons-nous reçues hier ?`,report:(e,t)=>t>=0?`${e} commandes reçues hier, soit ${t} de plus que le jour ouvré précédent.`:`${e} commandes reçues hier, soit ${-t} de moins que le jour ouvré précédent.`,remarks:[`Les expéditions partent dans les temps.`,`Un article arrive en stock bas ; l’entrepôt vérifie la date du prochain réapprovisionnement.`,`Deux clients souhaitent modifier leurs quantités. En les rappelant ce matin, l’envoi du jour peut encore être ajusté.`,`Aucune commande urgente n’a été passée.`],questions:`Aller à une question`,questionsNote:`Le bouton en haut à droite liste toutes les questions ; en choisir une fait défiler la conversation jusqu’à elle.`,room:`Salle de réunion`,yesterday:`Hier`,today:`Aujourd’hui`,seats:`Combien de personnes tiennent dans la pièce vide du troisième étage ?`,buying:`Nous aimerions y mettre un écran, une caméra et un tableau blanc. Si le budget du mois n’en couvre que deux, lesquels acheter en premier et lequel peut attendre le printemps ?`,approval:`Qui doit valider la commande ?`,ready:`Quand pourrons-nous utiliser la salle ?`,seatsReply:`Huit autour d’une table, ou douze sans l’armoire. La pièce mesure 4,2 m sur 5,6 m et la porte s’ouvre vers l’extérieur.`,buyingReply:`Commencez par l’écran et la caméra : la moitié de vos réunions ont au moins un participant à distance. En attendant, le tableau à roulettes de la réserve fera l’affaire.`,approvalReply:`Votre responsable de service, car le montant dépasse 1 000 €. Joignez le devis à la demande pour n’avoir qu’une seule validation.`,readyReply:`Vers le 20 janvier. Comptez dix jours de livraison et une demi-journée d’installation.`},code:{basic:`import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function Basic() {
  return (
    <div style={{ ...frame, height: 280 }}>
      <ChatThread>
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>
              Que faut-il pour référencer un nouveau fournisseur ?
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <Message from="agent">
            <MessageContent>
              Il vous faut sa raison sociale, son adresse, un RIB et le nom d’un
              interlocuteur. Vérifiez les coordonnées bancaires à partir d’un
              RIB officiel ou d’une facture.
            </MessageContent>
          </Message>
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`,"from-question-to-answer":`import { useEffect, useState } from "react";
import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
import { Composer } from "./ui/composer";
import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
} from "./ui/message";
import { ShimmerText } from "./ui/shimmer-text";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function FromQuestionToAnswer() {
  const [draft, setDraft] = useState(
    "Comment se passe le référencement étape par étape ?",
  );
  const [turns, setTurns] = useState<readonly string[]>([]);
  const [shown, setShown] = useState(0);
  const [writing, setWriting] = useState(false);
  const reply = [
    "Le référencement d’un fournisseur passe par un contrôle comptable puis par la validation de votre direction. Comptez au moins trois jours ouvrés.",
    "Remplissez d’abord le formulaire de demande, joignez un RIB et envoyez le tout à la comptabilité. Indiquez la raison sociale exacte : les noms abrégés sont généralement refusés.",
    "La comptabilité vérifie le titulaire du compte et s’assure que le fournisseur n’existe pas déjà dans notre base. Cela prend un à deux jours, et un jour de plus sur les trois derniers jours du mois lors de l’envoi des factures.",
    "Dès validation par votre responsable, vous recevez une notification et pouvez sélectionner le fournisseur dans vos bons de commande et factures.",
    "En cas d’urgence, précisez la date souhaitée et le motif. Et si la première commande dépasse 10 000 €, joignez directement le contrat pour regrouper les deux contrôles.",
  ];
  const whole = reply.join("\\n");
  useEffect(() => {
    if (!writing) return undefined;
    // It thinks for a while before the first letters.
    const timer = window.setTimeout(
      () => {
        setShown(shown + 3);
        if (shown + 3 >= whole.length) setWriting(false);
      },
      shown === 0 ? 1200 : 40,
    );
    return () => window.clearTimeout(timer);
  }, [writing, shown, whole]);
  const send = (question: string) => {
    setTurns([...turns, question]);
    setDraft("");
    setShown(0);
    setWriting(true);
  };
  return (
    <div style={frame}>
      <ChatThread
        streaming={writing}
        footer={
          <Composer
            value={draft}
            onValueChange={setDraft}
            onSend={send}
            working={writing}
            onStop={() => setWriting(false)}
            maxRows={3}
          />
        }
      >
        <ChatThreadItem message="question" startsTurn>
          <Message from="user">
            <MessageContent>
              Que faut-il pour référencer un nouveau fournisseur ?
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="answer">
          <Message from="agent">
            <MessageContent>
              Il vous faut sa raison sociale, son adresse, un RIB et le nom d’un
              interlocuteur. Vérifiez les coordonnées bancaires à partir d’un
              RIB officiel ou d’une facture.
            </MessageContent>
          </Message>
        </ChatThreadItem>
        {turns.flatMap((question, index) => {
          const isLast = index === turns.length - 1;
          const text = isLast ? whole.slice(0, shown) : whole;
          return [
            <ChatThreadItem key={\`q\${index}\`} message={\`q\${index}\`} startsTurn>
              <Message from="user">
                <MessageContent>{question}</MessageContent>
              </Message>
            </ChatThreadItem>,
            <ChatThreadItem key={\`a\${index}\`} message={\`a\${index}\`}>
              <Message from="agent" streaming={isLast && writing}>
                <MessageContent>
                  {text === "" ? (
                    <ShimmerText active={isLast && writing}>
                      Réflexion
                    </ShimmerText>
                  ) : (
                    text
                      .split("\\n")
                      .map((paragraph, at) => <p key={at}>{paragraph}</p>)
                  )}
                </MessageContent>
                <MessageActions>
                  <MessageCopyButton />
                </MessageActions>
              </Message>
            </ChatThreadItem>,
          ];
        })}
      </ChatThread>
    </div>
  );
}`,"long-conversation":`import { CornerLeftUp } from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
} from "./ui/chat-thread";
import { DateLabel } from "./ui/date-label";
import { Icon } from "./ui/icon";
import { Marker } from "./ui/marker";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

const workdays = Array.from(
  { length: 280 },
  (_, back) => new Date(2026, 11, 24 - back),
)
  .filter((day) => day.getDay() % 6 !== 0)
  .map((day) => day.getTime());

const ordersOf = (day: number) => 18 + ((day * 37) % 23);

const Day = memo(function Day({ day }: { readonly day: number }) {
  const orders = ordersOf(day);
  return (
    <>
      <ChatThreadItem message={\`date-\${day}\`}>
        <Marker line>
          <DateLabel at={workdays[day] ?? 0} size="small" />
        </Marker>
      </ChatThreadItem>
      <ChatThreadItem message={\`ask-\${day}\`} startsTurn>
        <Message from="user">
          <MessageContent>
            Combien de commandes avons-nous reçues hier ?
          </MessageContent>
        </Message>
      </ChatThreadItem>
      <ChatThreadItem message={\`report-\${day}\`}>
        <Message from="agent">
          <MessageContent>
            <p>
              {orders - ordersOf(day + 1) >= 0
                ? \`\${orders} commandes re\\xE7ues hier, soit \${orders - ordersOf(day + 1)} de plus que le jour ouvr\\xE9 pr\\xE9c\\xE9dent.\`
                : \`\${orders} commandes re\\xE7ues hier, soit \${-(orders - ordersOf(day + 1))} de moins que le jour ouvr\\xE9 pr\\xE9c\\xE9dent.\`}
            </p>
            <p>
              {
                [
                  "Les expéditions partent dans les temps.",
                  "Un article arrive en stock bas ; l’entrepôt vérifie la date du prochain réapprovisionnement.",
                  "Deux clients souhaitent modifier leurs quantités. En les rappelant ce matin, l’envoi du jour peut encore être ajusté.",
                  "Aucune commande urgente n’a été passée.",
                ][day % 4]
              }
            </p>
          </MessageContent>
        </Message>
      </ChatThreadItem>
    </>
  );
});

export function LongConversation() {
  const [days, setDays] = useState(14);
  const [loading, setLoading] = useState(false);
  const timer = useRef<number>(undefined);
  const thread = useRef<ChatThreadActions>(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const load = () => {
    setLoading(true);
    timer.current = window.setTimeout(() => {
      setDays((now) => Math.min(workdays.length, now + 14));
      setLoading(false);
    }, 700);
  };
  return (
    <div style={{ ...frame, height: 560 }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "var(--group-gap)",
          padding: "var(--space-4)",
        }}
      >
        <Button
          tone="quiet"
          size="small"
          leading={<Icon icon={CornerLeftUp} />}
          onClick={() => thread.current?.scrollToMessage("ask-5")}
        >
          Jeudi dernier
        </Button>
        <Button
          tone="quiet"
          size="small"
          leading={<Icon icon={CornerLeftUp} />}
          onClick={() => thread.current?.scrollToMessage(\`ask-\${days - 1}\`)}
        >
          Première question chargée
        </Button>
      </div>
      <ChatThread
        actionsRef={thread}
        loadingEarlier={loading}
        onLoadEarlier={days < workdays.length ? load : undefined}
      >
        {Array.from({ length: days }, (_, index) => days - 1 - index).map(
          (day) => (
            <Day key={day} day={day} />
          ),
        )}
      </ChatThread>
    </div>
  );
}`,"jump-to-question":`import { useRef } from "react";
import {
  ChatThread,
  type ChatThreadActions,
  ChatThreadItem,
  ChatThreadQuestions,
} from "./ui/chat-thread";
import { Marker } from "./ui/marker";
import { Message, MessageContent } from "./ui/message";

const frame = {
  display: "flex",
  flexDirection: "column",
  width: "100%",
  height: 520,
} as const;

export function JumpToQuestion() {
  const thread = useRef<ChatThreadActions>(null);
  return (
    <div style={{ ...frame, height: 420 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "var(--space-4) var(--space-8)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <strong>Salle de réunion</strong>
        <ChatThreadQuestions
          thread={thread}
          tooltipAlign="end"
          questions={[
            {
              message: "ask-0",
              text: "Combien de personnes tiennent dans la pièce vide du troisième étage ?",
              heading: "Hier",
            },
            {
              message: "ask-1",
              text: "Nous aimerions y mettre un écran, une caméra et un tableau blanc. Si le budget du mois n’en couvre que deux, lesquels acheter en premier et lequel peut attendre le printemps ?",
            },
            {
              message: "ask-2",
              text: "Qui doit valider la commande ?",
              heading: "Aujourd’hui",
            },
            {
              message: "ask-3",
              text: "Quand pourrons-nous utiliser la salle ?",
            },
          ]}
        />
      </div>
      <ChatThread actionsRef={thread}>
        <ChatThreadItem message="yesterday">
          <Marker line>Hier</Marker>
        </ChatThreadItem>
        <ChatThreadItem message="ask-0" startsTurn>
          <Message from="user">
            <MessageContent>
              Combien de personnes tiennent dans la pièce vide du troisième
              étage ?
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-0">
          <Message from="agent">
            <MessageContent>
              Huit autour d’une table, ou douze sans l’armoire. La pièce mesure
              4,2 m sur 5,6 m et la porte s’ouvre vers l’extérieur.
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="ask-1" startsTurn>
          <Message from="user">
            <MessageContent>
              Nous aimerions y mettre un écran, une caméra et un tableau blanc.
              Si le budget du mois n’en couvre que deux, lesquels acheter en
              premier et lequel peut attendre le printemps ?
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-1">
          <Message from="agent">
            <MessageContent>
              Commencez par l’écran et la caméra : la moitié de vos réunions ont
              au moins un participant à distance. En attendant, le tableau à
              roulettes de la réserve fera l’affaire.
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="today">
          <Marker line>Aujourd’hui</Marker>
        </ChatThreadItem>
        <ChatThreadItem message="ask-2" startsTurn>
          <Message from="user">
            <MessageContent>Qui doit valider la commande ?</MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-2">
          <Message from="agent">
            <MessageContent>
              Votre responsable de service, car le montant dépasse 1 000 €.
              Joignez le devis à la demande pour n’avoir qu’une seule
              validation.
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="ask-3" startsTurn>
          <Message from="user">
            <MessageContent>
              Quand pourrons-nous utiliser la salle ?
            </MessageContent>
          </Message>
        </ChatThreadItem>
        <ChatThreadItem message="reply-3">
          <Message from="agent">
            <MessageContent>
              Vers le 20 janvier. Comptez dix jours de livraison et une
              demi-journée d’installation.
            </MessageContent>
          </Message>
        </ChatThreadItem>
      </ChatThread>
    </div>
  );
}`}};export{e as default};