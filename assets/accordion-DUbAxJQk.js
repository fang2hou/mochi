var e={texts:{surfaces:`Exemple de base`,disabled:`Désactivé`,scene:`Liste de paramètres`,surfacesNote:`Plusieurs sections peuvent rester dépliées en même temps par défaut.`,linesNote:`Utilisez des séparateurs dans une carte. Passez multiple={false} pour n’autoriser qu’une section dépliée à la fois.`,lines:`Séparateurs`,q1:`Que peuvent faire les personnes invitées ?`,a1:`Elles peuvent lire les documents partagés et les commenter. Pour leur permettre de modifier un contenu, changez leur rôle dans la liste des membres.`,q2:`Puis-je changer de moyen de paiement ?`,a2:`À tout moment. Le nouveau moyen s’appliquera dès la facture suivante.`,q3:`Que deviennent mes données si je pars ?`,a3:`Vous avez 30 jours pour les restaurer. Passé ce délai, tout est supprimé.`,reissue:`Rééditer une facture`,soon:`Bientôt disponible.`,workspace:`Paramètres de l’espace`,twelve:`12 membres`,members:`Membres`,membersText:`Deux administrateurs, six éditeurs et quatre lecteurs.`,payment:`Paiement`,paymentText:`Prochain prélèvement le 4 janvier. Le reçu est envoyé le lendemain.`,check:`À vérifier`,security:`Sécurité`,securityText:`Trois membres n’ont pas activé la double authentification.`},code:{basic:`import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";

export function Basic() {
  return (
    <Accordion defaultValue={["invite"]} style={{ width: 560 }}>
      <AccordionItem value="invite">
        <AccordionTrigger>
          Que peuvent faire les personnes invitées ?
        </AccordionTrigger>
        <AccordionPanel>
          Elles peuvent lire les documents partagés et les commenter. Pour leur
          permettre de modifier un contenu, changez leur rôle dans la liste des
          membres.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="payment">
        <AccordionTrigger>
          Puis-je changer de moyen de paiement ?
        </AccordionTrigger>
        <AccordionPanel>
          À tout moment. Le nouveau moyen s’appliquera dès la facture suivante.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="leave">
        <AccordionTrigger>
          Que deviennent mes données si je pars ?
        </AccordionTrigger>
        <AccordionPanel>
          Vous avez 30 jours pour les restaurer. Passé ce délai, tout est
          supprimé.
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}`,lines:`import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";
import { Card } from "./ui/card";

export function Lines() {
  return (
    <Card style={{ width: 560 }}>
      <Accordion variant="lines">
        <AccordionItem value="invite">
          <AccordionTrigger>
            Que peuvent faire les personnes invitées ?
          </AccordionTrigger>
          <AccordionPanel>
            Elles peuvent lire les documents partagés et les commenter. Pour
            leur permettre de modifier un contenu, changez leur rôle dans la
            liste des membres.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="payment">
          <AccordionTrigger>
            Puis-je changer de moyen de paiement ?
          </AccordionTrigger>
          <AccordionPanel>
            À tout moment. Le nouveau moyen s’appliquera dès la facture
            suivante.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="leave">
          <AccordionTrigger>
            Que deviennent mes données si je pars ?
          </AccordionTrigger>
          <AccordionPanel>
            Vous avez 30 jours pour les restaurer. Passé ce délai, tout est
            supprimé.
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </Card>
  );
}`,disabled:`import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";

export function Disabled() {
  return (
    <Accordion style={{ width: 560 }}>
      <AccordionItem value="invoice" disabled>
        <AccordionTrigger>Rééditer une facture</AccordionTrigger>
        <AccordionPanel>Bientôt disponible.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}`,settings:`import { CreditCard, Shield, UsersRound } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";
import { Badge } from "./ui/badge";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";

export function Settings() {
  return (
    <Card style={{ width: 560 }}>
      <CardHeader>
        <CardTitle>Paramètres de l’espace</CardTitle>
      </CardHeader>
      <Accordion variant="lines">
        <AccordionItem value="members">
          <AccordionTrigger
            leading={<Icon icon={UsersRound} />}
            trailing={<Badge>12 membres</Badge>}
          >
            Membres
          </AccordionTrigger>
          <AccordionPanel>
            Deux administrateurs, six éditeurs et quatre lecteurs.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="payment">
          <AccordionTrigger leading={<Icon icon={CreditCard} />}>
            Paiement
          </AccordionTrigger>
          <AccordionPanel>
            Prochain prélèvement le 4 janvier. Le reçu est envoyé le lendemain.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="security">
          <AccordionTrigger
            leading={<Icon icon={Shield} />}
            trailing={<Badge tone="warning">À vérifier</Badge>}
          >
            Sécurité
          </AccordionTrigger>
          <AccordionPanel>
            Trois membres n’ont pas activé la double authentification.
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </Card>
  );
}`}};export{e as default};