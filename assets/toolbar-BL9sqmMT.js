var e={texts:{basic:`Exemple de base`,pressed:`Boutons bascule`,disabled:`Désactivé`,editor:`Barre d’éditeur`,editorNote:`Entrez dans la barre avec Tab, puis déplacez-vous d’un contrôle à l’autre avec les flèches.`,withInput:`Champ et lien`,vertical:`Barre verticale`,format:`Mise en forme`,undo:`Annuler`,redo:`Rétablir`,heading:`Titre 2`,bold:`Gras`,italic:`Italique`,strike:`Barré`,link:`Lien`,bullets:`Liste à puces`,documents:`Documents`,search:`Chercher un document`,guide:`Guide`,layout:`Alignement`,left:`Aligner à gauche`,center:`Centrer`,right:`Aligner à droite`},code:{basic:`import { Redo2, Undo2 } from "lucide-react";
import {
  Toolbar,
  ToolbarButton,
  ToolbarIconButton,
  ToolbarSeparator,
} from "./ui/toolbar";

export function Basic() {
  return (
    <Toolbar aria-label="Mise en forme">
      <ToolbarIconButton icon={Undo2} label="Annuler" />
      <ToolbarIconButton icon={Redo2} label="Rétablir" />
      <ToolbarSeparator />
      <ToolbarButton>Titre 2</ToolbarButton>
    </Toolbar>
  );
}`,pressed:`import { Bold, Italic } from "lucide-react";
import { useState } from "react";
import { Toolbar, ToolbarIconButton } from "./ui/toolbar";

export function Pressed() {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  return (
    <Toolbar aria-label="Mise en forme">
      <ToolbarIconButton
        icon={Bold}
        label="Gras"
        pressed={bold}
        onClick={() => setBold(!bold)}
      />
      <ToolbarIconButton
        icon={Italic}
        label="Italique"
        pressed={italic}
        onClick={() => setItalic(!italic)}
      />
    </Toolbar>
  );
}`,disabled:`import { Redo2, Undo2 } from "lucide-react";
import { Toolbar, ToolbarIconButton } from "./ui/toolbar";

export function Disabled() {
  return (
    <Toolbar aria-label="Mise en forme">
      <ToolbarIconButton icon={Undo2} label="Annuler" />
      <ToolbarIconButton icon={Redo2} label="Rétablir" disabled />
    </Toolbar>
  );
}`,"with-input":`import { Search } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Toolbar,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from "./ui/toolbar";

export function WithInput() {
  return (
    <Toolbar aria-label="Documents" style={{ width: 420 }}>
      <span
        style={{
          display: "flex",
          marginInline: "var(--space-4) var(--space-2)",
          color: "var(--color-text-3)",
        }}
      >
        <Icon icon={Search} />
      </span>
      <ToolbarInput
        aria-label="Chercher un document"
        placeholder="Chercher un document"
      />
      <ToolbarSeparator />
      <ToolbarLink href="#toolbar">Guide</ToolbarLink>
    </Toolbar>
  );
}`,upright:`import { AlignCenter, AlignLeft, AlignRight, Link } from "lucide-react";
import { useState } from "react";
import { Toolbar, ToolbarIconButton, ToolbarSeparator } from "./ui/toolbar";

export function Upright() {
  const [alignment, setAlignment] = useState("left");
  return (
    <Toolbar aria-label="Alignement" orientation="vertical">
      <ToolbarIconButton
        icon={AlignLeft}
        label="Aligner à gauche"
        pressed={alignment === "left"}
        onClick={() => setAlignment("left")}
      />
      <ToolbarIconButton
        icon={AlignCenter}
        label="Centrer"
        pressed={alignment === "center"}
        onClick={() => setAlignment("center")}
      />
      <ToolbarIconButton
        icon={AlignRight}
        label="Aligner à droite"
        pressed={alignment === "right"}
        onClick={() => setAlignment("right")}
      />
      <ToolbarSeparator />
      <ToolbarIconButton icon={Link} label="Lien" />
    </Toolbar>
  );
}`,editor:`import {
  Bold,
  ChevronDown,
  Italic,
  Link,
  List as ListIcon,
  Redo2,
  Strikethrough,
  Undo2,
} from "lucide-react";
import { useState } from "react";
import { Icon } from "./ui/icon";
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarIconButton,
  ToolbarSeparator,
} from "./ui/toolbar";

export function Editor() {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  const [struck, setStruck] = useState(false);
  return (
    <Toolbar aria-label="Mise en forme">
      <ToolbarGroup>
        <ToolbarIconButton icon={Undo2} label="Annuler" />
        <ToolbarIconButton icon={Redo2} label="Rétablir" disabled />
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton trailing={<Icon icon={ChevronDown} />}>
        Titre 2
      </ToolbarButton>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolbarIconButton
          icon={Bold}
          label="Gras"
          pressed={bold}
          onClick={() => setBold(!bold)}
        />
        <ToolbarIconButton
          icon={Italic}
          label="Italique"
          pressed={italic}
          onClick={() => setItalic(!italic)}
        />
        <ToolbarIconButton
          icon={Strikethrough}
          label="Barré"
          pressed={struck}
          onClick={() => setStruck(!struck)}
        />
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolbarIconButton icon={Link} label="Lien" />
        <ToolbarIconButton icon={ListIcon} label="Liste à puces" />
      </ToolbarGroup>
    </Toolbar>
  );
}`}};export{e as default};