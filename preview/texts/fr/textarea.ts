import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    memo: "Le client vise une mise en ligne le mois prochain.\nEnvoyer deux options de devis en séparant la maintenance.\nAssocier l’équipe technique au prochain point.",
    grows: "Hauteur automatique",
    growsNote:
      "Le champ grandit au fil de la frappe jusqu’à maxRows, puis défile.",
    fromOne: "Départ sur une ligne",
    note: "Notes",
    notePlaceholder: "Prendre une note rapide",
    short: "Message court",
    oneLine: "Commence sur une seule ligne et s’agrandit au fil de la saisie.",
    minutes: "Compte rendu",
    invalid: "Invalide",
    reason: "Motif",
    undecided: "À préciser",
    readOnly: "Lecture seule",
    lastNotes: "Notes précédentes",
    disabled: "Désactivé",
    locked: "Disponible à la fin de la réunion.",
    scene: "Zone de commentaire",
    sceneNote: "Appuyez sur ⌘ + Entrée pour envoyer.",
    comment: "Commentaire",
    write: "Écrire un commentaire",
    send: "Envoyer",
    none: "Aucun commentaire pour le moment",
    left: (count) => `${count} restant${count > 1 ? "s" : ""}`,
  },
} satisfies FurtherTexts<typeof import("../../demos/textarea")>;
