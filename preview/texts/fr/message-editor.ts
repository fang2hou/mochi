import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Modification sur place",
    basicNote:
      "Cliquez sur Modifier sous un message pour le reprendre. Entrée renvoie le message, Échap annule.",
    versions: "Navigation entre versions",
    scene: "Modifier et renvoyer",
    sceneNote:
      "On peut parcourir les versions précédentes d’un message pour comparer les réponses obtenues.",
    first: "Les frais de déplacement sont-ils remboursés ?",
    firstAnswer:
      "Oui, les transports et l’hôtel sont remboursés aux frais réels.",
    second: "Y a-t-il un plafond par nuit d’hôtel ?",
    secondAnswer: "Oui, 110 € par nuit.",
    other: "La nouvelle réponse s’affiche ici.",
  },
} satisfies FurtherTexts<typeof import("../../demos/message-editor")>;
