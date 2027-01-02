var e={texts:{basic:`Exemple de base`,live:`Réponse en continu`,liveNote:`Chaque nouveau prompt se fixe en haut pendant que la réponse s’affiche, et le défilement automatique s’arrête dès que vous remontez.`,thinking:`Réflexion`,question:`Que faut-il pour référencer un nouveau fournisseur ?`,answer:`Il vous faut sa raison sociale, son adresse, un RIB et le nom d’un interlocuteur. Vérifiez les coordonnées bancaires à partir d’un RIB officiel ou d’une facture.`,draft:`Comment se passe le référencement étape par étape ?`,reply:[`Le référencement d’un fournisseur passe par un contrôle comptable puis par la validation de votre direction. Comptez au moins trois jours ouvrés.`,`Remplissez d’abord le formulaire de demande, joignez un RIB et envoyez le tout à la comptabilité. Indiquez la raison sociale exacte : les noms abrégés sont généralement refusés.`,`La comptabilité vérifie le titulaire du compte et s’assure que le fournisseur n’existe pas déjà dans notre base. Cela prend un à deux jours, et un jour de plus sur les trois derniers jours du mois lors de l’envoi des factures.`,`Dès validation par votre responsable, vous recevez une notification et pouvez sélectionner le fournisseur dans vos bons de commande et factures.`,`En cas d’urgence, précisez la date souhaitée et le motif. Et si la première commande dépasse 10 000 €, joignez directement le contrat pour regrouper les deux contrôles.`],long:`Chargement des messages précédents`,longNote:`Les messages plus anciens s’ajoutent en haut sans faire sauter votre position de lecture.`,first:`Première question chargée`,lastWeek:`Jeudi dernier`,ask:`Combien de commandes avons-nous reçues hier ?`,report:(e,t)=>t>=0?`${e} commandes reçues hier, soit ${t} de plus que le jour ouvré précédent.`:`${e} commandes reçues hier, soit ${-t} de moins que le jour ouvré précédent.`,remarks:[`Les expéditions partent dans les temps.`,`Un article arrive en stock bas ; l’entrepôt vérifie la date du prochain réapprovisionnement.`,`Deux clients souhaitent modifier leurs quantités. En les rappelant ce matin, l’envoi du jour peut encore être ajusté.`,`Aucune commande urgente n’a été passée.`]},code:{basic:`import { ChatThread, ChatThreadItem } from "./ui/chat-thread";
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
}`}};export{e as default};