var e={texts:{basic:`Exemple de base`,shortcuts:`Avec raccourcis`,disabled:`Entrée désactivée`,danger:`Action destructive`,links:`Liens`,help:`Aide`,viewOptions:`Options d’affichage`,create:`Nouveau`,blank:`Note vierge`,fromFile:`Importer un fichier`,actions:`Actions`,edit:`Modifier`,duplicate:`Dupliquer`,archive:`Archiver`,remove:`Supprimer`,byIcon:`Bouton icône`,moreActions:`Plus d’actions`,share:`Partager`,copyLink:`Copier le lien`,single:`Choix unique`,order:`Trier par`,orders:{updated:`Dernière modification`,created:`Date de création`,title:`Titre`},view:`Affichage`,rowHeight:`Hauteur de ligne`,compact:`Compacte`,regular:`Normale`,relaxed:`Aérée`,columns:`Colonnes`,owner:`Responsable`,updatedAt:`Modifié le`,subRow:`Sous-menu`,exportIt:`Exporter`,asFile:`Exporter`,controlled:`Contrôlé`,isOpen:`Ouvert`,isClosed:`Fermé`,close:`Fermer`,scene:`Dans une liste`,sceneNote:``,note1:`Point d’équipe hebdo`,note2:`Cadrage nouvelle fonction`,note3:`Entretiens candidats`,at1:`Aujourd’hui, 14 h 20`,at2:`Hier`,at3:`18 déc.`,ofActions:` : actions`,rename:`Renommer`,move:`Déplacer`,meetings:`Réunions`,planning:`Cadrage`,hiring:`Recrutement`},code:{basic:`import { FileDown, FileText, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";

export function Basic() {
  return (
    <Menu>
      <MenuTrigger
        render={<Button tone="primary" leading={<Icon icon={Plus} />} />}
      >
        Nouveau
      </MenuTrigger>
      <MenuContent align="start">
        <MenuItem>
          <Icon icon={FileText} />
          Note vierge
        </MenuItem>
        <MenuItem>
          <Icon icon={FileDown} />
          Importer un fichier
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}`,"from-icon":`import { Link, MoreHorizontal, Share2 } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";

export function FromIcon() {
  return (
    <Menu>
      <MenuTrigger
        render={
          <IconButton label="Plus d’actions">
            <Icon icon={MoreHorizontal} size={20} />
          </IconButton>
        }
      />
      <MenuContent label="Plus d’actions">
        <MenuItem>
          <Icon icon={Share2} />
          Partager
        </MenuItem>
        <MenuItem>
          <Icon icon={Link} />
          Copier le lien
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}`,shortcuts:`import { Copy, Pencil } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuShortcut,
  MenuTrigger,
} from "./ui/menu";

export function Shortcuts() {
  return (
    <Menu>
      <MenuTrigger render={<Button tone="secondary" />}>Actions</MenuTrigger>
      <MenuContent align="start">
        <MenuItem>
          <Icon icon={Pencil} />
          Modifier
          <MenuShortcut>⌘E</MenuShortcut>
        </MenuItem>
        <MenuItem>
          <Icon icon={Copy} />
          Dupliquer
          <MenuShortcut>⌘D</MenuShortcut>
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}`,disabled:`import { Archive, Pencil } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";

export function Disabled() {
  return (
    <Menu>
      <MenuTrigger render={<Button tone="secondary" />}>Actions</MenuTrigger>
      <MenuContent align="start">
        <MenuItem>
          <Icon icon={Pencil} />
          Modifier
        </MenuItem>
        <MenuItem disabled>
          <Icon icon={Archive} />
          Archiver
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}`,destructive:`import { Copy, Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from "./ui/menu";

export function Destructive() {
  return (
    <Menu>
      <MenuTrigger render={<Button tone="secondary" />}>Actions</MenuTrigger>
      <MenuContent align="start">
        <MenuItem>
          <Icon icon={Copy} />
          Dupliquer
        </MenuItem>
        <MenuSeparator />
        <MenuItem tone="danger">
          <Icon icon={Trash2} />
          Supprimer
          <MenuShortcut>⌫</MenuShortcut>
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}`,links:`import { ExternalLink } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuLinkItem, MenuTrigger } from "./ui/menu";

export function Links() {
  return (
    <Menu>
      <MenuTrigger render={<Button tone="secondary" />}>Aide</MenuTrigger>
      <MenuContent align="start">
        <MenuLinkItem href="https://base-ui.com" target="_blank">
          <Icon icon={ExternalLink} />
          Base UI
        </MenuLinkItem>
      </MenuContent>
    </Menu>
  );
}`,"one-of-several":`import { useState } from "react";
import { Button } from "./ui/button";
import { Menu, MenuRadioOptions, MenuContent, MenuTrigger } from "./ui/menu";

export function OneOfSeveral() {
  const [order, setOrder] = useState("updated");
  return (
    <Menu>
      <MenuTrigger render={<Button tone="secondary" />}>Trier par</MenuTrigger>
      <MenuContent align="start">
        <MenuRadioOptions
          label="Trier par"
          value={order}
          options={[
            { value: "updated", label: "Dernière modification" },
            { value: "created", label: "Date de création" },
            { value: "title", label: "Titre" },
          ]}
          onValueChange={setOrder}
        />
      </MenuContent>
    </Menu>
  );
}`,"view-options":`import { useState } from "react";
import { Button } from "./ui/button";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from "./ui/menu";

export function ViewOptions() {
  const [density, setDensity] = useState("regular");
  const [showOwner, setShowOwner] = useState(true);
  const [showUpdated, setShowUpdated] = useState(false);
  return (
    <Menu>
      <MenuTrigger render={<Button tone="secondary" />}>Affichage</MenuTrigger>
      <MenuContent align="start">
        <MenuRadioGroup value={density} onValueChange={setDensity}>
          <MenuGroupLabel>Hauteur de ligne</MenuGroupLabel>
          <MenuRadioItem value="compact">Compacte</MenuRadioItem>
          <MenuRadioItem value="regular">Normale</MenuRadioItem>
          <MenuRadioItem value="relaxed">Aérée</MenuRadioItem>
        </MenuRadioGroup>
        <MenuSeparator />
        <MenuGroup>
          <MenuGroupLabel>Colonnes</MenuGroupLabel>
          <MenuCheckboxItem checked={showOwner} onCheckedChange={setShowOwner}>
            Responsable
          </MenuCheckboxItem>
          <MenuCheckboxItem
            checked={showUpdated}
            onCheckedChange={setShowUpdated}
          >
            Modifié le
          </MenuCheckboxItem>
        </MenuGroup>
      </MenuContent>
    </Menu>
  );
}`,submenu:`import { FileDown, Link } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "./ui/menu";

export function Submenu() {
  return (
    <Menu>
      <MenuTrigger render={<Button tone="secondary" />}>Exporter</MenuTrigger>
      <MenuContent align="start">
        <MenuItem>
          <Icon icon={Link} />
          Copier le lien
        </MenuItem>
        <MenuSub>
          <MenuSubTrigger>
            <Icon icon={FileDown} />
            Exporter
          </MenuSubTrigger>
          <MenuSubContent>
            <MenuItem>Markdown</MenuItem>
            <MenuItem>PDF</MenuItem>
            <MenuItem>Word</MenuItem>
          </MenuSubContent>
        </MenuSub>
      </MenuContent>
    </Menu>
  );
}`,controlled:`import { useState } from "react";
import { Button } from "./ui/button";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";

export function Controlled() {
  const [open, setOpen] = useState(false);
  return (
    <Menu open={open} onOpenChange={setOpen}>
      <MenuTrigger render={<Button tone="ghost" />}>
        {open ? "Ouvert" : "Fermé"}
      </MenuTrigger>
      <MenuContent align="start">
        <MenuItem onClick={() => setOpen(false)}>Fermer</MenuItem>
      </MenuContent>
    </Menu>
  );
}`,"in-a-list":`import {
  Copy,
  FileText,
  FolderInput,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "./ui/menu";

function RowMenu({ title }: { readonly title: string }) {
  return (
    <Menu>
      <MenuTrigger
        render={
          <IconButton label={title + " : actions"} size="small">
            <Icon icon={MoreHorizontal} />
          </IconButton>
        }
      />
      <MenuContent label={title + " : actions"}>
        <MenuItem>
          <Icon icon={Pencil} />
          Renommer
        </MenuItem>
        <MenuItem>
          <Icon icon={Copy} />
          Dupliquer
        </MenuItem>
        <MenuSub>
          <MenuSubTrigger>
            <Icon icon={FolderInput} />
            Déplacer
          </MenuSubTrigger>
          <MenuSubContent>
            <MenuItem>Réunions</MenuItem>
            <MenuItem>Cadrage</MenuItem>
            <MenuItem>Recrutement</MenuItem>
          </MenuSubContent>
        </MenuSub>
        <MenuSeparator />
        <MenuItem tone="danger">
          <Icon icon={Trash2} />
          Supprimer
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}

export function InAList() {
  const notes = [
    { title: "Point d’équipe hebdo", updated: "Aujourd’hui, 14 h 20" },
    { title: "Cadrage nouvelle fonction", updated: "Hier" },
    { title: "Entretiens candidats", updated: "18 déc." },
  ];
  return (
    <ul
      style={{
        width: 520,
        margin: 0,
        padding: "var(--space-2)",
        border: "1px solid var(--color-border)",
        borderRadius: "calc(16px + 11px * var(--squircle-offset))",
        cornerShape: "squircle",
        listStyle: "none",
      }}
    >
      {notes.map((note, index) => (
        <li
          key={note.title}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-5)",
            height: 45,
            padding: "0 var(--space-3) 0 var(--space-5)",
            borderTop: index > 0 ? "1px solid var(--color-border)" : undefined,
          }}
        >
          <Icon icon={FileText} size={20} />
          <span style={{ flex: 1, minWidth: 0, fontWeight: 500 }}>
            {note.title}
          </span>
          <span
            className="ui-tabular"
            style={{
              color: "var(--color-text-3)",
              fontSize: "var(--text-label)",
            }}
          >
            {note.updated}
          </span>
          <RowMenu title={note.title} />
        </li>
      ))}
    </ul>
  );
}`}};export{e as default};