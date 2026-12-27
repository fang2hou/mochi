import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Adresse au Japon",
    basicNote:
      "Saisissez un code comme 335-0004 ou choisissez les lieux par leur nom ; le numéro s’écrit juste après le quartier, sur la même ligne.",
    china: "Adresse en Chine continentale",
    chinaNote:
      "Aucun code postal n’est demandé par défaut ; le pinyin et les initiales comme « hangzhou » ou « hz » permettent de trouver un lieu.",
    several: "Un code postal partagé par plusieurs quartiers",
    severalHint: "Essayez 452-0961",
    severalCodes: "Un quartier avec plusieurs codes postaux",
    severalCodesHint:
      "Choisissez successivement 北海道, 札幌市, 中央区, 大通西",
    offices: "Codes des grands immeubles et établissements",
    officesHint: "Essayez 106-6101",
    filled: "Avec une valeur",
    filledNote:
      "Cliquez sur un lieu choisi pour revenir à son niveau ; si le code postal et les lieux ne correspondent plus, un clic suffit pour les accorder.",
    invalid: "Invalide",
    missing: "L’adresse est requise",
    disabled: "Désactivé",
    sizes: "Tailles",
    parts: "Disposition libre des champs",
    partsNote:
      "À l’intérieur d’Address, le code postal, la ligne d’adresse et le bâtiment peuvent être disposés librement.",
    placesOnly: "Lieux sans numéro",
    area: "Zone de livraison",
    codeOnly: "Code postal seul",
    service: "Connexion à votre propre service",
    serviceNote:
      "Passez des fonctions renvoyant les sous-lieux d’un chemin, les lieux d’un code postal et, en option, des résultats de recherche.",
    scene: "Formulaire de livraison",
    recipient: "Nom du destinataire",
    person: "Camille Laurent",
    deliverTo: "Adresse de livraison",
    noAddress: "Aucune adresse saisie",
    letter: "Aperçu sur l’enveloppe",
    save: "Enregistrer l’adresse",
    advice: "Bonnes pratiques",
    adviceDo:
      "Demandez d’abord le code postal, puis laissez saisir l’adresse sur une seule ligne jusqu’au numéro.",
    adviceDont:
      "Ne séparez pas l’adresse en listes déroulantes pour la préfecture, la ville et le quartier avec un champ à part pour le numéro.",
    prefecture: "Préfecture",
    city: "Ville ou arrondissement",
    town: "Quartier",
    adviceDoCode:
      "Acceptez le code postal dans un seul champ, avec ou sans tiret, en chiffres demi-chasse ou pleine chasse, et lancez la recherche aussitôt.",
    codeHint: "Exemple : 335-0004",
    adviceDontCode:
      "Ne coupez pas le code postal en deux champs et n’imposez pas de cliquer en plus sur un bouton de recherche.",
    code: "Code postal",
    lookUp: "Rechercher l’adresse",
  },
} satisfies FurtherTexts<typeof import("../../demos/address-field")>;
