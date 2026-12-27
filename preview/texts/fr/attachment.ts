import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    longName: "Nom de fichier long",
    retry: "Échec avec nouvel essai",
    sizes: "Tailles",
    sizesNote:
      "Les noms longs sont tronqués au milieu pour laisser visibles la version, la date et l’extension.",
    picture: "Image",
    uploading: "Envoi en cours",
    preparing: "Préparation",
    failed: "Échec",
    scene: "Plusieurs fichiers",
    sceneNote: "Un fichier peut être retiré même pendant son envoi.",
    restore: "Réinitialiser",
    tooLarge: "Dépasse 20 Mo",
    contract: "Contrat de prestation.pdf",
    expenses: "Notes_de_frais_Region_Nord_2026_S2_Final_v3.xlsx",
    slides: "Présentation comité.pptx",
    recording: "Point hebdo 22 déc.m4a",
    photo: "Tableau blanc salle B.jpg",
    archive: "Factures des trois dernières années.zip",
  },
} satisfies FurtherTexts<typeof import("../../demos/attachment")>;
