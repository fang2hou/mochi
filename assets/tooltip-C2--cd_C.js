var e={texts:{basic:`Exemple de base`,sideTitle:`Côté`,alignTitle:`Alignement`,alwaysOpen:`Toujours ouverte`,edgeTitle:`Bord de l’écran`,placing:`Côté et alignement`,top:`Affichée au-dessus`,right:`Affichée à droite`,bottom:`Affichée en dessous`,left:`Affichée à gauche`,start:`Alignée au début`,center:`Alignée au centre`,end:`Alignée à la fin`,copyShared:`Copier le lien de partage`,share:`Partager`,content:`Contenu`,shortcut:`Avec raccourci`,undo:`Annuler`,redo:`Rétablir`,long:`Sur plusieurs lignes`,longText:`Toute personne disposant du lien peut lire ce compte rendu, sans pouvoir le modifier.`,shareIt:`Partager`,disabled:`Désactivée`,never:`Jamais affichée`,noHint:`Sans infobulle`,clipped:`Conteneur à débordement`,clippedNote:`L’infobulle est rendue dans un portail : un conteneur défilant ou masquant son débordement ne la coupe jamais.`,inScroll:`Conteneur défilant`,weekly:`Compte rendu hebdo`,moreActions:`Plus d’actions`,atEdge:`Bord de l’écran`,notifyAll:`Prévient tous les participants de la réunion`,edgeButton:`Bouton au bord`,scene:`Barre d’édition`,sceneNote:`Entourez une barre d’outils de TooltipProvider pour ouvrir la première infobulle après 400 ms, puis les suivantes sans délai.`,format:`Mise en forme`,bold:`Gras`,italic:`Italique`,strike:`Barré`,link:`Insérer un lien`,bullets:`Liste à puces`,numbers:`Liste numérotée`,parts:`Sous-composants`,saving:`État d’enregistrement`,savedAgo:`Enregistré il y a 3 minutes`},code:{basic:`import { Button } from "./ui/button";
import { Tooltip } from "./ui/tooltip";

export function Basic() {
  return (
    <Tooltip label="Copier le lien de partage">
      <Button tone="secondary">Partager</Button>
    </Tooltip>
  );
}`,sides:`import { Button } from "./ui/button";
import { Tooltip } from "./ui/tooltip";

export function Sides() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Tooltip label="Affichée au-dessus" side="top">
        <Button tone="secondary">top</Button>
      </Tooltip>
      <Tooltip label="Affichée à droite" side="right">
        <Button tone="secondary">right</Button>
      </Tooltip>
      <Tooltip label="Affichée en dessous" side="bottom">
        <Button tone="secondary">bottom</Button>
      </Tooltip>
      <Tooltip label="Affichée à gauche" side="left">
        <Button tone="secondary">left</Button>
      </Tooltip>
    </div>
  );
}`,alignment:`import { Button } from "./ui/button";
import { Tooltip } from "./ui/tooltip";

export function Alignment() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Tooltip label="Alignée au début" align="start">
        <Button tone="secondary">start</Button>
      </Tooltip>
      <Tooltip label="Alignée au centre" align="center">
        <Button tone="secondary">center</Button>
      </Tooltip>
      <Tooltip label="Alignée à la fin" align="end">
        <Button tone="secondary">end</Button>
      </Tooltip>
    </div>
  );
}`,"held-open":`import { Share2 } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip } from "./ui/tooltip";

export function HeldOpen() {
  return (
    <Tooltip label="Copier le lien de partage" open side="right">
      <IconButton label="Partager" tooltip={false} tone="secondary">
        <Icon icon={Share2} size={20} />
      </IconButton>
    </Tooltip>
  );
}`,"with-shortcut":`import { Redo2, Undo2 } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip } from "./ui/tooltip";

export function WithShortcut() {
  return (
    <div style={{ display: "flex", gap: "var(--space-4)" }}>
      <Tooltip label="Annuler" shortcut="⌘Z">
        <IconButton label="Annuler" tooltip={false} tone="secondary">
          <Icon icon={Undo2} size={20} />
        </IconButton>
      </Tooltip>
      <Tooltip label="Rétablir" shortcut="⌘⇧Z">
        <IconButton label="Rétablir" tooltip={false} tone="secondary">
          <Icon icon={Redo2} size={20} />
        </IconButton>
      </Tooltip>
    </div>
  );
}`,"long-text":`import { Share2 } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip } from "./ui/tooltip";

export function LongText() {
  return (
    <Tooltip label="Toute personne disposant du lien peut lire ce compte rendu, sans pouvoir le modifier.">
      <Button tone="secondary" leading={<Icon icon={Share2} />}>
        Partager
      </Button>
    </Tooltip>
  );
}`,disabled:`import { Button } from "./ui/button";
import { Tooltip } from "./ui/tooltip";

export function Disabled() {
  return (
    <Tooltip label="Jamais affichée" disabled>
      <Button tone="ghost">Sans infobulle</Button>
    </Tooltip>
  );
}`,"from-parts":`import { Button } from "./ui/button";
import { TooltipContent, TooltipRoot, TooltipTrigger } from "./ui/tooltip";

export function FromParts() {
  return (
    <TooltipRoot>
      <TooltipTrigger render={<Button tone="ghost" />}>
        État d’enregistrement
      </TooltipTrigger>
      <TooltipContent side="top" align="start">
        Enregistré il y a 3 minutes
      </TooltipContent>
    </TooltipRoot>
  );
}`,"never-cut-off":`import { MoreHorizontal } from "lucide-react";
import { type CSSProperties } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip } from "./ui/tooltip";

const box = {
  "--holder-height": "52px",
  "--holder-radius": "var(--surface-radius-control)",
  "--holder-inset": "8px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "var(--space-8)",
  width: 320,
  height: 52,
  padding: "0 var(--space-4) 0 var(--space-7)",
  overflow: "hidden",
  border: "1px solid var(--color-border)",
  borderRadius: "var(--holder-corner)",
  cornerShape: "squircle",
  background: "var(--color-subtle)",
} as CSSProperties;

export function NeverCutOff() {
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div className="ui-holder" style={box}>
        <strong>Compte rendu hebdo</strong>
        <IconButton
          label="Plus d’actions"
          style={{ borderRadius: "var(--inner-radius)" }}
        >
          <Icon icon={MoreHorizontal} size={20} />
        </IconButton>
      </div>
      <div className="ui-holder" style={box}>
        <strong>Compte rendu hebdo</strong>
        <Tooltip label="Plus d’actions">
          <IconButton
            label="Plus d’actions"
            tooltip={false}
            style={{ borderRadius: "var(--inner-radius)" }}
          >
            <Icon icon={MoreHorizontal} size={20} />
          </IconButton>
        </Tooltip>
      </div>
    </div>
  );
}`,"at-the-edge":`import { Button } from "./ui/button";
import { Tooltip } from "./ui/tooltip";

export function AtTheEdge() {
  return (
    <div style={{ display: "flex", justifyContent: "flex-end", width: "100%" }}>
      <Tooltip
        label="Prévient tous les participants de la réunion"
        side="right"
      >
        <Button tone="secondary">Bouton au bord</Button>
      </Tooltip>
    </div>
  );
}`,"editor-toolbar":`import {
  Bold,
  Italic,
  Link,
  List,
  ListOrdered,
  type LucideIcon,
  Strikethrough,
} from "lucide-react";
import { type CSSProperties } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Tooltip, TooltipProvider } from "./ui/tooltip";

function Tool({
  icon,
  label,
  shortcut,
}: {
  readonly icon: LucideIcon;
  readonly label: string;
  readonly shortcut: string;
}) {
  return (
    <Tooltip label={label} shortcut={shortcut}>
      <IconButton
        label={label}
        tooltip={false}
        size="small"
        style={{ borderRadius: "var(--inner-radius)" }}
      >
        <Icon icon={icon} />
      </IconButton>
    </Tooltip>
  );
}

export function EditorToolbar() {
  return (
    <TooltipProvider>
      <div
        role="toolbar"
        aria-label="Mise en forme"
        className="ui-holder"
        style={
          {
            "--holder-height": "42px",
            "--holder-radius": "var(--radius-button-group)",
            "--holder-inset": "5px",
            display: "flex",
            alignItems: "center",
            gap: "var(--control-gap)",
            padding: "var(--space-2)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--holder-corner)",
            cornerShape: "squircle",
            background: "var(--color-surface)",
            boxShadow: "var(--shadow-raised)",
          } as CSSProperties
        }
      >
        <Tool icon={Bold} label="Gras" shortcut="⌘B" />
        <Tool icon={Italic} label="Italique" shortcut="⌘I" />
        <Tool icon={Strikethrough} label="Barré" shortcut="⌘⇧X" />
        <Tool icon={Link} label="Insérer un lien" shortcut="⌘K" />
        <span
          style={{
            height: 20,
            margin: "0 var(--space-2)",
            borderInlineStart: "1px solid var(--color-border)",
          }}
        />
        <Tool icon={List} label="Liste à puces" shortcut="⌘⇧8" />
        <Tool icon={ListOrdered} label="Liste numérotée" shortcut="⌘⇧7" />
      </div>
    </TooltipProvider>
  );
}`}};export{e as default};