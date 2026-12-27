import type { FurtherTexts } from "../../src/define-texts";

export default {
  expenseTexts: {
    title: "Note de frais",
    note: "Six photos deviennent une note prête à envoyer. Vous ne tranchez que là où l’agent hésite.",
    ask: "Voici mes justificatifs de Bordeaux. Pouvez-vous préparer la note de frais ?",
    currency: "EUR",
    sign: "€",
    labels: {
      shop: "Enseigne",
      date: "Date",
      category: "Catégorie",
      amount: "Montant",
      claim: "Note",
    },
    total: "Total",
    claimed: "Inclure",
    leftOut: "Exclure",
    notIncluded: "Non inclus",
    receiptOf: (shop) => `Justificatif ${shop}`,
    overview: "Voir la note complète",
    receipts: [
      {
        id: "train",
        shape: "sheet",
        heading: "Confirmation e-billet",
        shop: "Ferris Rail",
        place: "Paris à Bordeaux, aller-retour",
        printed: "16 déc. 2026",
        time: "07:05",
        lines: [
          ["Aller, 16 déc.", 64],
          ["Retour, 17 déc.", 64],
        ],
        foot: "Bon voyage sur nos lignes.",
        date: "16 déc.",
        category: "Transport",
        amount: 128,
      },
      {
        id: "hotel",
        shape: "sheet",
        heading: "Note de séjour",
        shop: "Hôtel des Chartrons",
        place: "Chartrons, Bordeaux",
        printed: "17 déc. 2026",
        time: "09:12",
        lines: [
          ["Chambre, 1 nuit", 165],
          ["Taxe de séjour", 3],
        ],
        foot: "Au plaisir de vous accueillir à nouveau.",
        date: "17 déc.",
        category: "Hébergement",
        amount: 168,
        asks: {
          amount: {
            flag: "Hors plafond",
            why: "Le plafond à Bordeaux est de 150 € par nuit. Ce séjour dépasse de 18 €.",
            readings: [
              { value: "150", note: "Rembourser au plafond" },
              { value: "168", note: "Demander le total, soumis à accord" },
            ],
          },
        },
      },
      {
        id: "taxi",
        shape: "slip",
        heading: "Bulletin de course",
        shop: "Taxi Garonne",
        place: "Véhicule 418",
        printed: "16/12/2026",
        time: "18:42",
        lines: [["Course", 24.5]],
        foot: "Bonne soirée.",
        date: "16 déc.",
        category: "Transport",
        amount: 24.5,
      },
      {
        id: "app",
        shape: "sheet",
        heading: "Reçu de votre course",
        shop: "Taxi Garonne",
        place: "Réservé dans l’application",
        printed: "16 déc. 2026",
        time: "18:42",
        lines: [["Course", 24.5]],
        foot: "Payé avec la carte entreprise.",
        date: "16 déc.",
        category: "Transport",
        amount: 24.5,
        asks: {
          claim: {
            flag: "Doublon",
            why: "C’est la même course que le ticket papier Taxi Garonne : même heure et même montant.",
            readings: [
              { value: "Exclure", note: "Garder le ticket papier" },
              { value: "Inclure", note: "Il y a eu deux courses" },
            ],
          },
        },
      },
      {
        id: "lunch",
        shape: "slip",
        heading: "Ticket de caisse",
        shop: "Bistrot du Quai",
        place: "Rue Notre-Dame, Bordeaux",
        printed: "17/12/2026",
        time: "12:38",
        lines: [
          ["Formule midi x2", 38],
          ["Café x2", 4.8],
        ],
        printedTotal: 42.3,
        paid: ["Carte bancaire", 42.8],
        foot: "Merci !",
        date: "17 déc.",
        category: "Repas client",
        amount: 42.8,
        asks: {
          category: {
            why: "Addition pour deux couverts, juste après un rendez-vous client à votre agenda.",
            readings: [
              { value: "Repas client", note: "Avec Nadia Benali" },
              { value: "Repas en mission", note: "Avec un collègue" },
            ],
          },
          amount: {
            flag: "Écart",
            why: "La ligne du total et le paiement par carte sur le ticket ne concordent pas. La somme des lignes donne 42,80 €, comme le paiement par carte.",
            readings: [
              { value: "42.8", note: "Carte (somme des lignes)", fits: true },
              { value: "42.3", note: "Ligne total du ticket" },
            ],
          },
        },
      },
      {
        id: "locker",
        shape: "slip",
        heading: "Ticket consigne",
        shop: "Consignes Saint-Jean",
        place: "Hall principal",
        printed: "17/12/2026",
        time: "08:20",
        lines: [["Grand casier, 1 jour", 9]],
        foot: "À conserver jusqu’au retrait.",
        date: "17 déc.",
        category: "Divers",
        amount: 9,
      },
    ],
    sum: "Total",
    handIn: (sum) => `Envoyer ${sum}`,
    handInNote: "Sera transmis à Claire Moreau pour validation.",
    handedIn: "Envoyée",
    scripts: {
      "Voici mes justificatifs de Bordeaux. Pouvez-vous préparer la note de frais ?":
        {
          sends: [
            { name: "IMG_2208.jpg", bytes: 2310000 },
            { name: "IMG_2209.jpg", bytes: 1980000 },
            { name: "IMG_2210.jpg", bytes: 2140000 },
            { name: "ride-receipt.pdf", bytes: 86000 },
            { name: "IMG_2212.jpg", bytes: 2270000 },
            { name: "IMG_2214.jpg", bytes: 1640000 },
          ],
          steps: [
            {
              plan: "Lecture des 6 justificatifs",
              result: "5 justificatifs sur 6 lus",
              detail:
                "IMG_2214.jpg ne montre que la moitié supérieure du ticket, sans le total.",
              ms: 2600,
              failed: true,
            },
            {
              plan: "Rapprochement avec l’ordre de mission et le relevé carte",
              result: "Rapproché de l’ordre de mission et du relevé carte",
              ms: 1500,
            },
          ],
          text: "Cinq justificatifs sont prêts. Sur **IMG_2214.jpg**, la moitié inférieure du ticket est coupée et il manque le total. Pouvez-vous envoyer une photo du ticket entier, ou faut-il l’écarter cette fois ?",
          next: [
            "Voici une photo du ticket entier",
            "Laissez celui-là de côté",
          ],
        },
      "Voici une photo du ticket entier": {
        sends: [{ name: "IMG_2231.jpg", bytes: 2050000 }],
        steps: [
          {
            plan: "Lecture de la nouvelle photo",
            result: "Nouvelle photo lue",
            ms: 1300,
          },
          {
            plan: "Vérification selon la politique voyages",
            result: "Vérifié selon la politique voyages",
            ms: 1400,
          },
        ],
        text: "Tout y est cette fois : une consigne à la gare. Les six justificatifs sont saisis, et quatre points demandent votre avis.",
        work: { kind: "expenses" },
      },
      "Laissez celui-là de côté": {
        steps: [
          {
            plan: "Vérification selon la politique voyages",
            result: "Vérifié selon la politique voyages",
            ms: 1400,
          },
        ],
        text: "Je l’ai écarté. Les cinq autres sont saisis, et quatre points demandent votre avis.",
        work: { kind: "expenses", without: ["locker"] },
      },
      submitted: {
        steps: [
          {
            plan: "Envoi de la note de frais",
            result: "Note de frais envoyée",
            ms: 1300,
          },
        ],
        text: "Votre note de **{sum}** a été transmise à Claire Moreau. Elle valide en général sous deux jours ouvrés, et le remboursement suivra sur la prochaine paie.",
        next: ["Finalement le taxi était perso, retirez-le"],
      },
      "Finalement le taxi était perso, retirez-le": {
        text: "Pas de souci, Claire ne l’a pas encore ouverte. Je peux annuler l’envoi et soumettre la note à nouveau sans le taxi.",
        approval: {
          request: "Retirer la note de frais et la renvoyer sans le taxi ?",
          facts: [
            ["Note annulée", "{sum}"],
            ["Nouvel envoi", "{withoutTaxi}"],
            ["Validation", "Claire Moreau"],
          ],
          allow: "Envoyer {withoutTaxi}",
          refuse: "Ne rien changer",
          allowed: "Renvoyée",
          refused: "Aucun changement",
          then: {
            steps: [
              {
                plan: "Remplacement de la note de frais",
                result: "Note de frais remplacée",
                ms: 1300,
              },
            ],
            text: "C’est fait. Claire ne voit plus que la nouvelle note de **{withoutTaxi}**.",
          },
          instead: {
            text: "Entendu, la note de **{sum}** reste telle quelle.",
          },
        },
      },
    },
  },
} satisfies FurtherTexts<typeof import("../../src/expense-texts")>;
