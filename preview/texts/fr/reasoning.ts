import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Terminé",
    basicNote:
      "Une fois terminé, le bloc se replie sur une ligne qu’un clic déplie.",
    nothing: "En attente du flux",
    thinking: "En cours",
    scene: "Flux en direct",
    sceneNote:
      "Le bloc reste ouvert pendant la génération et défile au fil des lignes.",
    again: "Rejouer",
    begun:
      "Cherchons une salle pour huit personnes mardi ou mercredi prochain après-midi.\n\nMardi : la grande salle est prise par la formation commerciale jusqu’à 15 h. L’autre salle est libre, mais elle n’a que six places.",
    thought:
      "Cherchons une salle pour huit personnes mardi ou mercredi prochain après-midi.\n\nMardi : la grande salle est prise par la formation commerciale jusqu’à 15 h. L’autre salle est libre, mais elle n’a que six places.\n\nMercredi se présente mieux : la grande salle est libre de 13 h à 17 h. Côté agendas, Thomas est en rendez-vous client jusqu’à 14 h.\n\nUn début à 14 h 30 mercredi lui laisse trente minutes pour rentrer et convient à tout le monde.\n\nJe vais proposer mercredi à 14 h 30, avec jeudi matin en solution de repli.",
  },
} satisfies FurtherTexts<typeof import("../../demos/reasoning")>;
