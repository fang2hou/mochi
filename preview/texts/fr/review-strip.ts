import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    fields: "Passer en revue les champs ouverts",
    fieldsNote:
      "useReview suit les champs vérifiés et le suivant. Chaque validation déplace le focus vers le prochain.",
    groups: "Groupes dans un long formulaire",
    groupsNote: "Les éléments ayant le même group sont rassemblés.",
    done: "Tout est vérifié",
    checkNext: "Vérifier le suivant",
    name: "Société",
    nameValue: "Papeteries de l’Aulne SAS",
    street: "Rue",
    streetValue: "42 rue de Gerland",
    streetBefore: "15 quai Rambaud",
    streetAsks:
      "Ils ont déménagé en juin. Votre fiche indique encore l’ancienne adresse.",
    city: "Ville",
    cityValue: "Lyon",
    phone: "Téléphone",
    phoneValue: "04 65 71 01 78",
    phoneOther: "04 65 71 01 73",
    phoneAsks:
      "Le dernier chiffre diffère entre le tableau et le pied de page du contrat. Lequel est le bon ?",
    terms: "Échéance",
    termsValue: "30 jours",
    termsOther: "45 jours",
    termsAsks: "Le contrat prévoit 30 jours, leur dernier e-mail propose 45.",
  },
} satisfies FurtherTexts<typeof import("../../demos/review-strip")>;
