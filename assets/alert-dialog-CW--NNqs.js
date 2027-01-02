var e={texts:{danger:`Action destructive`,warning:`Avertissement`,locked:`Verrouillé pendant l’action`,lockedNote:`Les boutons restent désactivés et le dialogue demeure ouvert jusqu’à la fin du traitement.`,confirm:`Confirmation simple`,confirmNote:`Le focus se place d’abord sur Annuler et le clic extérieur est ignoré pour éviter toute erreur.`,end:`Terminer la réunion`,endTitle:`Terminer la réunion ?`,endText:`L’enregistrement s’arrête et le compte rendu est généré.`,endIt:`Terminer`,remove:`Supprimer la réunion`,removeTitle:`Supprimer cette réunion ?`,removeText:`L’enregistrement et le compte rendu seront supprimés définitivement.`,removeIt:`Supprimer`,overwrite:`Remplacer`,overwriteTitle:`Remplacer les modifications d’un collègue ?`,overwriteText:`Un membre de l’équipe a modifié cette note il y a trois minutes.`,overwriteIt:`Remplacer`,parts:`Composition`,partsNote:`Assemblez directement les sous-composants AlertDialog quand ConfirmDialog ne suffit pas.`,discard:`Abandonner le brouillon`,discardTitle:`Abandonner le brouillon ?`,discardText:`La note commencée n’a pas été enregistrée.`,backToEdit:`Continuer la saisie`,discardIt:`Abandonner`,strongDanger:`Conséquences graves et définitives`,strongNote:`Réservez emphasis="strong" aux conséquences graves et irréversibles.`,strongWarning:`Avertissement grave`,erase:`Supprimer l’espace`,eraseTitle:`Supprimer cet espace de travail ?`,eraseText:`Les 42 membres perdront leur accès et toutes les données seront définitivement effacées.`,typeName:`Saisissez « Studio Boréal » pour confirmer`,workspace:`Studio Boréal`,cancel:`Annuler`,eraseIt:`Supprimer`,transfer:`Tout virer`,transferTitle:`Virer 48 000 € ?`,transferText:`Le virement est immédiat et ne peut pas être annulé.`,transferIt:`Virer`},code:{basic:`import { LogOut } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Basic() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setOpen(true)}>
        Terminer la réunion
      </Button>
      <ConfirmDialog
        open={open}
        icon={LogOut}
        title="Terminer la réunion ?"
        body="L’enregistrement s’arrête et le compte rendu est généré."
        confirmLabel="Terminer"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,danger:`import { Trash2 } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Danger() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="danger-soft" onClick={() => setOpen(true)}>
        Supprimer la réunion
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        icon={Trash2}
        title="Supprimer cette réunion ?"
        body="L’enregistrement et le compte rendu seront supprimés définitivement."
        confirmLabel="Supprimer"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,warning:`import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Warning() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="warning-soft" onClick={() => setOpen(true)}>
        Remplacer
      </Button>
      <ConfirmDialog
        open={open}
        tone="warning"
        title="Remplacer les modifications d’un collègue ?"
        body="Un membre de l’équipe a modifié cette note il y a trois minutes."
        confirmLabel="Remplacer"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,"strong-danger":`import { Trash2 } from "lucide-react";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { Button } from "./ui/button";
import { Field, FieldLabel } from "./ui/field";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function StrongDanger() {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setTyped("");
      }}
    >
      <AlertDialogTrigger render={<Button tone="danger-soft" />}>
        Supprimer l’espace
      </AlertDialogTrigger>
      <AlertDialogContent emphasis="strong" tone="danger">
        <AlertDialogHeader>
          <AlertDialogIcon tone="danger">
            <Icon icon={Trash2} size={20} />
          </AlertDialogIcon>
          <AlertDialogTitle>Supprimer cet espace de travail ?</AlertDialogTitle>
          <AlertDialogDescription>
            Les 42 membres perdront leur accès et toutes les données seront
            définitivement effacées.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogBody>
          <Field>
            <FieldLabel>Saisissez « Studio Boréal » pour confirmer</FieldLabel>
            <Input
              autoComplete="off"
              spellCheck={false}
              value={typed}
              onValueChange={setTyped}
            />
          </Field>
        </AlertDialogBody>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button tone="ghost" />}>
            Annuler
          </AlertDialogClose>
          <Button
            tone="danger"
            disabled={typed.trim() !== "Studio Boréal"}
            onClick={() => setOpen(false)}
          >
            Supprimer
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}`,"strong-warning":`import { TriangleAlert } from "lucide-react";
import { useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function StrongWarning() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="warning-soft" onClick={() => setOpen(true)}>
        Tout virer
      </Button>
      <ConfirmDialog
        open={open}
        emphasis="strong"
        tone="warning"
        icon={TriangleAlert}
        title="Virer 48 000 € ?"
        body="Le virement est immédiat et ne peut pas être annulé."
        confirmLabel="Virer"
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}`,locked:`import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "./ui/alert-dialog";
import { Button } from "./ui/button";

export function Locked() {
  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => {
      setRunning(false);
      setOpen(false);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [running]);
  return (
    <>
      <Button tone="danger-soft" onClick={() => setOpen(true)}>
        Supprimer la réunion
      </Button>
      <ConfirmDialog
        open={open}
        tone="danger"
        icon={Trash2}
        title="Supprimer cette réunion ?"
        body="L’enregistrement et le compte rendu seront supprimés définitivement."
        confirmLabel="Supprimer"
        locked={running}
        onCancel={() => setOpen(false)}
        onConfirm={() => setRunning(true)}
      />
    </>
  );
}`,"from-parts":`import { Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogIcon,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";

export function FromParts() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button tone="secondary" />}>
        Abandonner le brouillon
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogIcon tone="danger">
            <Icon icon={Trash2} size={20} />
          </AlertDialogIcon>
          <AlertDialogTitle>Abandonner le brouillon ?</AlertDialogTitle>
          <AlertDialogDescription>
            La note commencée n’a pas été enregistrée.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button tone="ghost" />}>
            Continuer la saisie
          </AlertDialogClose>
          <AlertDialogClose render={<Button tone="danger" />}>
            Abandonner
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}`}};export{e as default};