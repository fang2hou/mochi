var e={texts:{basic:`Exemple de base`,above:`Au-dessus du lien`,beside:`À côté du lien`,scene:`Liens dans un texte`,sceneNote:`La carte s’ouvre après un court survol ou au focus et reste ouverte tant que le pointeur s’y trouve.`,person:`Clara Moreau`,personLink:`Clara`,planningDept:`Produit`,manager:`Cheffe de produit`,personNote:`Prépare la nouvelle grille tarifaire et présente le plan de migration mardi en réunion.`,latest:`Dernière réunion`,latestAt:`Point hebdo, 22 déc.`,tasks:`Actions à suivre`,threeTasks:`3, aucune en retard`,memo:`Refonte des tarifs`,document:`Document`,memoAt:`Modifié le 18 déc.`,memoNote:`Compare trois remises annuelles et la durée de maintien du tarif sur les contrats en cours.`,author:`Auteur`,comments:`Commentaires`,twoOpen:`2 ouverts`,weekly:`Point hebdo`,meeting:`Réunion`,weeklyDay:`Le mardi`,weeklyTime:`10 h 00 – 10 h 45`,lessNote:`Les titres longs sont coupés après deux lignes et les emplacements omis ne laissent aucun vide.`,longTitle:`Titre long`,minutes:`compte rendu`,minutesTitle:`Compte rendu : migration des contrats existants vers la nouvelle grille tarifaire et calendrier d’information client (S2 2026)`,noText:`Sans résumé`,noFacts:`Sans métadonnées`,colleague:`Lucas Bernard`,support:`Relation client`,titleOnly:`Titre seul`,noMark:`Sans icône`,term:`Maintien du tarif`,termNote:`Durée pendant laquelle les clients actuels conservent leur tarif après un changement de grille.`,weeklyNote:`Les étapes de migration ont été revues mardi dernier ; reste à répartir le suivi côté support.`,guests:`Participants`,six:`6`,nextOne:`Prochaine date`,nextAt:`29 déc.`,p1:`Nous retenons l’option 2 proposée par `,p2:` dans `,p3:`. Nous validerons les conditions des contrats actuels au prochain `,p4:` et préviendrons les équipes concernées le jour même.`},code:{basic:`import { Avatar } from "./ui/avatar";
import { DescriptionList } from "./ui/metadata";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function Basic() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">Clara</PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader
          mark={<Avatar name="Clara Moreau" face="sakura" aria-hidden />}
        >
          <PreviewCardTitle>Clara Moreau</PreviewCardTitle>
          <PreviewCardMeta items={["Produit", "Cheffe de produit"]} />
        </PreviewCardHeader>
        <PreviewCardText>
          Prépare la nouvelle grille tarifaire et présente le plan de migration
          mardi en réunion.
        </PreviewCardText>
        <DescriptionList
          items={[
            ["Dernière réunion", "Point hebdo, 22 déc."],
            ["Actions à suivre", "3, aucune en retard"],
          ]}
        />
      </PreviewCardContent>
    </PreviewCard>
  );
}`,"in-a-text":`import { Calendar, FileText } from "lucide-react";
import { type ReactNode } from "react";
import { Avatar } from "./ui/avatar";
import { DescriptionList } from "./ui/metadata";
import { Icon } from "./ui/icon";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

interface LinkedProps {
  readonly to: string;
  readonly mark: ReactNode;
  readonly title: string;
  readonly detail: readonly string[];
  readonly text: string;
  readonly facts: readonly (readonly [string, string])[];
}

function Linked({ to, mark, title, detail, text, facts }: LinkedProps) {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">{to}</PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader mark={mark}>
          <PreviewCardTitle>{title}</PreviewCardTitle>
          <PreviewCardMeta items={detail} />
        </PreviewCardHeader>
        <PreviewCardText>{text}</PreviewCardText>
        <DescriptionList items={facts} />
      </PreviewCardContent>
    </PreviewCard>
  );
}

export function InAText() {
  return (
    <p
      style={{
        maxWidth: 560,
        margin: 0,
        lineHeight: "var(--leading-subtitle)",
      }}
    >
      {"Nous retenons l’option 2 proposée par "}
      <Linked
        to="Clara"
        mark={<Avatar name="Clara Moreau" face="sakura" aria-hidden />}
        title="Clara Moreau"
        detail={["Produit", "Cheffe de produit"]}
        text="Prépare la nouvelle grille tarifaire et présente le plan de migration mardi en réunion."
        facts={[
          ["Dernière réunion", "Point hebdo, 22 déc."],
          ["Actions à suivre", "3, aucune en retard"],
        ]}
      />
      {" dans "}
      <Linked
        to="Refonte des tarifs"
        mark={
          <Avatar name="Document">
            <Icon icon={FileText} size={20} />
          </Avatar>
        }
        title="Refonte des tarifs"
        detail={["Modifié le 18 déc."]}
        text="Compare trois remises annuelles et la durée de maintien du tarif sur les contrats en cours."
        facts={[
          ["Auteur", "Clara Moreau"],
          ["Commentaires", "2 ouverts"],
        ]}
      />
      {". Nous validerons les conditions des contrats actuels au prochain "}
      <Linked
        to="Point hebdo"
        mark={
          <Avatar name="Réunion">
            <Icon icon={Calendar} size={20} />
          </Avatar>
        }
        title="Point hebdo"
        detail={["Le mardi", "10 h 00 – 10 h 45"]}
        text="Les étapes de migration ont été revues mardi dernier ; reste à répartir le suivi côté support."
        facts={[
          ["Participants", "6"],
          ["Prochaine date", "29 déc."],
        ]}
      />
      {" et préviendrons les équipes concernées le jour même."}
    </p>
  );
}`,above:`import { Calendar } from "lucide-react";
import { Avatar } from "./ui/avatar";
import { DescriptionList } from "./ui/metadata";
import { Icon } from "./ui/icon";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function Above() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">Point hebdo</PreviewCardTrigger>
      <PreviewCardContent side="top" align="center">
        <PreviewCardHeader
          mark={
            <Avatar name="Réunion">
              <Icon icon={Calendar} size={20} />
            </Avatar>
          }
        >
          <PreviewCardTitle>Point hebdo</PreviewCardTitle>
          <PreviewCardMeta items={["Le mardi", "10 h 00 – 10 h 45"]} />
        </PreviewCardHeader>
        <PreviewCardText>
          Les étapes de migration ont été revues mardi dernier ; reste à
          répartir le suivi côté support.
        </PreviewCardText>
        <DescriptionList
          items={[
            ["Participants", "6"],
            ["Prochaine date", "29 déc."],
          ]}
        />
      </PreviewCardContent>
    </PreviewCard>
  );
}`,beside:`import { Avatar } from "./ui/avatar";
import { DescriptionList } from "./ui/metadata";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function Beside() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">Clara</PreviewCardTrigger>
      <PreviewCardContent side="right">
        <PreviewCardHeader
          mark={<Avatar name="Clara Moreau" face="sakura" aria-hidden />}
        >
          <PreviewCardTitle>Clara Moreau</PreviewCardTitle>
          <PreviewCardMeta items={["Produit", "Cheffe de produit"]} />
        </PreviewCardHeader>
        <PreviewCardText>
          Prépare la nouvelle grille tarifaire et présente le plan de migration
          mardi en réunion.
        </PreviewCardText>
        <DescriptionList
          items={[
            ["Dernière réunion", "Point hebdo, 22 déc."],
            ["Actions à suivre", "3, aucune en retard"],
          ]}
        />
      </PreviewCardContent>
    </PreviewCard>
  );
}`,"long-title":`import { FileText } from "lucide-react";
import { Avatar } from "./ui/avatar";
import { DescriptionList } from "./ui/metadata";
import { Icon } from "./ui/icon";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function LongTitle() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">compte rendu</PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader
          mark={
            <Avatar name="Document">
              <Icon icon={FileText} size={20} />
            </Avatar>
          }
        >
          <PreviewCardTitle>
            Compte rendu : migration des contrats existants vers la nouvelle
            grille tarifaire et calendrier d’information client (S2 2026)
          </PreviewCardTitle>
          <PreviewCardMeta items={["Modifié le 18 déc."]} />
        </PreviewCardHeader>
        <PreviewCardText>
          Compare trois remises annuelles et la durée de maintien du tarif sur
          les contrats en cours.
        </PreviewCardText>
        <DescriptionList
          items={[
            ["Auteur", "Clara Moreau"],
            ["Commentaires", "2 ouverts"],
          ]}
        />
      </PreviewCardContent>
    </PreviewCard>
  );
}`,"without-text":`import { FileText } from "lucide-react";
import { Avatar } from "./ui/avatar";
import { DescriptionList } from "./ui/metadata";
import { Icon } from "./ui/icon";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function WithoutText() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">
        Refonte des tarifs
      </PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader
          mark={
            <Avatar name="Document">
              <Icon icon={FileText} size={20} />
            </Avatar>
          }
        >
          <PreviewCardTitle>Refonte des tarifs</PreviewCardTitle>
          <PreviewCardMeta items={["Modifié le 18 déc."]} />
        </PreviewCardHeader>
        <DescriptionList
          items={[
            ["Auteur", "Clara Moreau"],
            ["Commentaires", "2 ouverts"],
          ]}
        />
      </PreviewCardContent>
    </PreviewCard>
  );
}`,"name-only":`import { Avatar } from "./ui/avatar";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function NameOnly() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">
        Lucas Bernard
      </PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader
          mark={<Avatar name="Lucas Bernard" face="mugwort" aria-hidden />}
        >
          <PreviewCardTitle>Lucas Bernard</PreviewCardTitle>
          <PreviewCardMeta items={["Relation client"]} />
        </PreviewCardHeader>
      </PreviewCardContent>
    </PreviewCard>
  );
}`,"title-only":`import { FileText } from "lucide-react";
import { Avatar } from "./ui/avatar";
import { Icon } from "./ui/icon";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardHeader,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function TitleOnly() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">
        Refonte des tarifs
      </PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader
          mark={
            <Avatar name="Document">
              <Icon icon={FileText} size={20} />
            </Avatar>
          }
        >
          <PreviewCardTitle>Refonte des tarifs</PreviewCardTitle>
        </PreviewCardHeader>
      </PreviewCardContent>
    </PreviewCard>
  );
}`,"without-mark":`import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardHeader,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function WithoutMark() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">
        Maintien du tarif
      </PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader>
          <PreviewCardTitle>Maintien du tarif</PreviewCardTitle>
        </PreviewCardHeader>
        <PreviewCardText>
          Durée pendant laquelle les clients actuels conservent leur tarif après
          un changement de grille.
        </PreviewCardText>
      </PreviewCardContent>
    </PreviewCard>
  );
}`}};export{e as default};