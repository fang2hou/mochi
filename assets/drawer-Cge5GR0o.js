var e={texts:{basic:`Exemple de base`,filtering:`Filtres`,sharing:`Tiroir du bas`,sides:`Côté`,sidesNote:`On peut aussi fermer le tiroir en le faisant glisser vers son bord.`,right:`Droite`,left:`Gauche`,bottom:`Bas`,top:`Haut`,sizes:`Largeur`,sizesNote:`Passez en largeur « large » pour une fiche détaillée contenant un formulaire ou un tableau.`,regular:`Normale`,large:`Large`,notices:`Notifications`,noNotices:`Rien de nouveau pour l’instant. Vos notifications s’afficheront ici.`,close:`Fermer`,openSettings:`Ouvrir les réglages`,scene:`Formulaire ou action rapide`,sceneNote:`Préférez un tiroir latéral pour plusieurs filtres et un tiroir du bas pour une action courte.`,filter:`Filtrer`,filterText:`Filtrez les réunions par période et par participant.`,period:`Période`,week:`7 derniers jours`,month:`30 derniers jours`,all:`Toutes les dates`,guests:`Participants`,sato:`Clara`,suzuki:`Lucas`,takahashi:`Inès`,tanaka:`Théo`,reset:`Réinitialiser`,apply:`Appliquer`,share:`Partager`,shareMinutes:`Partager le compte rendu`,shareText:`Seuls les participants munis du lien pourront lire ce compte rendu.`,cancel:`Annuler`,copyLink:`Copier le lien`},code:{basic:`import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

export function Basic() {
  return (
    <Drawer>
      <DrawerTrigger render={<Button tone="secondary" />}>
        Notifications
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Notifications</DrawerTitle>
          <DrawerDescription>
            Rien de nouveau pour l’instant. Vos notifications s’afficheront ici.
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>Fermer</DrawerClose>
          <Button tone="primary">Ouvrir les réglages</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`,sides:`import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  type DrawerSide,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

function Notices({
  side,
  label,
}: {
  readonly side: DrawerSide;
  readonly label: string;
}) {
  return (
    <Drawer side={side}>
      <DrawerTrigger render={<Button tone="secondary" />}>
        {label}
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Notifications</DrawerTitle>
          <DrawerDescription>
            Rien de nouveau pour l’instant. Vos notifications s’afficheront ici.
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>Fermer</DrawerClose>
          <Button tone="primary">Ouvrir les réglages</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export function Sides() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notices side="right" label="Droite" />
      <Notices side="left" label="Gauche" />
      <Notices side="bottom" label="Bas" />
      <Notices side="top" label="Haut" />
    </div>
  );
}`,sizes:`import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  type DrawerSize,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";

function Sized({
  size,
  label,
}: {
  readonly size: DrawerSize;
  readonly label: string;
}) {
  return (
    <Drawer>
      <DrawerTrigger render={<Button tone="secondary" />}>
        {label}
      </DrawerTrigger>
      <DrawerContent size={size}>
        <DrawerHeader>
          <DrawerTitle>Notifications</DrawerTitle>
          <DrawerDescription>
            Rien de nouveau pour l’instant. Vos notifications s’afficheront ici.
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>Fermer</DrawerClose>
          <Button tone="primary">Ouvrir les réglages</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Sized size="regular" label="Normale" />
      <Sized size="large" label="Large" />
    </div>
  );
}`,filtering:`import { ListFilter } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";
import { Icon } from "./ui/icon";
import { Menu, MenuRadioOptions, MenuContent, MenuTrigger } from "./ui/menu";

function Guest({
  name,
  chosen,
  onChange,
}: {
  readonly name: string;
  readonly chosen: readonly string[];
  readonly onChange: (chosen: readonly string[]) => void;
}) {
  const pressed = chosen.includes(name);
  return (
    <Button
      tone={pressed ? "primary" : "secondary"}
      size="small"
      aria-pressed={pressed}
      onClick={() =>
        onChange(
          pressed ? chosen.filter((each) => each !== name) : [...chosen, name],
        )
      }
    >
      {name}
    </Button>
  );
}

export function Filtering() {
  const periods = [
    { value: "week", label: "7 derniers jours" },
    { value: "month", label: "30 derniers jours" },
    { value: "all", label: "Toutes les dates" },
  ];
  const [open, setOpen] = useState(false);
  const [period, setPeriod] = useState("month");
  const [chosen, setChosen] = useState<readonly string[]>(["Clara"]);
  const field = {
    display: "grid",
    justifyItems: "start",
    gap: "var(--space-4)",
  } as const;
  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={ListFilter} />} />
        }
      >
        Filtrer
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Filtrer</DrawerTitle>
          <DrawerDescription>
            Filtrez les réunions par période et par participant.
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody style={{ display: "grid", gap: "var(--space-10)" }}>
          <div style={field}>
            <span className="ui-label">Période</span>
            <Menu>
              <MenuTrigger render={<Button tone="secondary" />}>
                {periods.find((each) => each.value === period)?.label}
              </MenuTrigger>
              <MenuContent align="start">
                <MenuRadioOptions
                  label="Période"
                  value={period}
                  options={periods}
                  onValueChange={setPeriod}
                />
              </MenuContent>
            </Menu>
          </div>
          <div style={field}>
            <span className="ui-label">Participants</span>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "var(--space-4)",
              }}
            >
              <Guest name="Clara" chosen={chosen} onChange={setChosen} />
              <Guest name="Lucas" chosen={chosen} onChange={setChosen} />
              <Guest name="Inès" chosen={chosen} onChange={setChosen} />
              <Guest name="Théo" chosen={chosen} onChange={setChosen} />
            </div>
          </div>
        </DrawerBody>
        <DrawerFooter>
          <Button tone="ghost" onClick={() => setChosen([])}>
            Réinitialiser
          </Button>
          <Button tone="primary" onClick={() => setOpen(false)}>
            Appliquer
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`,sharing:`import { Link, Share2 } from "lucide-react";
import { Button } from "./ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";
import { Icon } from "./ui/icon";

export function Sharing() {
  return (
    <Drawer side="bottom">
      <DrawerTrigger
        render={<Button tone="ghost" leading={<Icon icon={Share2} />} />}
      >
        Partager
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Partager le compte rendu</DrawerTitle>
          <DrawerDescription>
            Seuls les participants munis du lien pourront lire ce compte rendu.
          </DrawerDescription>
          <DrawerClose />
        </DrawerHeader>
        <DrawerFooter>
          <DrawerClose render={<Button tone="ghost" />}>Annuler</DrawerClose>
          <Button tone="primary" leading={<Icon icon={Link} />}>
            Copier le lien
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}`}};export{e as default};