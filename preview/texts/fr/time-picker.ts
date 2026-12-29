import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    start: "Heure de début",
    empty: "Vide",
    kept: "Sans bouton effacer",
    keptNote:
      "Avec clearable={false}, l’heure choisie peut être modifiée mais pas effacée.",
    limits: "Plage et pas",
    limitsNote:
      "min, max et step définissent la liste : ici toutes les 30 minutes de 9:00 à 18:00.",
    taken: "Heures indisponibles",
    takenNote:
      "Les heures pour lesquelles unavailable renvoie true restent visibles mais ne peuvent pas être choisies.",
    inField: "Dans un formulaire",
    inFieldNote:
      "Libellé, description, erreur, name, required et réinitialisation fonctionnent comme sur tout autre champ.",
    reminder: "Rappel quotidien",
    reminderHelp: "Envoyé les jours ouvrés à cette heure",
    needTime: "Choisissez une heure",
    save: "Enregistrer",
    clearIt: "Réinitialiser",
    dayAndTime: "Date et heure",
    day: "Date",
    time: "Heure",
    disabled: "Désactivé",
    langs: "Langues",
    advice: "Conseils",
    adviceDo1:
      "Utilisez un pas adapté à la planification, comme 15 ou 30 minutes.",
    adviceDont1:
      "N’offrez pas chaque minute : la liste devient trop longue à parcourir.",
    adviceDo2:
      "Pour un début et une fin, utilisez TimeRangePicker afin de conserver la durée.",
    adviceDont2:
      "Ne placez pas deux sélecteurs d’heure côte à côte pour un même rendez-vous.",
    end: "Heure de fin",
  },
} satisfies FurtherTexts<typeof import("../../demos/time-picker")>;
