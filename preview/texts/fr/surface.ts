import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    basicNote:
      "Utilisez Surface pour doter une mise en page sur mesure d’un fond et d’angles au thème.",
    scroll: "Contenu défilant",
    body: "Rendez-vous à la salle associative, à cinq minutes à pied de la gare, de 13 h à 16 h. Pensez à prendre un tablier et un torchon. L’atelier est maintenu même s’il pleut ; en cas d’empêchement, prévenez la veille.",
    tones: "Teintes",
    tonesNote:
      "Une ScrollArea placée à l’intérieur accorde d’elle-même ses fondus de bord au fond de la surface.",
    outline: "Avec bordure",
    radius: "Rayons d’angle",
    side: "Mode local",
    sideNote:
      "Ajoutez la classe light ou dark pour appliquer un mode à une seule surface ; les menus ouverts depuis celle-ci le reprennent automatiquement.",
    party: "Atelier crêpes d’équipe",
    joined: "Inscrit",
    people: ["Emma Martin", "Nathan Roux", "Léa Simon"],
    you: "Vous",
    answer: "Votre réponse",
    yes: "Présent",
    maybe: "Peut-être",
    no: "Absent",
    note: "Mot pour l’organisation",
    bring: "J’apporte un tablier",
    remind: "Me le rappeler la veille",
    rice: "Parts",
    pin: "Épingler",
    send: "Envoyer",
    more: "Plus",
    calendar: "Ajouter à l’agenda",
    copy: "Copier le lien",
    leave: "Décliner l’invitation",
  },
} satisfies FurtherTexts<typeof import("../../demos/surface")>;
