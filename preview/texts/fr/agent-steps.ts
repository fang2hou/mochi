import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Terminé",
    basicNote:
      "Une fois l’exécution finie, la liste se replie sur une ligne de résumé dépliable au clic.",
    running: "En cours",
    failed: "Échec",
    list: "Liste seule",
    listNote:
      "Utilisez AgentStepList seul lorsque le conteneur parent affiche déjà un en-tête.",
    scene: "Exécution en direct",
    again: "Rejouer",
    export: "Factures de novembre exportées",
    compare: "Rapprochement effectué avec les règlements reçus",
    comparing: "Rapprochement avec les règlements reçus",
    find: "Trois factures échues identifiées",
    finding: "Recherche des factures échues",
    looked: "Coordonnées clients récupérées",
    drafted: "Brouillon de relance préparé",
    lookup: "Récupérer les coordonnées clients",
    lost: "Impossible d’accéder aux coordonnées clients",
    draft: "Préparer un e-mail de relance",
    found:
      "125 factures sur 128 sont réglées. Les trois restantes ont plus de 30 jours de retard.",
    noAccess:
      "Je n’ai pas accès aux fiches clients. Dès qu’un administrateur m’aura ouvert les droits, je pourrai reprendre ici.",
  },
} satisfies FurtherTexts<typeof import("../../demos/agent-steps")>;
