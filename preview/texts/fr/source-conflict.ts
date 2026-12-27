import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Trancher entre deux sources",
    basicNote:
      "L’agent ne choisit jamais seul. Un clic tranche, et vous pouvez revenir sur ce choix.",
    action: "Écouter l’extrait",
    locked: "Choix verrouillé",
    question: "Combien de personnes viennent ?",
    twelve: "12 personnes",
    fifteen: "15 personnes",
    list: "Liste des inscrits",
    mail: "E-mail de Camille",
    row: "Ligne 14",
    yesterday: "Hier",
    listQuote: "Total : 12 personnes, dont deux menus végétariens",
    mailQuote: "Avec les trois collègues de Lyon, on sera finalement 15.",
    useTwelve: "Compter 12",
    useFifteen: "Compter 15",
    date: "Quand aura lieu la livraison ?",
    friday: "Vendredi",
    monday: "Lundi",
    call: "Appel téléphonique",
    note: "Bon de livraison",
    page: "Page 1",
    callQuote: "On peut déjà vous livrer dès vendredi.",
    noteQuote: "Date de livraison prévue : lundi 8 mars",
    useFriday: "Retenir vendredi",
    useMonday: "Retenir lundi",
    play: "Écouter à 02:15",
  },
} satisfies FurtherTexts<typeof import("../../demos/source-conflict")>;
