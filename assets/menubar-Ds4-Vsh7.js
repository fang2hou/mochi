var e={texts:{basic:`Exemple de base`,basicNote:`Lorsqu’un menu est ouvert, le pointeur et les flèches gauche et droite ouvrent aussitôt le suivant.`,choices:`Cases à cocher et boutons radio`,disabled:`Désactivé`,commands:`Commandes du document`,file:`Fichier`,edit:`Édition`,view:`Affichage`,zoom:`Zoom`,help:`Aide`,newDocument:`Nouveau document`,open:`Ouvrir…`,export:`Exporter`,plainText:`Texte brut`,print:`Imprimer…`,undo:`Annuler`,redo:`Rétablir`,cut:`Couper`,copy:`Copier`,paste:`Coller`,shortcuts:`Raccourcis clavier`,contact:`Contacter l’assistance`,ruler:`Règle`,outline:`Plan`,pageSize:`Format de page`},code:{basic:`import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "./ui/menubar";

export function Basic() {
  return (
    <Menubar aria-label="Commandes du document">
      <MenubarMenu>
        <MenubarTrigger>Fichier</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Nouveau document
            <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Ouvrir…
            <MenubarShortcut>⌘O</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>Exporter</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>PDF</MenubarItem>
              <MenubarItem>Markdown</MenubarItem>
              <MenubarItem>Texte brut</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarItem>
            Imprimer…
            <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Édition</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Annuler
            <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled>
            Rétablir
            <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            Couper
            <MenubarShortcut>⌘X</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Copier
            <MenubarShortcut>⌘C</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Coller
            <MenubarShortcut>⌘V</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Aide</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Raccourcis clavier</MenubarItem>
          <MenubarItem>Contacter l’assistance</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`,choices:`import { useState } from "react";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroupLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarTrigger,
} from "./ui/menubar";

export function Choices() {
  const [hasRuler, setRuler] = useState(true);
  const [hasOutline, setOutline] = useState(false);
  const [zoom, setZoom] = useState("100");
  return (
    <Menubar aria-label="Commandes du document">
      <MenubarMenu>
        <MenubarTrigger>Affichage</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked={hasRuler} onCheckedChange={setRuler}>
            Règle
          </MenubarCheckboxItem>
          <MenubarCheckboxItem
            checked={hasOutline}
            onCheckedChange={setOutline}
          >
            Plan
          </MenubarCheckboxItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Zoom</MenubarTrigger>
        <MenubarContent>
          <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
            <MenubarGroupLabel>Format de page</MenubarGroupLabel>
            <MenubarRadioItem value="75">75%</MenubarRadioItem>
            <MenubarRadioItem value="100">100%</MenubarRadioItem>
            <MenubarRadioItem value="150">150%</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`,"disabled-menu":`import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "./ui/menubar";

export function DisabledMenu() {
  return (
    <Menubar aria-label="Commandes du document">
      <MenubarMenu>
        <MenubarTrigger>Fichier</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Nouveau document</MenubarItem>
          <MenubarItem>Ouvrir…</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu disabled>
        <MenubarTrigger>Édition</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Copier</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Aide</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Contacter l’assistance</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}`}};export{e as default};