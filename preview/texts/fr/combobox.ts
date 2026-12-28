import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    adding: "Ajout de nouvelles entrées",
    addingNote:
      "Collez plusieurs adresses en une fois, séparées par des virgules ou des retours à la ligne.",
    inviteTo: "Inviter au projet",
    nameOrMail: "Nom ou adresse e-mail",
    cities: [
      "Angers",
      "Bordeaux",
      "Brest",
      "Caen",
      "Dijon",
      "Grenoble",
      "Lille",
      "Lyon",
      "Marseille",
      "Montpellier",
      "Nantes",
      "Nice",
      "Paris",
      "Rennes",
      "Strasbourg",
      "Toulouse",
    ],
    typing: "Filtrage à la saisie",
    typingNote:
      "En cours de composition IME, Entrée valide les caractères saisis sans choisir d’option.",
    chosen: "Valeur par défaut",
    disabled: "Désactivé",
    city: "Ville",
    enterCity: "Choisir une ville",
    inside: "Recherche dans le menu",
    insideNote:
      "Le déclencheur reprend l’aspect d’une liste déroulante et place le champ de recherche dans le menu.",
    owner: "Responsable",
    chooseOwner: "Choisir un responsable",
    byName: "Rechercher par nom",
    none: "Aucun résultat",
    invite: "Inviter un membre",
    scene: "Sélection multiple en chips",
    sceneNote:
      "Retour arrière retire le dernier chip ; les flèches déplacent le focus d’un chip à l’autre.",
    guests: "Participants",
    addGuest: "Ajouter un participant",
    sendTo: (count) =>
      count > 1
        ? `${count} personnes seront invitées`
        : `${count} personne sera invitée`,
    sato: "Claire Moreau",
    suzuki: "Thomas Laurent",
    takahashi: "Inès Bernard",
    tanaka: "Lucas Petit",
    ito: "Aminata Diallo",
    watanabe: "Julien Garnier",
    sales: "Commercial",
    dev: "Technique",
    design: "Design",
    hr: "RH",
  },
} satisfies FurtherTexts<typeof import("../../demos/combobox")>;
