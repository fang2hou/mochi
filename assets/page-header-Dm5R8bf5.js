var e={texts:{basic:`Exemple de base`,emptyTitle:`Sans titre`,loadingTitle:`Chargement`,narrowTitle:`Conteneur étroit`,places:`Navigation et actions`,placesNote:``,rename:`Renommage en ligne`,renameNote:`Cliquez sur le titre ou le bouton d’édition pour renommer. Entrée enregistre, Échap annule.`,narrow:`Chargement et largeur réduite`,narrowNote:`Quand l’espace manque, le titre est tronqué en premier pour laisser le badge de statut lisible.`,help:`Aide`,settings:`Paramètres`,title:`Plan de lancement`,knowledge:`Docs`,switch:`Changer de vue`,all:`Tout`,preparing:`À venir`,untitled:`Sans titre`,long:`Plan de recrutement ingénierie T2 et calendrier d’intégration`,check:`À vérifier`},code:{basic:`import { BookOpen } from "lucide-react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Basic() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={BookOpen} title="Docs" />
      </PageHeader>
    </div>
  );
}`,"fixed-places":`import { BookOpen, CircleQuestionMark, Settings } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "./ui/page-header";

export function FixedPlaces() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={BookOpen} title="Docs" />
        <PageHeaderNav aria-label="Changer de vue">
          <Button tone="quiet" size="small">
            Tout
          </Button>
        </PageHeaderNav>
        <PageHeaderActions>
          <IconButton label="Aide" tone="ghost">
            <Icon icon={CircleQuestionMark} size={20} />
          </IconButton>
          <IconButton label="Paramètres" tone="ghost" tooltipAlign="end">
            <Icon icon={Settings} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}`,renaming:`import { FileText } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Renaming() {
  const [title, setTitle] = useState("Plan de lancement");
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title={title}
          status={<Badge tone="info">À venir</Badge>}
          maxLength={100}
          onRename={setTitle}
        />
      </PageHeader>
    </div>
  );
}`,untitled:`import { FileText } from "lucide-react";
import { useState } from "react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Untitled() {
  const [title, setTitle] = useState("");
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title={title}
          placeholder="Sans titre"
          onRename={setTitle}
        />
      </PageHeader>
    </div>
  );
}`,loading:`import { FileText } from "lucide-react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Loading() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={FileText} title={undefined} />
      </PageHeader>
    </div>
  );
}`,narrow:`import { CircleQuestionMark, FileText, Settings } from "lucide-react";
import { Badge } from "./ui/badge";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";

export function Narrow() {
  return (
    <div style={{ width: 520 }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title="Plan de recrutement ingénierie T2 et calendrier d’intégration"
          status={<Badge tone="warning">À vérifier</Badge>}
        />
        <PageHeaderActions>
          <IconButton label="Aide" tone="ghost">
            <Icon icon={CircleQuestionMark} size={20} />
          </IconButton>
          <IconButton label="Paramètres" tone="ghost" tooltipAlign="end">
            <Icon icon={Settings} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}`}};export{e as default};