import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    playing: "Lire un enregistrement",
    playingNote:
      "Cet aperçu avance sur une horloge, sans son. Avec un fichier audio, passez () => audio.currentTime * 1000 à position.",
    hearing: "Transcription en direct",
    hearingNote:
      "heardMs indique jusqu’où la transcription est disponible. Le texte et les repères ne s’affichent que jusqu’à ce point.",
    gap: "Passage inaudible",
    wave: "Onde seule, sans texte",
    label: "Appel avec la fleuriste",
    one: "Il nous faudrait des fleurs pour douze tables.",
    two: "Évitez juste ce qui sent trop fort, s’il vous plaît.",
    three: "Et il faut que tout soit livré avant seize heures.",
    tables: "Douze tables",
    smell: "Pas de parfum fort",
    time: "Livraison avant 16 h",
    again: "Recommencer",
  },
} satisfies FurtherTexts<typeof import("../../demos/recording")>;
