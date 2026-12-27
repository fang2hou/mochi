import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    basicNote:
      "Cliquez sur un dossier pour le replier. Sans gestionnaire de clic, les lignes de fichiers ne sont pas interactives.",
    open: "Fichiers cliquables",
    openNote:
      "Passez un gestionnaire de clic pour ouvrir un diff ou un aperçu à la sélection d’un fichier.",
    opened: "Ouvert",
    nothing: "Aucun fichier ouvert pour l’instant.",
    title: "Titre personnalisé",
    heading: "Fichiers modifiés",
    contract: "Contrats/2027/Contrat de prestation.docx",
    secrecy:
      "Contrats/2027/Accord de confidentialité Atelier Rivage révisé v4.docx",
    minutes: "Comptes rendus/Réunion décembre.md",
    draft: "Comptes rendus/Brouillon réunion décembre.md",
    month: "Ce mois-ci.xlsx",
  },
} satisfies FurtherTexts<typeof import("../../demos/file-changes")>;
