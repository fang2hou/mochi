import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Avant de démarrer",
    basicNote:
      "Le plan annonce les tâches à venir dès le départ et se replie d’un clic sur l’en-tête.",
    stuck: "Bloqué",
    finished: "Terminé",
    finishedNote:
      "Passez defaultOpen={false} pour n’afficher que la ligne d’avancement tant qu’on ne déplie pas le bloc.",
    named: "Titre personnalisé",
    scene: "Avancement pas à pas",
    again: "Rejouer",
    title: "Arrivée des nouveaux collaborateurs",
    check: "Confirmer l’équipe d’affectation des trois arrivants",
    order: "Demander les ordinateurs et les badges aux services généraux",
    account: "Créer les accès aux outils internes",
    mail: "Préparer l’e-mail de bienvenue du premier jour",
    tell: "Envoyer le programme du premier jour aux responsables",
    missing:
      "En attente du matricule RH de l’un des arrivants. Je terminerai la création de ses accès dès qu’il sera attribué.",
  },
} satisfies FurtherTexts<typeof import("../../demos/plan")>;
