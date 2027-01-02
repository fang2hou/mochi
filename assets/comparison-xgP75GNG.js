var e={texts:{differences:`Uniquement ce qui change`,differencesNote:`Les lignes identiques sur tous les modèles sont repliées ensemble.`,current:`Mettre un choix en avant`,currentNote:`best signale la meilleure valeur d’une ligne. Omettez-le quand c’est une question de préférence.`,unknown:`Valeurs manquantes`,unknownNote:`Une entrée absente de values s’affiche comme non renseignée.`,label:`Lampes de bureau`,arm:`Bras Long`,clip:`Lampe Pince`,dome:`Petit Dôme`,brightness:`Flux lumineux`,armBright:`900 lm`,clipBright:`250 lm`,domeBright:`600 lm`,foot:`Socle`,armFoot:`23 cm`,clipFoot:`Aucun`,domeFoot:`13 cm`,price:`Prix`,armPrice:`64 €`,clipPrice:`29 €`,domePrice:`42 €`,warranty:`Garantie`,warrantyValue:`2 ans`,plug:`Alimentation`,plugValue:`USB-C`,life:`Durée de vie LED`,lifeValue:`25 000 heures`,groups:`Groupes et en-tête fixe`,groupsNote:`stickyHead maintient le nom des offres visible au défilement, tandis que true et false s’affichent sous forme de coche et de tiret.`,plans:`Offres`,solo:`Solo`,team:`Équipe`,business:`Pro`,enterprise:`Groupe`,work:`Collaboration`,people:`Membres`,guests:`Invités`,history:`Historique des versions`,days7:`7 jours`,days30:`30 jours`,year1:`1 an`,noLimit:`Illimité`,security:`Sécurité`,twoStep:`Validation en deux étapes`,sso:`Authentification unique`,log:`Journal d’audit`,help:`Assistance`,email:`E-mail`,phone:`Téléphone`,answer:`Première réponse`,hours24:`24 heures`,hours4:`4 heures`},code:{differences:`import { Comparison } from "./ui/comparison";

export function Differences() {
  return (
    <Comparison
      style={{ width: 520 }}
      label="Lampes de bureau"
      items={[
        { id: "arm", label: "Bras Long" },
        { id: "dome", label: "Petit Dôme" },
        { id: "clip", label: "Lampe Pince" },
      ]}
      rows={[
        {
          id: "brightness",
          label: "Flux lumineux",
          values: { arm: "900 lm", dome: "600 lm", clip: "250 lm" },
        },
        {
          id: "foot",
          label: "Socle",
          values: { arm: "23 cm", dome: "13 cm", clip: "Aucun" },
        },
        {
          id: "warranty",
          label: "Garantie",
          values: {
            arm: "2 ans",
            dome: "2 ans",
            clip: "2 ans",
          },
        },
        {
          id: "plug",
          label: "Alimentation",
          values: { arm: "USB-C", dome: "USB-C", clip: "USB-C" },
        },
      ]}
    />
  );
}`,"with-choice":`import { Comparison } from "./ui/comparison";

export function WithChoice() {
  return (
    <Comparison
      style={{ width: 520 }}
      label="Lampes de bureau"
      current="dome"
      items={[
        { id: "arm", label: "Bras Long" },
        { id: "dome", label: "Petit Dôme" },
        { id: "clip", label: "Lampe Pince" },
      ]}
      rows={[
        {
          id: "brightness",
          label: "Flux lumineux",
          values: { arm: "900 lm", dome: "600 lm", clip: "250 lm" },
          best: "arm",
        },
        {
          id: "price",
          label: "Prix",
          values: { arm: "64 €", dome: "42 €", clip: "29 €" },
          best: "clip",
        },
      ]}
    />
  );
}`,"not-given":`import { Comparison } from "./ui/comparison";

export function NotGiven() {
  return (
    <Comparison
      style={{ width: 440 }}
      label="Lampes de bureau"
      items={[
        { id: "arm", label: "Bras Long" },
        { id: "clip", label: "Lampe Pince" },
      ]}
      rows={[
        {
          id: "life",
          label: "Durée de vie LED",
          values: { arm: "25 000 heures" },
        },
        {
          id: "price",
          label: "Prix",
          values: { arm: "64 €", clip: "29 €" },
        },
      ]}
    />
  );
}`,"in-groups":`import { Comparison } from "./ui/comparison";
import { ScrollArea } from "./ui/scroll-area";

export function InGroups() {
  return (
    <ScrollArea style={{ width: 560, height: 380 }}>
      <Comparison
        stickyHead
        label="Offres"
        current="team"
        items={[
          { id: "solo", label: "Solo" },
          { id: "team", label: "Équipe" },
          { id: "business", label: "Pro" },
          { id: "enterprise", label: "Groupe" },
        ]}
        rows={[
          {
            id: "people",
            group: "Collaboration",
            label: "Membres",
            values: {
              solo: "1",
              team: "10",
              business: "50",
              enterprise: "Illimité",
            },
          },
          {
            id: "guests",
            group: "Collaboration",
            label: "Invités",
            values: {
              solo: false,
              team: true,
              business: true,
              enterprise: true,
            },
          },
          {
            id: "history",
            group: "Collaboration",
            label: "Historique des versions",
            values: {
              solo: "7 jours",
              team: "30 jours",
              business: "1 an",
              enterprise: "Illimité",
            },
          },
          {
            id: "two-step",
            group: "Sécurité",
            label: "Validation en deux étapes",
            values: {
              solo: false,
              team: true,
              business: true,
              enterprise: true,
            },
          },
          {
            id: "sso",
            group: "Sécurité",
            label: "Authentification unique",
            values: {
              solo: false,
              team: false,
              business: true,
              enterprise: true,
            },
          },
          {
            id: "log",
            group: "Sécurité",
            label: "Journal d’audit",
            values: {
              solo: false,
              team: false,
              business: "30 jours",
              enterprise: "1 an",
            },
          },
          {
            id: "email",
            group: "Assistance",
            label: "E-mail",
            values: {
              solo: true,
              team: true,
              business: true,
              enterprise: true,
            },
          },
          {
            id: "phone",
            group: "Assistance",
            label: "Téléphone",
            values: {
              solo: false,
              team: false,
              business: true,
              enterprise: true,
            },
          },
          {
            id: "answer",
            group: "Assistance",
            label: "Première réponse",
            values: {
              team: "24 heures",
              business: "24 heures",
              enterprise: "4 heures",
            },
          },
        ]}
      />
    </ScrollArea>
  );
}`}};export{e as default};