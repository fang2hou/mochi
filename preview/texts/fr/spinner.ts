import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    sizes: "Tailles",
    leading: "Avec libellé",
    form: "Par défaut",
    formNote:
      "Le spinner reprend la couleur du texte voisin et s’intègre tel quel dans un bouton, un badge ou un champ.",
    enlarged: "Grand",
    button: "Dans un bouton",
    badge: "Dans un badge",
    field: "Dans un champ",
    refresh: "Actualiser l’état",
    checking: "Vérification",
    sending: "Envoi",
    syncing: "Synchro",
    address: "Code postal",
    addressValue: "44000",
    addressNote: "Recherche de la commune",
    loading: "Chargement",
    scene: "Zone en chargement",
    sceneNote:
      "Gardez une hauteur fixe pendant la recherche pour que la page ne saute pas à l’arrivée des résultats.",
    contracts: "Contrats",
    search: "Relancer",
    searching: "Recherche dans les contrats",
    searchingText:
      "Parcours des accords signés sur les trois dernières années…",
    none: "Aucun contrat trouvé",
    noneText: "Essayez un autre nom de client ou une autre année.",
  },
} satisfies FurtherTexts<typeof import("../../demos/spinner")>;
