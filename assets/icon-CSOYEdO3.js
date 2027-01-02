var e={texts:{basic:`Exemple de base`,basicNote:`Utilisez par défaut les icônes au trait de lucide-react.`,filled:`Icônes pleines`,filledNote:`Les icônes pleines de lucide-extended-react servent aux états actifs.`,duotone:`Bicolores`,duotoneNote:`À partir de 20 px, les icônes bicolores de lucide-extended-react habillent discrètement un état vide, surtout en mode clair.`,off:`Inactif`,on:`Actif`,sizes:`Tailles`,sizesNote:`L’épaisseur du trait s’adapte à chaque taille pour garder un poids visuel constant.`,optical:`Ajustement optique`,opticalNote:`Passez opticalScale (par exemple 1.15) pour agrandir une icône visuellement petite face à ses voisines.`,before:`Avant`,after:`Après`,own:`Pictogrammes dédiés`,ownNote:`PauseGlyph et StopGlyph fournissent des icônes pause et arrêt pleines.`,scene:`Commandes d’enregistrement`,sceneNote:`Placez l’icône directement dans le bouton plutôt que sur un fond teinté.`,stop:`Arrêter l’enregistrement`,pause:`Pause`,mic:`Tester le micro`,search:`Rechercher`},code:{basic:`import { Search } from "lucide-react";
import { Icon } from "./ui/icon";

export function Basic() {
  return <Icon icon={Search} />;
}`,filled:`import {
  BellFilled,
  BookmarkFilled,
  PinFilled,
  StarFilled,
} from "lucide-extended-react";
import { Bell, Bookmark, Pin, Star } from "lucide-react";
import { Icon } from "./ui/icon";

export function Filled() {
  const row = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-6)",
  } as const;
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div style={row}>
        <span>Inactif</span>
        <Icon icon={Pin} size={20} />
        <Icon icon={Star} size={20} />
        <Icon icon={Bookmark} size={20} />
        <Icon icon={Bell} size={20} />
      </div>
      <div style={row}>
        <span>Actif</span>
        <Icon icon={PinFilled} size={20} />
        <Icon icon={StarFilled} size={20} />
        <Icon icon={BookmarkFilled} size={20} />
        <Icon icon={BellFilled} size={20} />
      </div>
    </div>
  );
}`,duotone:`import {
  FolderOpenDuotone,
  InboxDuotone,
  SearchXDuotone,
} from "lucide-extended-react";
import { Icon } from "./ui/icon";

export function Duotone() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <Icon icon={InboxDuotone} size={24} />
      <Icon icon={FolderOpenDuotone} size={24} />
      <Icon icon={SearchXDuotone} size={24} />
    </div>
  );
}`,sizes:`import { Settings } from "lucide-react";
import { Icon } from "./ui/icon";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Icon icon={Settings} size={12} />
      <Icon icon={Settings} size={14} />
      <Icon icon={Settings} size={16} />
      <Icon icon={Settings} size={20} />
      <Icon icon={Settings} size={24} />
    </div>
  );
}`,"optical-size":`import { ChevronDown, Settings, X } from "lucide-react";
import { Icon } from "./ui/icon";

export function OpticalSize() {
  const row = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-6)",
  } as const;
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div style={row}>
        <span>Avant</span>
        <Icon icon={Settings} size={20} />
        <Icon icon={X} size={20} />
        <Icon icon={ChevronDown} size={20} />
      </div>
      <div style={row}>
        <span>Après</span>
        <Icon icon={Settings} size={20} />
        <Icon icon={X} size={20} opticalScale={1.15} />
        <Icon icon={ChevronDown} size={20} opticalScale={1.1} />
      </div>
    </div>
  );
}`,"own-shapes":`import { PauseGlyph, StopGlyph } from "./ui/icon";

export function OwnShapes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PauseGlyph size={16} />
      <PauseGlyph size={20} />
      <PauseGlyph size={24} />
      <StopGlyph size={20} />
    </div>
  );
}`,"recording-controls":`import { Mic, Search } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon, PauseGlyph, StopGlyph } from "./ui/icon";

export function RecordingControls() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <Button tone="secondary" leading={<StopGlyph size={16} />}>
        Arrêter l’enregistrement
      </Button>
      <Button tone="secondary" leading={<PauseGlyph size={16} />}>
        Pause
      </Button>
      <Button tone="secondary" leading={<Icon icon={Mic} />}>
        Tester le micro
      </Button>
      <IconButton label="Rechercher">
        <Icon icon={Search} size={20} />
      </IconButton>
    </div>
  );
}`}};export{e as default};