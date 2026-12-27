import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    current: "Avec ligne active",
    currentNote:
      "Placez ListHighlight en premier dans le conteneur de liste pour animer à la fois le survol et la sélection.",
    hover: "Survol uniquement",
    hoverNote:
      "Omettez la sélection pour n’utiliser le fond qu’au survol du pointeur.",
    periods: "Période",
    today: "Aujourd’hui",
    yesterday: "Hier",
    week: "7 derniers jours",
    month: "30 derniers jours",
    all: "Depuis le début",
  },
} satisfies FurtherTexts<typeof import("../../demos/list-highlight")>;
