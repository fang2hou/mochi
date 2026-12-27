import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    loading: "Chargement",
    loadingNote:
      "Passez loading et un skeleton aux dimensions du contenu attendu pour éviter tout flash.",
    reload: "Recharger",
    swap: "Fondu enchaîné",
    swapNote:
      "ContentTransition enchaîne les vues en fondu et anime la hauteur en douceur, même en cas de nouveau changement en cours de route.",
    plan: "Formule",
    names: { light: "Solo", team: "Équipe", company: "Entreprise" },
    facts: {
      light: [
        ["Membres", "1"],
        ["Historique", "30 jours"],
      ],
      team: [
        ["Membres", "Jusqu’à 20"],
        ["Historique", "1 an"],
        ["Partage", "Équipe uniquement"],
        ["Assistance", "Par e-mail"],
      ],
      company: [
        ["Membres", "Illimité"],
        ["Historique", "Illimité"],
        ["Partage", "Interne et externe"],
      ],
    },
    below: "Vous pouvez changer de formule à tout moment.",
  },
} satisfies FurtherTexts<typeof import("../../demos/content-transition")>;
