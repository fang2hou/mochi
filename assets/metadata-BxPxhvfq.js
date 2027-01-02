var e={texts:{basic:`Exemple de base`,even:`Graisse uniforme`,evenNote:`Passez uniform pour donner la même graisse à tous les éléments, utile pour une signature discrète sous un titre.`,counts:`Avec compteurs`,kindsNote:`Utilisez InlineMeta pour quelques repères courts, InlineCounts pour des chiffres nommés et DescriptionList pour des paires clé-valeur.`,person:`Clara Moreau`,team:`Produit`,place:`Nantes`,meetings:`Réunions`,hours:`Heures`,tasks:`Actions à suivre`,compare:`Bonnes pratiques`,spaced:`Séparez les éléments par l’espacement et la graisse.`,barred:`N’ajoutez ni barres ni points qui rivalisent avec les valeurs.`,scene:`Documents récents`,rows:[[`Plan d’activité T2`,`Clara Moreau`,`17 déc.`,`3 pages`],[`Résultats de l’enquête clients`,`Lucas Bernard`,`16 déc.`,`12 pages`],[`Livret d’accueil`,`Inès Laurent`,`11 déc.`,`28 pages`]],documents:`Documents`,comments:`Commentaires`,open:`Ouverts`,stacked:`Paramètres d’API`,stackedNote:`Utilisez layout="stacked" pour les valeurs longues et placez les champs imbriqués dans un Collapsible.`,required:`Requis`,customer:`Client destinataire de la facture`,due:`Date limite de paiement ; 30 jours après la date de facture par défaut`,address:`Adresse de facturation ; utilise celle du client par défaut`,fields:`Champs de l’adresse`,city:`Ville ou commune`,postal:`Code postal sans espace ni tiret`},code:{basic:`import { InlineMeta } from "./ui/metadata";

export function Basic() {
  return <InlineMeta items={["Clara Moreau", "Produit", "Nantes"]} />;
}`,even:`import { InlineMeta } from "./ui/metadata";

export function Even() {
  return <InlineMeta uniform items={["Clara Moreau", "Produit", "Nantes"]} />;
}`,counts:`import { InlineCounts } from "./ui/metadata";

export function Counts() {
  return (
    <InlineCounts
      items={[
        ["Réunions", 24],
        ["Heures", 18],
        ["Actions à suivre", 5],
      ]}
    />
  );
}`,parameters:`import { Badge } from "./ui/badge";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { DescriptionList } from "./ui/metadata";

export function Parameters() {
  return (
    <DescriptionList
      layout="stacked"
      style={{ width: 480 }}
      items={[
        [
          "customer",
          "Client destinataire de la facture",
          <>
            <code>string</code>
            <Badge leading={null}>Requis</Badge>
          </>,
        ],
        [
          "due_on",
          "Date limite de paiement ; 30 jours après la date de facture par défaut",
          <code key="type">date</code>,
        ],
        [
          "address",
          <>
            Adresse de facturation ; utilise celle du client par défaut
            <Collapsible>
              <CollapsibleTrigger>Champs de l’adresse</CollapsibleTrigger>
              <CollapsiblePanel framed>
                <DescriptionList
                  layout="stacked"
                  items={[
                    [
                      "city",
                      "Ville ou commune",
                      <code key="type">string</code>,
                    ],
                    [
                      "postal_code",
                      "Code postal sans espace ni tiret",
                      <code key="type">string</code>,
                    ],
                  ]}
                />
              </CollapsiblePanel>
            </Collapsible>
          </>,
          <code key="type">object</code>,
        ],
      ]}
    />
  );
}`,"in-a-list":`import { FileText } from "lucide-react";
import { InlineCounts, InlineMeta } from "./ui/metadata";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { Surface } from "./ui/surface";

export function InAList() {
  const documents = [
    ["Plan d’activité T2", "Clara Moreau", "17 déc.", "3 pages"],
    ["Résultats de l’enquête clients", "Lucas Bernard", "16 déc.", "12 pages"],
    ["Livret d’accueil", "Inès Laurent", "11 déc.", "28 pages"],
  ];
  return (
    <Surface style={{ width: 520, padding: "var(--space-4)" }}>
      <List>
        {documents.map(([title, ...facts]) => (
          <ListItem key={title}>
            <ListRow render={<div />}>
              <Icon icon={FileText} sign />
              <ListText
                title={title}
                description={<InlineMeta items={facts} />}
              />
            </ListRow>
          </ListItem>
        ))}
      </List>
      <InlineCounts
        items={[
          ["Documents", 3],
          ["Commentaires", 14],
          ["Ouverts", 2],
        ]}
        style={{
          display: "block",
          padding: "var(--space-5) var(--space-6)",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
        }}
      />
    </Surface>
  );
}`}};export{e as default};