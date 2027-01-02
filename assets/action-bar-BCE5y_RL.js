var e={texts:{centred:`Barre de sélection`,centredNote:`Passez framed pour regrouper les actions dans une seule barre flottante.`,selection:`Actions de sélection`,backButton:`Bouton retour`,three:`3 sélectionnés`,move:`Déplacer`,remove:`Supprimer`,clear:`Effacer la sélection`,back:`Retour à la liste`},code:{selection:`import { FolderInput, Trash2, X } from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "./ui/button";
import { ActionBar, ActionBarText } from "./ui/action-bar";
import { Icon } from "./ui/icon";

export function Selection() {
  const [open, setOpen] = useState(true);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        Actions de sélection
      </Button>
      <ActionBar framed open={open}>
        <ActionBarText>3 sélectionnés</ActionBarText>
        <Button tone="quiet" size="small" leading={<Icon icon={FolderInput} />}>
          Déplacer
        </Button>
        <Button
          tone="danger-tint"
          size="small"
          leading={<Icon icon={Trash2} />}
        >
          Supprimer
        </Button>
        <IconButton
          label="Effacer la sélection"
          tone="plain"
          size="small"
          tooltipSide="top"
          onClick={() => setOpen(false)}
        >
          <Icon icon={X} />
        </IconButton>
      </ActionBar>
    </>
  );
}`,"back-button":`import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ActionBar } from "./ui/action-bar";
import { Icon } from "./ui/icon";

export function BackButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="ghost" onClick={() => setOpen(!open)}>
        Bouton retour
      </Button>
      <ActionBar open={open}>
        <Button
          tone="ghost"
          leading={<Icon icon={ArrowLeft} />}
          onClick={() => setOpen(false)}
        >
          Retour à la liste
        </Button>
      </ActionBar>
    </>
  );
}`}};export{e as default};