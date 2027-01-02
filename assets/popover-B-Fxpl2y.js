var e={texts:{basic:`Exemple de base`,side:`Côté`,align:`Alignement`,emptyText:`État vide`,sidesNote:``,top:`Haut`,bottom:`Bas`,left:`Gauche`,right:`Droite`,start:`Début`,center:`Centre`,end:`Fin`,notices:`Notifications`,two:`Deux nouveaux comptes rendus sont prêts.`,padded:`Marge intérieure`,paddedNote:`Ajoutez padded pour du texte ou des champs ; l’espacement par défaut de 4 px est pensé pour les listes.`,view:`Affichage`,viewText:`Choisissez le nombre de jours d’activité à afficher.`,days:`Jours affichés`,apply:`Appliquer`,none:`Aucune notification`,noneText:`Les comptes rendus apparaissent ici dès la fin d’un appel.`,grows:`Verrouiller le côté`,growsNote:`Activez lockSide pour empêcher le popover de basculer de l’autre côté quand son contenu s’allonge.`,addGuests:`Ajouter des participants`,guests:`Participants`,oneMore:`Ajouter`,sato:`Clara Moreau`,tanaka:`Lucas Bernard`,suzuki:`Inès Laurent`,takahashi:`Théo Mercier`,ito:`Nadia Diallo`,app:`Ancre libre`,appNote:`Ouvrez le popover par le code sur n’importe quel élément ; Échap le ferme et rend le focus.`,draft:`Avec un formulaire`,draftNote:`Un clic à l’extérieur ne ferme pas le popover, ce qui évite de perdre une saisie en cours.`,menu:`Ouverture depuis un menu`,text:`Sélection de texte`,textNote:`Sélectionnez un passage pour ancrer le popover juste au-dessus.`,remove:`Supprimer la réunion`,removeTitle:`Supprimer cette réunion ?`,which:`Réunion mensuelle de mars`,cancel:`Annuler`,removeIt:`Supprimer`,saveTemplate:`Enregistrer comme modèle`,templateName:`Nom du modèle`,weekly:`Point hebdo`,giveUp:`Annuler`,save:`Enregistrer`,actions:`Actions`,addComment:`Ajouter un commentaire`,comment:`Commentaire`,commentText:`Le focus arrive directement ici à la fermeture du menu.`,passage:`Nous mettons à jour le devis pour 40 postes sur un engagement d’un an. Le déploiement démarre la deuxième semaine d’avril, en commençant par l’équipe commerciale pendant quinze jours. Sélectionnez quelques mots ici pour essayer la barre de mise en forme.`,chosen:`Texte sélectionné`,bold:`Gras`,marker:`Surligner`,menuNote:`Pour un commentaire ouvert du menu, passez initialFocus afin que le focus aille au champ et non au bouton.`},code:{basic:`import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Basic() {
  return (
    <Popover>
      <PopoverTrigger render={<Button tone="secondary" />}>
        Notifications
      </PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Notifications</PopoverTitle>
        <PopoverDescription>
          Deux nouveaux comptes rendus sont prêts.
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}`,sides:`import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Sides() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          Haut
        </PopoverTrigger>
        <PopoverContent side="top">
          <PopoverTitle>Notifications</PopoverTitle>
          <PopoverDescription>
            Deux nouveaux comptes rendus sont prêts.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          Bas
        </PopoverTrigger>
        <PopoverContent side="bottom">
          <PopoverTitle>Notifications</PopoverTitle>
          <PopoverDescription>
            Deux nouveaux comptes rendus sont prêts.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          Gauche
        </PopoverTrigger>
        <PopoverContent side="left">
          <PopoverTitle>Notifications</PopoverTitle>
          <PopoverDescription>
            Deux nouveaux comptes rendus sont prêts.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          Droite
        </PopoverTrigger>
        <PopoverContent side="right">
          <PopoverTitle>Notifications</PopoverTitle>
          <PopoverDescription>
            Deux nouveaux comptes rendus sont prêts.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>
  );
}`,alignment:`import { Button } from "./ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Alignment() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          Début
        </PopoverTrigger>
        <PopoverContent align="start">
          <PopoverTitle>Notifications</PopoverTitle>
          <PopoverDescription>
            Deux nouveaux comptes rendus sont prêts.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          Centre
        </PopoverTrigger>
        <PopoverContent align="center">
          <PopoverTitle>Notifications</PopoverTitle>
          <PopoverDescription>
            Deux nouveaux comptes rendus sont prêts.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button tone="secondary" />}>
          Fin
        </PopoverTrigger>
        <PopoverContent align="end">
          <PopoverTitle>Notifications</PopoverTitle>
          <PopoverDescription>
            Deux nouveaux comptes rendus sont prêts.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>
  );
}`,"view-settings":`import { SlidersHorizontal } from "lucide-react";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function ViewSettings() {
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            tone="secondary"
            leading={<Icon icon={SlidersHorizontal} />}
          />
        }
      >
        Affichage
      </PopoverTrigger>
      <PopoverContent padded align="start">
        <PopoverTitle>Affichage</PopoverTitle>
        <PopoverDescription>
          Choisissez le nombre de jours d’activité à afficher.
        </PopoverDescription>
        <Field>
          <FieldLabel>Jours affichés</FieldLabel>
          <Input inputMode="numeric" defaultValue="30" />
        </Field>
        <PopoverClose render={<Button tone="primary" size="small" />}>
          Appliquer
        </PopoverClose>
      </PopoverContent>
    </Popover>
  );
}`,empty:`import { Bell } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Empty() {
  return (
    <Popover>
      <PopoverTrigger
        render={<Button tone="ghost" leading={<Icon icon={Bell} />} />}
      >
        Notifications
      </PopoverTrigger>
      <PopoverContent padded>
        <PopoverTitle>Aucune notification</PopoverTitle>
        <PopoverDescription>
          Les comptes rendus apparaissent ici dès la fin d’un appel.
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}`,growing:`import { Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "./ui/popover";

export function Growing() {
  const people = [
    "Clara Moreau",
    "Lucas Bernard",
    "Inès Laurent",
    "Théo Mercier",
    "Nadia Diallo",
  ];
  const [shown, setShown] = useState(1);
  return (
    <Popover onOpenChange={(open) => open && setShown(1)}>
      <PopoverTrigger
        render={<Button tone="secondary" leading={<Icon icon={Plus} />} />}
      >
        Ajouter des participants
      </PopoverTrigger>
      <PopoverContent padded lockSide align="start">
        <PopoverTitle>Participants</PopoverTitle>
        <ul
          style={{
            display: "grid",
            gap: "var(--space-4)",
            margin: 0,
            padding: 0,
            listStyle: "none",
          }}
        >
          {people.slice(0, shown).map((name) => (
            <li
              key={name}
              style={{
                padding: "var(--space-4) var(--space-6)",
                borderRadius: "var(--radius-button)",
                cornerShape: "squircle",
                background: "var(--color-subtle)",
              }}
            >
              {name}
            </li>
          ))}
        </ul>
        <Button
          tone="ghost"
          size="small"
          disabled={shown === people.length}
          onClick={() => setShown(shown + 1)}
        >
          Ajouter
        </Button>
      </PopoverContent>
    </Popover>
  );
}`,confirm:`import { Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Popover, PopoverContent } from "./ui/popover";

export function Confirm() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={trigger}
        tone="danger-soft"
        leading={<Icon icon={Trash2} />}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        Supprimer la réunion
      </Button>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={trigger}
          aria-label="Supprimer cette réunion ?"
          align="start"
        >
          <div
            style={{
              display: "grid",
              gap: "var(--space-4)",
              width: 280,
              padding: "var(--space-6)",
            }}
          >
            <strong>Supprimer cette réunion ?</strong>
            <span
              style={{
                color: "var(--color-text-3)",
                fontSize: "var(--text-note)",
              }}
            >
              Réunion mensuelle de mars
            </span>
            <div
              style={{
                display: "grid",
                gridAutoFlow: "column",
                gridAutoColumns: "minmax(0, 1fr)",
                gap: "var(--space-4)",
              }}
            >
              <Button
                tone="ghost"
                size="small"
                autoFocus
                onClick={() => setOpen(false)}
              >
                Annuler
              </Button>
              <Button tone="danger" size="small" onClick={() => setOpen(false)}>
                Supprimer
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}`,draft:`import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";
import { Popover, PopoverContent } from "./ui/popover";

export function Draft() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button
        ref={trigger}
        tone="secondary"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        Enregistrer comme modèle
      </Button>
      <Popover open={open} onOpenChange={setOpen} disablePointerDismissal>
        <PopoverContent
          anchor={trigger}
          aria-label="Enregistrer comme modèle"
          side="top"
          align="start"
        >
          <div
            style={{
              display: "grid",
              gap: "var(--space-4)",
              width: 280,
              padding: "var(--space-6)",
            }}
          >
            <Field>
              <FieldLabel>Nom du modèle</FieldLabel>
              <Input
                value={name}
                placeholder="Point hebdo"
                autoFocus
                onValueChange={setName}
              />
            </Field>
            <div
              style={{
                display: "grid",
                gridAutoFlow: "column",
                gridAutoColumns: "minmax(0, 1fr)",
                gap: "var(--space-4)",
              }}
            >
              <Button tone="ghost" size="small" onClick={() => setOpen(false)}>
                Annuler
              </Button>
              <Button
                tone="primary"
                size="small"
                disabled={name.trim() === ""}
                onClick={() => setOpen(false)}
              >
                Enregistrer
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}`,"from-menu":`import { MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";
import { Popover, PopoverContent } from "./ui/popover";

export function FromMenu() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Menu>
        <MenuTrigger ref={trigger} render={<Button tone="secondary" />}>
          Actions
        </MenuTrigger>
        <MenuContent align="start">
          <MenuItem onClick={() => setOpen(true)}>
            <Icon icon={MessageSquare} />
            Ajouter un commentaire
          </MenuItem>
        </MenuContent>
      </Menu>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={trigger}
          aria-label="Commentaire"
          align="start"
          initialFocus
        >
          <div
            style={{
              display: "grid",
              gap: "var(--space-4)",
              width: 280,
              padding: "var(--space-6)",
            }}
          >
            <strong>Commentaire</strong>
            <span
              style={{
                color: "var(--color-text-3)",
                fontSize: "var(--text-note)",
              }}
            >
              Le focus arrive directement ici à la fermeture du menu.
            </span>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}`,"at-text":`import { type VirtualElement } from "@floating-ui/dom";
import { Bold, Highlighter, MessageSquare } from "lucide-react";
import { useRef, useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Popover, PopoverContent } from "./ui/popover";
import { useRoundSelection } from "./ui/round-selection";

export function AtText() {
  const [open, setOpen] = useState(false);
  const anchor = useRef<VirtualElement | null>(null);
  const text = useRef<HTMLParagraphElement>(null);
  useRoundSelection(text, { held: open });
  const place = () => {
    const selection = document.getSelection();
    if (
      selection === null ||
      selection.isCollapsed ||
      !text.current?.contains(selection.anchorNode)
    ) {
      setOpen(false);
      return;
    }
    const range = selection.getRangeAt(0).cloneRange();
    anchor.current = {
      getBoundingClientRect: () => range.getBoundingClientRect(),
      getClientRects: () => range.getClientRects(),
      contextElement: text.current,
    };
    setOpen(true);
  };
  return (
    <>
      <p
        ref={text}
        onPointerUp={place}
        onKeyUp={(event) => event.key.startsWith("Arrow") && place()}
        style={{
          maxWidth: 560,
          margin: 0,
          lineHeight: "var(--leading-subtitle)",
        }}
      >
        Nous mettons à jour le devis pour 40 postes sur un engagement d’un an.
        Le déploiement démarre la deuxième semaine d’avril, en commençant par
        l’équipe commerciale pendant quinze jours. Sélectionnez quelques mots
        ici pour essayer la barre de mise en forme.
      </p>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverContent
          anchor={() => anchor.current}
          aria-label="Texte sélectionné"
          side="top"
          sideOffset={8}
        >
          <div style={{ display: "flex", gap: "var(--control-gap)" }}>
            <IconButton
              label="Gras"
              size="small"
              onClick={() => setOpen(false)}
            >
              <Icon icon={Bold} />
            </IconButton>
            <IconButton
              label="Surligner"
              size="small"
              onClick={() => setOpen(false)}
            >
              <Icon icon={Highlighter} />
            </IconButton>
            <IconButton
              label="Commentaire"
              size="small"
              onClick={() => setOpen(false)}
            >
              <Icon icon={MessageSquare} />
            </IconButton>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}`}};export{e as default};