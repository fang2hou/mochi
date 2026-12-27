import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Adresse au Japon",
    basicNote:
      "Saisissez 150-0001 ou choisissez un lieu dans la liste, puis complétez la rue et le bâtiment.",
    china: "Adresse en Chine continentale",
    chinaNote:
      "Le filtrage fonctionne aussi en pinyin ou par initiales, comme « hangzhou » ou « hz ».",
    several: "Un code postal pour plusieurs quartiers",
    severalHint: "Essayez 619-0214",
    filled: "Avec une valeur",
    filledNote:
      "Cliquez sur un élément choisi pour revenir à son niveau ; la suite est conservée tant que vous ne choisissez pas autre chose.",
    invalid: "Invalide",
    missing: "L’adresse est requise",
    disabled: "Désactivé",
    sizes: "Tailles",
    service: "Données d’adresse personnalisées",
    serviceNote:
      "Le composant n’embarque aucune donnée d’adresse : passez des fonctions résolvant les sous-lieux, les codes postaux et, en option, la recherche.",
    scene: "Formulaire de livraison",
    recipient: "Nom du destinataire",
    person: "Camille Laurent",
    deliverTo: "Adresse de livraison",
    noAddress: "Aucune adresse saisie",
    save: "Enregistrer l’adresse",
    advice: "Bonnes pratiques",
    adviceDo:
      "Utilisez un seul champ pour toute l’adresse afin de permettre la saisie, le collage ou le choix guidé.",
    adviceDont:
      "Séparer préfecture, ville et quartier en trois listes déroulantes impose trois étapes dans de longues listes.",
    prefecture: "Préfecture",
    city: "Ville ou arrondissement",
    town: "Quartier",
    adviceDoCode:
      "Recherchez l’adresse automatiquement dès que le dernier chiffre du code postal est saisi.",
    codeHint: "Exemple : 150-0001",
    adviceDontCode:
      "N’obligez pas à cliquer sur un bouton de recherche après la saisie du code postal.",
    code: "Code postal",
    lookUp: "Rechercher l’adresse",
  },
} satisfies FurtherTexts<typeof import("../../demos/address-field")>;
