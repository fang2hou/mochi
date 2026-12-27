import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    groups: "Exemple de base",
    counted: "Avec compteur",
    disabled: "Désactivé",
    scene: "Points à vérifier",
    groupsNote: "",
    own: "Déclencheur personnalisé",
    ownNote: "Passez n’importe quel bouton comme déclencheur.",
    list: "Points à vérifier",
    contract: "Contrat",
    c1: "Confirmer la date de début",
    c2: "Conditions de paiement",
    c3: "Conditions de résiliation",
    running: "Exploitation",
    r1: "Personnes à contacter",
    r2: "Signaler un incident",
    other: "Autre",
    nothing: "Aucun élément pour l’instant",
    count: (count) => String(count),
    history: "Historique",
    historyText:
      "Camille a modifié la date de début le 17 décembre. Lucas a ajouté les conditions de paiement le 15 décembre.",
  },
} satisfies FurtherTexts<typeof import("../../demos/collapsible")>;
