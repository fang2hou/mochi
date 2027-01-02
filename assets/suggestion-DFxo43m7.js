var e={texts:{basic:`Exemple de base`,prompt:`Prompt distinct du libellé`,short:`Délai notes de frais`,promptNote:`Affichez un libellé court sur la puce tout en envoyant un prompt complet au clic.`,grid:`Amorces de conversation`,gridNote:`Disposez les suggestions de départ en grille de largeur égale à l’ouverture d’une discussion.`,minutes:`Résumer les décisions des réunions de la semaine`,trip:`Estimer le budget du déplacement de la semaine prochaine`,mails:`Quels clients attendent encore une réponse ?`,expenses:`Quelle est la date limite pour les notes de frais ?`,sent:`Envoyé`,back:`Revenir aux suggestions`,follow:`Questions de relance`,followNote:`Un clic masque la liste et envoie la suggestion comme prochain message.`,answer:`Les notes de frais sont à déposer le 24 de chaque mois au plus tard. Comme cela tombe un jeudi ce mois-ci, envoyez-les avant 17 h.`,late:`Et si je dépasse la date ?`,who:`Qui les valide ?`,remind:`Me le rappeler la veille`,disabled:`Agent en cours de réponse`},code:{basic:`import { useState } from "react";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function Basic() {
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion>Et si je dépasse la date ?</Suggestion>
        <Suggestion>Qui les valide ?</Suggestion>
        <Suggestion>Me le rappeler la veille</Suggestion>
      </SuggestionList>
      <p style={{ margin: 0 }} aria-live="polite">
        {sent}
      </p>
    </div>
  );
}`,"longer-prompt":`import { useState } from "react";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function LongerPrompt() {
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <SuggestionList onSend={setSent}>
        <Suggestion prompt="Quelle est la date limite pour les notes de frais ?">
          Délai notes de frais
        </Suggestion>
      </SuggestionList>
      <p style={{ margin: 0 }} aria-live="polite">
        {sent}
      </p>
    </div>
  );
}`,disabled:`import { Suggestion, SuggestionList } from "./ui/suggestion";

export function Disabled() {
  return (
    <SuggestionList disabled>
      <Suggestion>Et si je dépasse la date ?</Suggestion>
      <Suggestion>Qui les valide ?</Suggestion>
    </SuggestionList>
  );
}`,"to-start":`import { Luggage, ListChecks, Reply, Wallet } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Marker } from "./ui/marker";
import { Conversation, Message, MessageContent } from "./ui/message";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function ToStart() {
  const [first, setFirst] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      {first === undefined ? (
        <SuggestionList layout="grid" onSend={setFirst}>
          <Suggestion icon={ListChecks}>
            Résumer les décisions des réunions de la semaine
          </Suggestion>
          <Suggestion icon={Luggage}>
            Estimer le budget du déplacement de la semaine prochaine
          </Suggestion>
          <Suggestion icon={Reply}>
            Quels clients attendent encore une réponse ?
          </Suggestion>
          <Suggestion icon={Wallet}>
            Quelle est la date limite pour les notes de frais ?
          </Suggestion>
        </SuggestionList>
      ) : (
        <Conversation>
          <Message from="user">
            <MessageContent>{first}</MessageContent>
          </Message>
          <Marker
            tone="success"
            action={
              <Button
                tone="quiet"
                size="tiny"
                onClick={() => setFirst(undefined)}
              >
                Revenir aux suggestions
              </Button>
            }
          >
            Envoyé
          </Marker>
        </Conversation>
      )}
    </div>
  );
}`,"follow-up":`import { useState } from "react";
import { Conversation, Message, MessageContent } from "./ui/message";
import { Suggestion, SuggestionList } from "./ui/suggestion";

export function FollowUp() {
  const [asked, setAsked] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <Conversation>
        <Message from="user">
          <MessageContent>
            Quelle est la date limite pour les notes de frais ?
          </MessageContent>
        </Message>
        <Message from="agent">
          <MessageContent>
            Les notes de frais sont à déposer le 24 de chaque mois au plus tard.
            Comme cela tombe un jeudi ce mois-ci, envoyez-les avant 17 h.
          </MessageContent>
        </Message>
        {asked !== undefined && (
          <Message from="user">
            <MessageContent>{asked}</MessageContent>
          </Message>
        )}
      </Conversation>
      {asked === undefined && (
        <SuggestionList onSend={setAsked}>
          <Suggestion>Et si je dépasse la date ?</Suggestion>
          <Suggestion>Qui les valide ?</Suggestion>
          <Suggestion>Me le rappeler la veille</Suggestion>
        </SuggestionList>
      )}
    </div>
  );
}`}};export{e as default};