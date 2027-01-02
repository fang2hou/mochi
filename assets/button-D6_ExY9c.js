var e={texts:{basic:`Exemple de base`,tones:`Teintes`,tonesNote:`Réservez primary à l’action principale et prenez une teinte plus discrète pour le reste.`,onColour:`Sur fond coloré`,onColourNote:`La teinte surface donne un bouton clair lisible sur un fond coloré.`,withIcon:`Avec icône`,iconOnly:`Icône seule`,iconOnlyNote:`La prop label définit le nom accessible et l’infobulle au survol.`,iconTones:`Teintes de bouton icône`,link:`Sous forme de lien`,linkNote:`Passez une balise <a> à la prop render pour naviguer vers une autre page.`,pressed:`État maintenu`,disabled:`Désactivé`,loading:`Chargement`,loadingNote:`Le bouton conserve sa largeur pendant le chargement et la confirmation.`,sizes:`Tailles`,sizesNote:`Quatre hauteurs disponibles (36, 32, 28 et 24 px), chacune avec un rayon d’angle adapté.`,iconSizes:`Tailles de bouton icône`,saveIt:`Enregistrer`,backToDraft:`Retour au brouillon`,cancelIt:`Annuler`,details:`Voir le détail`,later:`Plus tard`,sort:`Trier`,remove:`Supprimer`,revoke:`Révoquer`,leave:`Quitter`,overwrite:`Remplacer`,review:`Vérifier`,summary:`Résumer`,start:`Lancer la réunion`,addItem:`Ajouter`,next:`Continuer`,guide:`Lire le guide`,settings:`Paramètres`,pin:`Épingler`,edit:`Modifier`,scene:`Pied de boîte de dialogue`,sceneNote:`Dans un pied de boîte de dialogue, les boutons se partagent la largeur à parts égales et un seul prend la teinte principale.`,exportMinutes:`Exporter le compte rendu`,close:`Fermer`,sceneText:`Exporte les décisions et les actions à suivre, prêtes à partager avec les participants.`,more:`Plus`,polish:`Affiner le résumé`,exportIt:`Exporter`,advice:`Bonnes pratiques`,adviceDo:`Réservez la teinte principale à l’unique action attendue.`,adviceDont:`Ne placez pas deux boutons principaux côte à côte.`,count:`Avec compteur`,countNote:`Les lecteurs d’écran annoncent count après label, et il suffit de l’omettre lorsqu’il n’y a rien à compter.`,basket:`Panier`,news:`Notifications`},code:{basic:`import { Button } from "./ui/button";

export function Basic() {
  return <Button tone="primary">Enregistrer</Button>;
}`,tones:`import { Button } from "./ui/button";

export function Tones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="primary">Enregistrer</Button>
      <Button tone="secondary">Retour au brouillon</Button>
      <Button tone="ghost">Annuler</Button>
      <Button tone="quiet">Voir le détail</Button>
      <Button tone="plain">Plus tard</Button>
      <Button tone="danger">Supprimer</Button>
      <Button tone="danger-soft">Révoquer</Button>
      <Button tone="danger-tint">Quitter</Button>
      <Button tone="warning">Remplacer</Button>
      <Button tone="warning-soft">Vérifier</Button>
      <Button tone="ai">Résumer</Button>
    </div>
  );
}`,"on-colour":`import { Button } from "./ui/button";

export function OnColour() {
  return <Button tone="surface">Trier</Button>;
}`,"with-icon":`import { ArrowRight, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";

export function WithIcon() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="ghost" leading={<Icon icon={Plus} />}>
        Ajouter
      </Button>
      <Button tone="secondary" trailing={<Icon icon={ArrowRight} />}>
        Continuer
      </Button>
    </div>
  );
}`,"icon-only":`import { Settings } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";

export function IconOnly() {
  return (
    <IconButton label="Paramètres">
      <Icon icon={Settings} size={20} />
    </IconButton>
  );
}`,"icon-tones":`import { Pencil, Trash2 } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";

export function IconTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <IconButton label="Modifier" tone="primary">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label="Modifier" tone="secondary">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label="Modifier" tone="ghost">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label="Modifier" tone="quiet">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label="Modifier" tone="plain">
        <Icon icon={Pencil} size={20} />
      </IconButton>
      <IconButton label="Supprimer" tone="danger">
        <Icon icon={Trash2} size={20} />
      </IconButton>
    </div>
  );
}`,"with-count":`import { Bell, ShoppingCart } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";

export function WithCount() {
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <IconButton label="Notifications" tone="plain" count={3}>
        <Icon icon={Bell} size={20} />
      </IconButton>
      <IconButton label="Panier" count={2}>
        <Icon icon={ShoppingCart} size={20} />
      </IconButton>
    </div>
  );
}`,"as-link":`import { Button } from "./ui/button";

export function AsLink() {
  return (
    <Button
      tone="secondary"
      nativeButton={false}
      render={<a href="https://base-ui.com" />}
    >
      Lire le guide
    </Button>
  );
}`,pressed:`import { Pin } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";

export function Pressed() {
  const [pinned, setPinned] = useState(true);
  return (
    <IconButton
      label="Épingler"
      tone="ghost"
      aria-pressed={pinned}
      onClick={() => setPinned(!pinned)}
    >
      <Icon icon={Pin} size={20} />
    </IconButton>
  );
}`,disabled:`import { Button } from "./ui/button";

export function Disabled() {
  return (
    <Button tone="primary" disabled>
      Enregistrer
    </Button>
  );
}`,loading:`import { FeedbackButton, useFeedback } from "./ui/feedback";

export function Loading() {
  const { state, run } = useFeedback();
  const save = () => new Promise<void>((done) => setTimeout(done, 1500));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      onClick={() => void run(save)}
    >
      Enregistrer
    </FeedbackButton>
  );
}`,sizes:`import { Button } from "./ui/button";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Button tone="primary" size="regular">
        Lancer la réunion
      </Button>
      <Button tone="primary" size="small">
        Lancer la réunion
      </Button>
      <Button tone="primary" size="compact">
        Lancer la réunion
      </Button>
      <Button tone="primary" size="tiny">
        Lancer la réunion
      </Button>
    </div>
  );
}`,"icon-sizes":`import { Settings } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";

export function IconSizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <IconButton label="Paramètres" size="regular">
        <Icon icon={Settings} size={20} />
      </IconButton>
      <IconButton label="Paramètres" size="small">
        <Icon icon={Settings} size={16} />
      </IconButton>
      <IconButton label="Paramètres" size="compact">
        <Icon icon={Settings} size={16} />
      </IconButton>
      <IconButton label="Paramètres" size="tiny">
        <Icon icon={Settings} size={14} />
      </IconButton>
    </div>
  );
}`,"dialog-actions":`import { Download, MoreHorizontal, X } from "lucide-react";
import { AgentIcon } from "./ui/agent-icons";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";

export function DialogActions() {
  return (
    <section style={{ display: "grid", gap: "var(--space-6)", width: 360 }}>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <strong>Exporter le compte rendu</strong>
        <IconButton label="Fermer" tone="plain" size="small">
          <Icon icon={X} size={16} />
        </IconButton>
      </header>
      <p style={{ margin: 0 }}>
        Exporte les décisions et les actions à suivre, prêtes à partager avec
        les participants.
      </p>
      <footer style={{ display: "flex", gap: "var(--space-4)" }}>
        <IconButton label="Plus" tone="ghost">
          <Icon icon={MoreHorizontal} size={20} />
        </IconButton>
        <Button
          tone="ai"
          leading={<Icon icon={AgentIcon} />}
          style={{ flex: 1 }}
        >
          Affiner le résumé
        </Button>
        <Button
          tone="primary"
          leading={<Icon icon={Download} />}
          style={{ flex: 1 }}
        >
          Exporter
        </Button>
      </footer>
    </section>
  );
}`}};export{e as default};