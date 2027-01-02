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
      "Passez les essais précédents dans earlier pour passer de l’un à l’autre. Ils sont en lecture seule : seul le dernier peut être accepté.",
    first: "Arrondit au centime le plus proche.",
    outcome: "1 centime de trop pour 3 nuits",
    second: "Arrondit vers le bas, comme sur le reçu.",
    working: "Pendant que l’agent réécrit",
    workingReason: "Une autre version est en cours d’écriture.",
    lines: "Code inchangé et lignes en évidence",
  },
} satisfies FurtherTexts<typeof import("../../demos/code-changes")>;
