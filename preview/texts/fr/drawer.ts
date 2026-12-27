import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    filtering: "Filtres",
    sharing: "Tiroir du bas",
    sides: "Côté",
    sidesNote:
      "On peut aussi fermer le tiroir en le faisant glisser vers son bord.",
    right: "Droite",
    left: "Gauche",
    bottom: "Bas",
    top: "Haut",
    sizes: "Largeur",
    sizesNote:
      "Passez en largeur « large » pour une fiche détaillée contenant un formulaire ou un tableau.",
    regular: "Normale",
    large: "Large",
    notices: "Notifications",
    noNotices:
      "Rien de nouveau pour l’instant. Vos notifications s’afficheront ici.",
    close: "Fermer",
    openSettings: "Ouvrir les réglages",
    scene: "Formulaire ou action rapide",
    sceneNote:
      "Préférez un tiroir latéral pour plusieurs filtres et un tiroir du bas pour une action courte.",
    filter: "Filtrer",
    filterText: "Filtrez les réunions par période et par participant.",
    period: "Période",
    week: "7 derniers jours",
    month: "30 derniers jours",
    all: "Toutes les dates",
    guests: "Participants",
    sato: "Clara",
    suzuki: "Lucas",
    takahashi: "Inès",
    tanaka: "Théo",
    reset: "Réinitialiser",
    apply: "Appliquer",
    share: "Partager",
    shareMinutes: "Partager le compte rendu",
    shareText:
      "Seuls les participants munis du lien pourront lire ce compte rendu.",
    cancel: "Annuler",
    copyLink: "Copier le lien",
  },
} satisfies FurtherTexts<typeof import("../../demos/drawer")>;
