import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    groups: "Exemple de base",
    counted: "Avec compteur",
    disabled: "Désactivé",
    scene: "Points à vérifier",
    groupsNote: "",
    own: "Déclencheur personnalisé",
    ownNote:
      "Passez n’importe quel bouton comme déclencheur. Les deux flèches de CollapsibleIcon se retournent à l’ouverture et à la fermeture.",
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
    file: "Contrat de prestation",
    fileState: "Version 4, modifiée le 17 décembre",
    by1: "Camille Laurent",
    change1: "a avancé le début au 1er avril",
    at1: "17 déc.",
    by2: "Lucas Moreau",
    change2: "a choisi un paiement mensuel",
    at2: "15 déc.",
    by3: "Nadia Petit",
    change3: "a porté le préavis à 60 jours",
    at3: "11 déc.",
  },
} satisfies FurtherTexts<typeof import("../../demos/collapsible")>;
