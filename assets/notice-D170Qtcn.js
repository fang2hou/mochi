var e={texts:{basic:`Exemple de base`,titled:`Avec titre`,narrow:`Conteneur étroit`,again:`Réafficher`,tones:`Teintes`,tonesNote:`Chaque teinte affiche l’icône correspondante et s’annonce de façon adaptée aux lecteurs d’écran.`,readOnly2:`Ce document est en lecture seule`,prices:`Les nouveaux tarifs prennent effet demain`,drafted:`Un brouillon est prêt pour relecture`,allSaved:`Modifications enregistrées`,notSaved:`Mis à jour dans une autre session, vos modifications n’ont pas été enregistrées`,payment:`Impossible de vérifier votre paiement`,withActions:`Avec actions`,withActionsNote:``,offline:`Vous êtes hors ligne`,offlineText:`Vos modifications seront enregistrées dès le retour de la connexion.`,close:`Fermer`,reconnect:`Reconnecter`,scene:`Conflit de versions`,minutes:`Compte rendu`,latest:`Mettre à jour`,keep:`Garder celle-ci`,elsewhere:`Modifié dans un autre onglet`,agreed:`Nous avons convenu d’un lancement le 10 mars et de deux présentations clients en février.`,strengths:`Intensités`,strengthsNote:`Utilisez quiet par défaut, et réservez strong au seul encart incontournable de la page, comme une erreur qui bloque le travail.`,strongTones:`Teintes en mode strong`,closable:`Avec bouton de fermeture`,flush:`Bord à bord`,flushNote:`S’utilise pour un encart qui concerne toute la page\xA0; il s’étend d’un bord à l’autre.`,banner:`Bannière d’erreur`,usage:`Impossible de charger la consommation`,exported:`Échec d’export`,exportedNote:`Indiquez clairement ce qui a échoué et proposez tout de suite de quoi relancer.`,retry:`Réessayer`,failed:`Impossible d’exporter le compte rendu`,failedNote:`Vérifiez votre connexion puis réessayez.`},code:{basic:`import { Notice } from "./ui/notice";

export function Basic() {
  return (
    <Notice style={{ width: 640 }}>Ce document est en lecture seule</Notice>
  );
}`,tones:`import { Notice } from "./ui/notice";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice tone="neutral">Ce document est en lecture seule</Notice>
      <Notice tone="info">Les nouveaux tarifs prennent effet demain</Notice>
      <Notice tone="ai">Un brouillon est prêt pour relecture</Notice>
      <Notice tone="success">Modifications enregistrées</Notice>
      <Notice tone="warning">
        Mis à jour dans une autre session, vos modifications n’ont pas été
        enregistrées
      </Notice>
      <Notice tone="danger">Impossible de vérifier votre paiement</Notice>
    </div>
  );
}`,strengths:`import { Notice } from "./ui/notice";

export function Strengths() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice tone="warning" emphasis="quiet" title="Vous êtes hors ligne">
        Vos modifications seront enregistrées dès le retour de la connexion.
      </Notice>
      <Notice tone="warning" emphasis="strong" title="Vous êtes hors ligne">
        Vos modifications seront enregistrées dès le retour de la connexion.
      </Notice>
    </div>
  );
}`,"strong-tones":`import { Notice } from "./ui/notice";

export function StrongTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Notice
        tone="neutral"
        emphasis="strong"
        title="Ce document est en lecture seule"
      />
      <Notice
        tone="info"
        emphasis="strong"
        title="Les nouveaux tarifs prennent effet demain"
      />
      <Notice
        tone="ai"
        emphasis="strong"
        title="Un brouillon est prêt pour relecture"
      />
      <Notice
        tone="success"
        emphasis="strong"
        title="Modifications enregistrées"
      />
      <Notice
        tone="warning"
        emphasis="strong"
        title="Mis à jour dans une autre session, vos modifications n’ont pas été enregistrées"
      />
      <Notice
        tone="danger"
        emphasis="strong"
        title="Impossible de vérifier votre paiement"
      />
    </div>
  );
}`,"with-title":`import { Notice } from "./ui/notice";

export function WithTitle() {
  return (
    <Notice tone="warning" title="Vous êtes hors ligne" style={{ width: 640 }}>
      Vos modifications seront enregistrées dès le retour de la connexion.
    </Notice>
  );
}`,"with-actions":`import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function WithActions() {
  return (
    <Notice
      tone="warning"
      title="Vous êtes hors ligne"
      style={{ width: 640 }}
      actions={
        <>
          <Button tone="ghost" size="compact">
            Fermer
          </Button>
          <Button tone="ghost" size="compact">
            Reconnecter
          </Button>
        </>
      }
    >
      Vos modifications seront enregistrées dès le retour de la connexion.
    </Notice>
  );
}`,narrow:`import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function Narrow() {
  return (
    <Notice
      tone="warning"
      title="Vous êtes hors ligne"
      style={{ width: 340 }}
      actions={
        <>
          <Button tone="ghost" size="compact">
            Fermer
          </Button>
          <Button tone="ghost" size="compact">
            Reconnecter
          </Button>
        </>
      }
    >
      Vos modifications seront enregistrées dès le retour de la connexion.
    </Notice>
  );
}`,closable:`import { useState } from "react";
import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function Closable() {
  const [open, setOpen] = useState(true);
  return open ? (
    <Notice
      tone="success"
      style={{ width: 640 }}
      onClose={() => setOpen(false)}
    >
      Modifications enregistrées
    </Notice>
  ) : (
    <Button tone="ghost" size="small" onClick={() => setOpen(true)}>
      Réafficher
    </Button>
  );
}`,failed:`import { ErrorBanner } from "./ui/notice";

export function Failed() {
  return <ErrorBanner>Impossible de charger la consommation</ErrorBanner>;
}`,"export-failed":`import { Button } from "./ui/button";
import { ErrorBanner } from "./ui/notice";

export function ExportFailed() {
  return (
    <ErrorBanner
      title="Impossible d’exporter le compte rendu"
      style={{ width: 440 }}
      actions={
        <Button tone="ghost" size="compact">
          Réessayer
        </Button>
      }
    >
      Vérifiez votre connexion puis réessayez.
    </ErrorBanner>
  );
}`,"across-the-page":`import { useState } from "react";
import { Button } from "./ui/button";
import { Notice } from "./ui/notice";

export function AcrossThePage() {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ width: "100%", minHeight: 160 }}>
      {open && (
        <Notice tone="info" flush onClose={() => setOpen(false)}>
          Les nouveaux tarifs prennent effet demain
        </Notice>
      )}
      <div style={{ padding: "var(--space-8)" }}>
        {open ? (
          "Nous avons convenu d’un lancement le 10 mars et de deux présentations clients en février."
        ) : (
          <Button tone="ghost" size="small" onClick={() => setOpen(true)}>
            Réafficher
          </Button>
        )}
      </div>
    </div>
  );
}`,conflict:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Notice } from "./ui/notice";

export function Conflict() {
  const [conflict, setConflict] = useState(true);
  return (
    <Card style={{ width: 720 }}>
      <CardHeader>
        <CardTitle>Compte rendu</CardTitle>
      </CardHeader>
      {conflict && (
        <Notice
          tone="warning"
          actions={
            <>
              <Button
                tone="ghost"
                size="compact"
                onClick={() => setConflict(false)}
              >
                Mettre à jour
              </Button>
              <Button
                tone="ghost"
                size="compact"
                onClick={() => setConflict(false)}
              >
                Garder celle-ci
              </Button>
            </>
          }
        >
          Modifié dans un autre onglet
        </Notice>
      )}
      Nous avons convenu d’un lancement le 10 mars et de deux présentations
      clients en février.
      {!conflict && (
        <Button tone="ghost" size="small" onClick={() => setConflict(true)}>
          Réafficher
        </Button>
      )}
    </Card>
  );
}`}};export{e as default};