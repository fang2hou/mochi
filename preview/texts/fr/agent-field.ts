import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    readings: "Choisir entre plusieurs lectures",
    readingsNote:
      "Si la valeur du champ est incertaine, passez les valeurs possibles à readings. Sélectionner une valeur l’applique et referme le champ.",
    long: "Comparer un long numéro",
    longNote:
      "Les longs numéros sont groupés par blocs et le chiffre qui diffère est mis en évidence.",
    tax: "N° TVA",
    taxValue: "FR 72 509418276",
    taxOther: "FR 72 509413276",
    taxAsks:
      "Aucune entreprise n’est inscrite sous ce numéro. Le pied du certificat indique un autre chiffre.",
    found: "Inscrit au registre",
    notFound: "Absent du registre",
    footer: "Pied du certificat",
    table: "Tableau du certificat",
    changed: "Valeur modifiée",
    changedNote:
      "before et source indiquent l’ancienne valeur et le document d’où vient la nouvelle.",
    certain: "Valeur sûre",
    certainNote:
      "Sans asks, le champ n’affiche aucune demande de vérification. Avec onCheck, vous pouvez l’ouvrir et corriger la valeur.",
    empty: "Valeur introuvable",
    choice: "Choix fermés",
    choiceNote: "onlyReadings retire le champ de saisie libre.",
    checked: "Vérifié et corrigé",
    readOnly: "Lecture seule",
    amount: "Montant",
    amountValue: "42,80 €",
    amountOther: "42,30 €",
    amountAsks:
      "La ligne du total et le paiement par carte sur le ticket ne concordent pas. La somme des lignes donne 42,80 €, comme le paiement par carte.",
    amountNote: "Correspond au détail",
    street: "Rue",
    streetValue: "42 rue de Gerland",
    streetBefore: "15 quai Rambaud",
    streetAsks:
      "Ils ont déménagé en juin. Votre fiche indique encore l’ancienne adresse.",
    streetSource: "Extrait Kbis",
    changedFlag: "Modifié",
    city: "Ville",
    cityValue: "Lyon",
    phone: "Téléphone",
    phoneAsks: "Aucun numéro trouvé dans les documents.",
    missingFlag: "Manquant",
    category: "Catégorie",
    client: "Repas client",
    travel: "Repas en mission",
    categoryAsks: "Déjeuner pour deux, juste après un rendez-vous client.",
    contact: "Contact",
    contactValue: "Marc Delmas",
    contactCorrection: "Lucie Garnier",
  },
} satisfies FurtherTexts<typeof import("../../demos/agent-field")>;
