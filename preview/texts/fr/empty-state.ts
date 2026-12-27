import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    forms: "Icône et titre",
    titleOnly: "Titre seul",
    loading: "État de chargement",
    searching: "Recherche dans les documents…",
    documents: "Documents",
    none: "Aucun document",
    noneText: "Les documents créés ou importés s’afficheront ici.",
    importIt: "Importer",
    create: "Nouveau document",
    results: "Résultats",
    noMatch: "Aucun document pour « devis »",
    nothing: "Aucun résultat",
  },
} satisfies FurtherTexts<typeof import("../../demos/empty-state")>;
