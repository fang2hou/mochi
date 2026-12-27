import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    emptyTitle: "Sans titre",
    loadingTitle: "Chargement",
    narrowTitle: "Conteneur étroit",
    places: "Navigation et actions",
    placesNote: "",
    rename: "Renommage en ligne",
    renameNote:
      "Cliquez sur le titre ou le bouton d’édition pour renommer. Entrée enregistre, Échap annule.",
    narrow: "Chargement et largeur réduite",
    narrowNote:
      "Quand l’espace manque, le titre est tronqué en premier pour laisser le badge de statut lisible.",
    help: "Aide",
    settings: "Paramètres",
    title: "Plan de lancement",
    knowledge: "Docs",
    switch: "Changer de vue",
    all: "Tout",
    preparing: "À venir",
    untitled: "Sans titre",
    long: "Plan de recrutement ingénierie T2 et calendrier d’intégration",
    check: "À vérifier",
  },
} satisfies FurtherTexts<typeof import("../../demos/page-header")>;
