var e={texts:{groups:`Exemple de base`,counted:`Avec compteur`,disabled:`Désactivé`,scene:`Points à vérifier`,groupsNote:``,own:`Déclencheur personnalisé`,ownNote:`Passez n’importe quel bouton comme déclencheur. Les deux flèches de CollapsibleIcon se retournent à l’ouverture et à la fermeture.`,list:`Points à vérifier`,contract:`Contrat`,c1:`Confirmer la date de début`,c2:`Conditions de paiement`,c3:`Conditions de résiliation`,running:`Exploitation`,r1:`Personnes à contacter`,r2:`Signaler un incident`,other:`Autre`,nothing:`Aucun élément pour l’instant`,count:e=>String(e),history:`Historique`,historyText:`Camille a modifié la date de début le 17 décembre. Lucas a ajouté les conditions de paiement le 15 décembre.`,file:`Contrat de prestation`,fileState:`Version 4, modifiée le 17 décembre`,by1:`Camille Laurent`,change1:`a avancé le début au 1er avril`,at1:`17 déc.`,by2:`Lucas Moreau`,change2:`a choisi un paiement mensuel`,at2:`15 déc.`,by3:`Nadia Petit`,change3:`a porté le préavis à 60 jours`,at3:`11 déc.`},code:{basic:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";

export function Basic() {
  return (
    <Collapsible style={{ width: 420 }}>
      <CollapsibleTrigger>Historique</CollapsibleTrigger>
      <CollapsiblePanel>
        Camille a modifié la date de début le 17 décembre. Lucas a ajouté les
        conditions de paiement le 15 décembre.
      </CollapsiblePanel>
    </Collapsible>
  );
}`,"with-count":`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function WithCount() {
  return (
    <Collapsible defaultOpen style={{ width: 420 }}>
      <CollapsibleTrigger trailing="2">Exploitation</CollapsibleTrigger>
      <CollapsiblePanel>
        <List size="compact">
          <ListItem>
            <ListRow>
              <ListText title="Personnes à contacter" />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText title="Signaler un incident" />
            </ListRow>
          </ListItem>
        </List>
      </CollapsiblePanel>
    </Collapsible>
  );
}`,"own-button":`import { Button } from "./ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import {
  Collapsible,
  CollapsibleIcon,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { Timeline, TimelineItem } from "./ui/timeline";

export function OwnButton() {
  return (
    <Card style={{ width: 460 }}>
      <CardHeader>
        <CardTitle>Contrat de prestation</CardTitle>
        <CardDescription>Version 4, modifiée le 17 décembre</CardDescription>
      </CardHeader>
      <Collapsible>
        <CollapsibleTrigger
          render={
            <Button tone="ghost" size="small" trailing={<CollapsibleIcon />} />
          }
        >
          Historique
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <Timeline style={{ paddingTop: "var(--space-5)" }}>
            <TimelineItem
              by="Camille Laurent"
              title="a avancé le début au 1er avril"
              at="17 déc."
            />
            <TimelineItem
              by="Lucas Moreau"
              title="a choisi un paiement mensuel"
              at="15 déc."
            />
            <TimelineItem
              by="Nadia Petit"
              title="a porté le préavis à 60 jours"
              at="11 déc."
            />
          </Timeline>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
}`,disabled:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";

export function Disabled() {
  return (
    <Collapsible disabled style={{ width: 420 }}>
      <CollapsibleTrigger trailing="0">Autre</CollapsibleTrigger>
      <CollapsiblePanel>Aucun élément pour l’instant</CollapsiblePanel>
    </Collapsible>
  );
}`,checklist:`import { Card, CardHeader, CardTitle } from "./ui/card";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Checklist() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>Points à vérifier</CardTitle>
      </CardHeader>
      <Collapsible defaultOpen>
        <CollapsibleTrigger trailing="3">Contrat</CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            <ListItem>
              <ListRow>
                <ListText title="Confirmer la date de début" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="Conditions de paiement" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="Conditions de résiliation" />
              </ListRow>
            </ListItem>
          </List>
        </CollapsiblePanel>
      </Collapsible>
      <Collapsible>
        <CollapsibleTrigger trailing="2">Exploitation</CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            <ListItem>
              <ListRow>
                <ListText title="Personnes à contacter" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="Signaler un incident" />
              </ListRow>
            </ListItem>
          </List>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
}`}};export{e as default};