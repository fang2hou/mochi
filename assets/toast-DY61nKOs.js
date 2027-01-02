var e={texts:{basic:`Exemple de base`,promise:`Promesse`,summarise:`Résumer`,stack:`Sans provider`,stackNote:`ToastStack fonctionne seul ou rejoint la pile d’un provider parent.`,imperativeNote:`Le décompte s’arrête au survol, et un glissement vers la droite ou le bas ferme le toast.`,declarative:`Contrôlé`,declarativeNote:`Un toast contrôlé reste affiché tant qu’il est rendu, ce qui convient aux erreurs persistantes.`,copied:`Lien copié`,oneLine:`Une ligne`,sharedTitle:`Compte rendu partagé`,sharedText:`Six participants ont reçu un e-mail. Gérez les accès dans les réglages de la réunion.`,withTitle:`Avec titre`,several:`Plusieurs toasts`,added:e=>`${e} actions à suivre ajoutées`,success:`Succès`,failure:`Erreur`,saved:`Modifications enregistrées`,notSaved:`Enregistrement impossible`,offline:`Vous êtes hors ligne. Vérifiez votre connexion.`,action:`Avec action`,removed:`« Plan de recrutement T2 » supprimé`,undo:`Annuler`,restored:`Rétabli`,withUndo:`Supprimer et annuler`,writing:`Rédaction de la synthèse…`,written:`Synthèse prête`,notWritten:`Impossible de rédiger la synthèse`,clear:`Masquer l’erreur`,raise:`Déclencher l’erreur`,retry:`Réessayer`,listFailed:`Impossible de mettre à jour la liste`,recordingError:`Erreur micro`,micFailed:`Impossible de lancer l’enregistrement. Vérifiez l’accès au micro.`},code:{basic:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function CopyLink() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => toast.add({ description: "Lien copié" })}
    >
      Une ligne
    </Button>
  );
}

export function Basic() {
  return (
    <ToastProvider>
      <CopyLink />
    </ToastProvider>
  );
}`,"with-title":`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function ShareMinutes() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({
          title: "Compte rendu partagé",
          description:
            "Six participants ont reçu un e-mail. Gérez les accès dans les réglages de la réunion.",
        })
      }
    >
      Avec titre
    </Button>
  );
}

export function WithTitle() {
  return (
    <ToastProvider>
      <ShareMinutes />
    </ToastProvider>
  );
}`,several:`import { useState } from "react";
import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function AddFollowUp() {
  const toast = useToast();
  const [count, setCount] = useState(1);
  return (
    <Button
      tone="secondary"
      onClick={() => {
        toast.add({ description: \`\${count} actions \\xE0 suivre ajout\\xE9es\` });
        setCount(count + 1);
      }}
    >
      Plusieurs toasts
    </Button>
  );
}

export function Several() {
  return (
    <ToastProvider>
      <AddFollowUp />
    </ToastProvider>
  );
}`,success:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function SaveChanges() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({
          type: "success",
          description: "Modifications enregistrées",
        })
      }
    >
      Succès
    </Button>
  );
}

export function Success() {
  return (
    <ToastProvider>
      <SaveChanges />
    </ToastProvider>
  );
}`,failure:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function FailToSave() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() =>
        toast.add({
          type: "danger",
          priority: "high",
          timeout: 0,
          title: "Enregistrement impossible",
          description: "Vous êtes hors ligne. Vérifiez votre connexion.",
        })
      }
    >
      Erreur
    </Button>
  );
}

export function Failure() {
  return (
    <ToastProvider>
      <FailToSave />
    </ToastProvider>
  );
}`,undo:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function DeleteTopic() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => {
        const id = toast.add({
          description: "« Plan de recrutement T2 » supprimé",
          actionProps: {
            children: "Annuler",
            onClick: () => {
              toast.close(id);
              toast.add({ type: "success", description: "Rétabli" });
            },
          },
        });
      }}
    >
      Supprimer et annuler
    </Button>
  );
}

export function Undo() {
  return (
    <ToastProvider>
      <DeleteTopic />
    </ToastProvider>
  );
}`,waiting:`import { Button } from "./ui/button";
import { ToastProvider, useToast } from "./ui/toast";

function Summarise() {
  const toast = useToast();
  return (
    <Button
      tone="secondary"
      onClick={() => {
        const work = new Promise((done) => window.setTimeout(done, 1800));
        void toast.promise(work, {
          loading: "Rédaction de la synthèse…",
          success: "Synthèse prête",
          error: "Impossible de rédiger la synthèse",
        });
      }}
    >
      Résumer
    </Button>
  );
}

export function Waiting() {
  return (
    <ToastProvider>
      <Summarise />
    </ToastProvider>
  );
}`,"while-true":`import { RotateCw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { TextMorph } from "./ui/text-morph";
import { Toast, ToastProvider } from "./ui/toast";

export function WhileTrue() {
  const [failed, setFailed] = useState(false);
  return (
    <ToastProvider>
      <Button tone="secondary" onClick={() => setFailed(!failed)}>
        <TextMorph
          text={failed ? "Masquer l’erreur" : "Déclencher l’erreur"}
          variants={["Masquer l’erreur", "Déclencher l’erreur"]}
          align="center"
        />
      </Button>
      {failed && (
        <Toast
          urgent
          tone="danger"
          action={
            <Button
              tone="ghost"
              size="compact"
              leading={<Icon icon={RotateCw} />}
              onClick={() => setFailed(false)}
            >
              Réessayer
            </Button>
          }
          onClose={() => setFailed(false)}
        >
          Impossible de mettre à jour la liste
        </Toast>
      )}
    </ToastProvider>
  );
}`,"without-provider":`import { useState } from "react";
import { Button } from "./ui/button";
import { Toast, ToastStack } from "./ui/toast";

export function WithoutProvider() {
  const [failed, setFailed] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setFailed(!failed)}>
        Erreur micro
      </Button>
      {failed && (
        <ToastStack>
          <Toast urgent onClose={() => setFailed(false)}>
            Impossible de lancer l’enregistrement. Vérifiez l’accès au micro.
          </Toast>
        </ToastStack>
      )}
    </>
  );
}`}};export{e as default};