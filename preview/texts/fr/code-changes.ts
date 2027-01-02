import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    inHand: "Une modification à la fois",
    inHandNote:
      "La raison se trouve au-dessus de la modification, les boutons en dessous. On peut la retoucher avant de l’accepter.",
    floor: "Arrondit le total vers le bas, une seule fois.",
    name: "Donne un nom au pourcentage.",
    screen: "Voir dans un écran complet",
    beside: "Deux versions côte à côte",
    attempts: "Un deuxième essai et le premier",
    attemptsNote:
      "Avec earlier, on passe d’un essai à l’autre et on accepte celui que l’on préfère.",
    first: "L’arrondi au plus proche donnait 1 centime de trop pour 3 nuits.",
    second: "Arrondit vers le bas, comme sur le reçu.",
    working: "Pendant que l’agent réécrit",
    workingReason: "Une autre version est en cours d’écriture.",
    lines: "Code inchangé et lignes en évidence",
  },
} satisfies FurtherTexts<typeof import("../../demos/code-changes")>;
