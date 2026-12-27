import type { FurtherTexts } from "../../src/define-texts";

export default {
  shoppingTexts: {
    title: "Achat assisté",
    note: "Un assistant cherche un cadeau, compare trois modèles et passe commande après validation. Modifiez vos priorités pour voir le classement s’adapter.",
    ask: "Je cherche un moulin à café pour l’anniversaire de ma sœur Clara samedi. Budget max 120 €, livré vendredi au plus tard. Tu peux m’en trouver un et le commander ?",
    currency: "EUR",
    sign: "€",
    limit: 120,
    step: 1,
    goods: {
      compact: {
        name: "Silo Compact",
        kind: "Électrique, meules coniques",
        reason:
          "Un bouton suffit, et il moud assez vite pour ne réveiller personne.",
        drawback: "Le plus cher des trois.",
      },
      hand: {
        name: "Moulin Aulne",
        kind: "Manuel, meules en acier",
        reason:
          "À peine plus bruyant qu’une cuillère dans une tasse, idéal le matin.",
        drawback:
          "Environ 90 secondes à tourner la manivelle, et seulement 14 avis.",
      },
      basic: {
        name: "Vif Essentiel",
        kind: "Électrique, meules plates",
        reason: "Fait le travail au prix le plus bas et arrive en premier.",
        drawback: "Bruyant, et le fabricant n’indique pas son poids.",
      },
    },
    criteria: {
      quiet: "Plus silencieux",
      price: "Moins cher",
      easy: "Sans effort",
      soon: "Livré plus tôt",
    },
    leads: {
      none: (name) => `${name} correspond le mieux à votre demande.`,
      quiet: (name) => `Si le silence compte davantage, ${name} passe devant.`,
      price: (name) => `Si le prix compte davantage, ${name} passe devant.`,
      easy: (name) => `Pour le moindre effort, ${name} passe devant.`,
      soon: (name) => `Pour une livraison au plus tôt, ${name} passe devant.`,
      several: (name) => `En combinant ces critères, ${name} passe devant.`,
    },
    choice: "Moulins à café",
    noise: (decibels) => `${decibels} dB`,
    searching: (done, all) =>
      `${done} boutiques sur ${all} consultées. Voici déjà les premiers résultats.`,
    searched: (all) =>
      `${all} boutiques consultées, sans résultats sponsorisés.`,
    compare: "Comparer les trois",
    rows: {
      noise: { label: "Bruit" },
      time: {
        label: "Pour 2 tasses",
        values: { compact: "20 s", hand: "90 s", basic: "15 s" },
      },
      width: {
        label: "Largeur",
        values: { compact: "12 cm", hand: "5,5 cm", basic: "16 cm" },
      },
      weight: { label: "Poids", values: { compact: "1,4 kg", hand: "550 g" } },
      reviews: {
        label: "Avis",
        values: { compact: "2 140", hand: "14", basic: "860" },
      },
      grind: { label: "Mouture", value: "Réglable, de fine à grossière" },
      warranty: { label: "Garantie", value: "2 ans" },
      returns: { label: "Retours", value: "Gratuits sous 30 jours" },
    },
    shops: { s1: "Grain & Filtre", s2: "Halle Centrale", s3: "Maison Sereine" },
    offers: {
      compact: {
        s1: { price: 109, shipping: 0, tax: 0, coupon: 5, points: 0 },
        s2: { price: 99, shipping: 8, tax: 0, coupon: 0, points: 0 },
        s3: { price: 112, shipping: 0, tax: 0, coupon: 0, points: 0 },
      },
      hand: {
        s1: { price: 79, shipping: 0, tax: 0, coupon: 0, points: 0 },
        s2: { price: 76, shipping: 6, tax: 0, coupon: 0, points: 0 },
        s3: { price: 85, shipping: 0, tax: 0, coupon: 2, points: 0 },
      },
      basic: {
        s1: { price: 54, shipping: 6, tax: 0, coupon: 0, points: 0 },
        s2: { price: 58, shipping: 0, tax: 0, coupon: 0, points: 0 },
        s3: { price: 65, shipping: 0, tax: 0, coupon: 3, points: 0 },
      },
    },
    parts: {
      shipping: "Livraison",
      tax: "TVA",
      coupon: "Bon de réduction",
      points: "Points",
    },
    free: "offerte",
    prices: (name) => `${name} chez trois marchands`,
    arrives: (day) => `Livré ${day}`,
    history: (low, high) =>
      `Entre ${low} et ${high} sur les six derniers mois. Attendre ne fera sans doute pas beaucoup économiser.`,
    historyLabel: "Prix sur six mois",
    take: (name) => `Continuer avec ${name}`,
    taken: "Choisi",
    colour: "Couleur",
    colours: { cream: "Crème", black: "Noir", sage: "Sauge" },
    quantity: "Quantité",
    pieces: (count) => `Quantité ${count}`,
    sendTo: "Livrer à",
    places: {
      home: { name: "Domicile", address: "14 rue des Martyrs, 75009 Paris" },
      gift: { name: "Clara", address: "28 rue de la République, 69002 Lyon" },
      pickup: {
        name: "Point relais",
        address: "Relais Papeterie du Parc, 52 rue Condorcet, 75009 Paris",
      },
      other: { name: "Autre adresse" },
    },
    street: "Numéro et rue",
    city: "Code postal et ville",
    arrival: "Livraison",
    payWith: "Payer avec",
    card: {
      name: "Visa finissant par 4242",
      note: "Valide jusqu’en août 2029",
    },
    pays: ["apple-pay", "google-pay"],
    pointsLater: (amount) =>
      `${amount} en points fidélité crédités après la livraison.`,
    buy: (name, shop, sum) => `Commander ${name} chez ${shop} pour ${sum}`,
    needsAddress: "Renseignez d’abord l’adresse.",
    gone: (colour, shop) =>
      `Le coloris ${colour} vient d’être épuisé chez ${shop}`,
    goneNote:
      "Aucune commande n’a été passée et rien n’a été débité. Voici les options les plus proches :",
    takeColour: (colour) => `Prendre ${colour} au même prix`,
    takeShop: (shop, more) => `Même couleur chez ${shop} (${more})`,
    bought: "Commandé",
    order: "Commande",
    number: "Numéro de commande",
    numbers: { s1: "GF-48213", s2: "HC-70596", s3: "MS-31847" },
    track: "Suivi du colis",
    trackSteps: {
      ordered: "Commandé",
      packed: "Préparé",
      way: "Expédié",
      there: "Livré",
    },
    changeUntil: (time) =>
      `Vous pouvez modifier la couleur ou l’adresse, ou annuler sans frais, jusqu’à ${time} aujourd’hui. Après livraison, les retours sont gratuits pendant 30 jours.`,
    changeColour: "Changer de couleur",
    changeTo: (colour) => `Passer en ${colour}`,
    cancel: "Annuler la commande",
    cancelYes: "Annuler la commande",
    cancelTitle: "Annuler cette commande ?",
    cancelBody: (name, sum) =>
      `${name} ne sera pas expédié et ${sum} seront remboursés sur votre moyen de paiement.`,
    cancelled: (sum) =>
      `Commande annulée. ${sum} seront remboursés sur votre moyen de paiement sous cinq jours.`,
    keep: "Garder la commande",
    newPlace: "Nouvelle adresse",
    redirectNote:
      "Le changement d’adresse est gratuit et la date de livraison ne change pas.",
    redirect: (place) => `Livrer plutôt à cette adresse (${place})`,
    redirected: "Adresse modifiée",
    marks:
      "Ceci est une démonstration, aucun achat réel n’est effectué. Les logos de paiement appartiennent à leurs propriétaires respectifs.",
    scripts: {
      "Je cherche un moulin à café pour l’anniversaire de ma sœur Clara samedi. Budget max 120 €, livré vendredi au plus tard. Tu peux m’en trouver un et le commander ?":
        {
          text: "Bien sûr. Deux petites questions pour cibler le modèle qui lui conviendra :",
          inquiry: {
            questions: [
              {
                id: "early",
                kind: "single",
                question:
                  "Fait-elle son café pendant que d’autres dorment encore ?",
                options: [
                  { value: "yes", label: "Oui, tôt le matin" },
                  { value: "no", label: "Non, le bruit n’est pas un souci" },
                ],
                placeholder: "Autre précision",
              },
              {
                id: "cups",
                kind: "single",
                question: "Quelle quantité prépare-t-elle à chaque fois ?",
                options: [
                  { value: "few", label: "Une ou deux tasses" },
                  { value: "many", label: "Une cafetière entière" },
                ],
                placeholder: "Autre précision",
              },
            ],
            then: {
              steps: [
                {
                  plan: "Recherche de moulins jusqu’à 120 €",
                  result: "Trois modèles livrés d’ici vendredi",
                  detail:
                    "Prix total livraison comprise, hors résultats sponsorisés.",
                  ms: 1500,
                },
              ],
              text: "Voici trois modèles dans votre budget, livrables d’ici vendredi. Indiquez ce qui compte le plus pour ajuster l’ordre.",
              work: {
                kind: "shopping",
                given: { early: "{early}", cups: "{cups}" },
              },
            },
          },
        },
      chosen: {
        text: "Va pour **{name}**. Vérifiez la couleur, l’adresse et le paiement. Rien n’est commandé tant que vous ne validez pas.",
        work: { kind: "order", given: { goods: "{goods}", shop: "{shop}" } },
      },
      ordered: {
        steps: [
          {
            plan: "Envoi de la commande",
            result: "Commande confirmée par {store}",
            ms: 1300,
          },
        ],
        text: "Commandé pour **{sum}**. {name} arrive {day}, à temps pour samedi.",
        work: {
          kind: "parcel",
          given: {
            goods: "{goods}",
            shop: "{shop}",
            colour: "{colour}",
            quantity: "{quantity}",
            place: "{place}",
            address: "{address}",
            sum: "{sum}",
          },
          isResult: true,
        },
        next: ["On peut changer l’adresse de livraison ?"],
      },
      "On peut changer l’adresse de livraison ?": {
        steps: [
          {
            plan: "Vérification auprès du marchand",
            result: "L’adresse est encore modifiable",
            ms: 1300,
          },
        ],
        text: "Oui, le colis n’est pas encore préparé. Où faut-il l’envoyer ?",
        work: {
          kind: "redirect",
          given: {
            goods: "{goods}",
            shop: "{shop}",
            colour: "{colour}",
            quantity: "{quantity}",
            place: "{place}",
            address: "{address}",
            sum: "{sum}",
          },
        },
      },
      redirected: {
        text: "C’est fait. Le colis partira au **{address}** et arrive toujours {day}.",
        work: {
          kind: "parcel",
          given: {
            goods: "{goods}",
            shop: "{shop}",
            colour: "{colour}",
            quantity: "{quantity}",
            place: "{place}",
            address: "{address}",
            sum: "{sum}",
          },
          isResult: true,
        },
      },
    },
  },
} satisfies FurtherTexts<typeof import("../../src/shopping-texts")>;
