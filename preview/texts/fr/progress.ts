import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    labelled: "Avec libellé et valeur",
    empty: "Vide",
    barely: "Proche de zéro",
    complete: "Terminée",
    unknown: "Indéterminée",
    tones: "Teintes",
    importing: "Avancement de l’import",
    edges: "Cas limites",
    edgesNote:
      "Gère proprement 0 %, les valeurs proches de zéro, 100 % et le chargement indéterminé.",
    loading: "Avancement du chargement",
    scene: "Import de fichiers",
    sceneNote:
      "Les chiffres gardent une chasse fixe pour éviter tout décalage de mise en page.",
    files: "Import des fichiers",
    done: (done, all) => `${done} sur ${all}`,
    back: "Reculer",
    forward: "Avancer",
  },
} satisfies FurtherTexts<typeof import("../../demos/progress")>;
