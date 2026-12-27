import {
  createCommand,
  componentsJson,
  listCommand,
  themeImports,
} from "../../../tooling/agent-setup";
import { brand, installCommand, setupCommand } from "../../../tooling/brand";
import { block, repositoryAddress, skillAgents } from "../../src/agent-prompt";
import { perAgent } from "../../src/agent-setup-texts";
import type { FurtherTexts } from "../../src/define-texts";

export default {
  openingTexts: {
    line: "Des composants React au toucher moelleux.",
    ground:
      "Réponse immédiate, transitions soignées : un kit UI pensé pour l’ère des applications agentiques.",
    start: "Premiers pas",
    folder: "Configurer le dossier des composants",
    folderNote:
      "Créez components.json à la racine du projet pour indiquer au CLI où copier les fichiers.",
    add: "Ajouter des composants",
    addNote:
      "Installez toute la bibliothèque ou uniquement les composants dont vous avez besoin.",
    theme: "Importer les tokens et les styles de base",
    themeNote:
      "Ajoutez ces imports une seule fois en haut de votre fichier d’entrée. Chaque composant importe ensuite son propre CSS.",
    dark: "Activer le mode sombre",
    darkNote:
      "La page suit le thème du système par défaut. Ajoutez la classe dark ou light sur un élément pour forcer ce mode à l’intérieur.",
    closing:
      "Si la pâte vous a plu sous les doigts, une étoile nous fera bien plaisir.",
  },
  agentSetupTexts: {
    title: "Confier l’installation à votre agent",
    lead: "Collez un seul prompt dans Claude Code, Codex ou votre agent de code. Il configure mochi, ajoute le skill et le serveur MCP shadcn, puis vérifie que le build passe.",
    copy: "Copier le prompt",
    read: "Voir le prompt",
    promptTitle: "Prompt d’installation",
    close: "Fermer",
    byHand: "Configuration manuelle",
    agent: "Agent",
    other: "Autre",
    command: "Commande",
    configuration: "Configuration",
    ask: "Exemple de demande",
    skill: "Skill",
    skillText:
      "Indique à l’agent quels composants choisir, comment les adapter et quelles règles de design respecter.",
    skillNote: perAgent({
      claude: "S’installe dans .claude/skills.",
      codex: "S’installe dans .agents/skills.",
      other: "Le CLI demande dans quel dossier d’agent installer le skill.",
    }),
    skillRequest: "Créez une page de paramètres avec mochi",
    mcpText:
      "Connecte le serveur MCP de shadcn pour que l’agent puisse parcourir et installer lui-même les composants mochi.",
    mcpNote: perAgent({
      claude:
        "Écrit dans .mcp.json. Approuvez le serveur shadcn au prochain lancement de Claude Code.",
      codex:
        "Écrit globalement dans ~/.codex/config.toml. Redémarrez Codex pour appliquer le changement.",
      other:
        "Ajoutez ce bloc à la configuration mcpServers de votre agent (par exemple .pi/mcp.json dans Pi). Pour les outils ayant leur propre format, comme OpenCode, consultez leur documentation MCP.",
    }),
    mcpRequest: `Trouvez un sélecteur de date dans ${brand.repository}`,
  },
  prompts: ({
    manager,
    claude,
    codex,
    other,
  }) => `Configurez mochi dans ce projet, avec son skill d’agent et son serveur MCP.

mochi est une bibliothèque de composants React 19 construite sur Base UI et du CSS pur. Le CLI shadcn copie directement le code source des composants dans le projet.
Dépôt : ${repositoryAddress}
Aperçu en ligne : ${brand.site}

Règles de base
- Inspectez d’abord le projet et respectez ses conventions existantes.
- Demandez-moi confirmation avant d’écraser, remplacer ou supprimer un fichier ou un réglage, ou de modifier quoi que ce soit hors de ce projet.
- Ne passez jamais --overwrite. Si le CLI propose d’écraser un fichier, répondez non et montrez-moi le diff.
- Les commandes ci-dessous utilisent ${manager}. Si le fichier lockfile du projet correspond à un autre gestionnaire de paquets, suivez ce lockfile et adaptez les commandes (bunx, pnpm dlx ou npx). S’il n’y a pas de lockfile, utilisez ${manager} s’il est installé, sinon un gestionnaire disponible sur la machine.
- Vérifiez que git est installé.
- Ne créez aucun commit.

1. Vérifier le projet
mochi nécessite React 19, TypeScript et un bundler qui prend en charge les imports CSS (comme Vite ou Next.js). S’il n’y a pas encore d’application React dans ce dossier, demandez-moi confirmation avant d’en créer une avec cette commande puis d’installer les dépendances avec le gestionnaire de paquets :
${block(createCommand(manager))}

2. Ajouter mochi
Suivez A si le projet utilise Tailwind CSS v4, sinon B.

A. Avec Tailwind CSS v4
Exécutez cette commande à la racine du projet. Le script ajoute le composant, le relie à la feuille de style qui importe Tailwind et ajoute un bloc balisé de règles de design dans AGENTS.md. Il crée components.json uniquement s’il n’existe pas encore et ne laisse aucun fichier à lui dans le projet.
${block(setupCommand(manager, "button"))}
- La page conserve sa police, sa taille de texte et son défilement. Pour une nouvelle application, demandez-moi si mochi doit styliser toute la page ; si oui, ajoutez --page.
- Si je ne souhaite pas modifier AGENTS.md ou CLAUDE.md, ajoutez --no-agents.
- Montrez-moi les notes affichées par le script à la fin et demandez-moi confirmation avant de les appliquer. N’importez pas tokens.css ni base.css vous-même.

B. Sans Tailwind CSS v4
S’il n’y a pas de fichier components.json à la racine du projet, créez-le avec ce contenu. Les composants sont copiés dans le dossier défini sous aliases (adaptez src/ui si le projet place ses sources ailleurs) :
${block(componentsJson, "json")}
Si components.json existe déjà, ne le modifiez pas, passez --path src/mochi à la commande ci-dessous et mettez à jour les chemins d’import en conséquence.
${block(`${installCommand(manager, "button")} --yes`)}
Importez une seule fois les tokens et les styles de base dans le fichier d’entrée de l’application (src/main.tsx, ou app/layout.tsx sous Next.js), après Tailwind v3 si le projet l’utilise et avant les feuilles de style propres à l’application :
${block(themeImports, "ts")}

Dans les deux cas, renseignez l’attribut lang sur la balise <html> selon la langue de l’interface.

3. Installer le skill
Si le skill mochi est déjà installé, cette commande le remplace : demandez-moi confirmation au préalable. Exécutez la commande correspondant à votre agent :
- Claude Code : ${claude.skill}
- Codex : ${codex.skill}
- Autres agents : ${other.skill} --agent <name> --yes
Cherchez la valeur de <name> dans ${skillAgents}.

4. Connecter le serveur MCP de shadcn
Le serveur MCP de shadcn lit mochi directement depuis GitHub ; components.json n’a donc pas besoin d’entrée de registre personnalisée. Si un serveur shadcn est déjà configuré, laissez-le tel quel.
- Claude Code : ${claude.mcp}
- Codex : ${codex.mcp}
Cette commande modifie ~/.codex/config.toml hors du projet : demandez-moi confirmation d’abord.
- Autres agents : si vous utilisez un fichier de configuration mcpServers, fusionnez cette entrée sans retirer les serveurs existants :
${block(other.mcp, "json")}
Si votre outil utilise un autre format de configuration (comme OpenCode), suivez sa documentation pour ajouter ce même serveur.

5. Vérifier que tout fonctionne
- Exécutez ${listCommand(manager)} et vérifiez que la commande liste bien les composants de mochi.
- Vérifiez que SKILL.md est présent dans le dossier affiché à l’étape 3.
- Lancez la vérification des types et un build de production, et assurez-vous que les deux réussissent.
- Dites-moi si je dois redémarrer l’outil ou approuver le serveur MCP pour l’activer. S’il est déjà actif, testez-le en cherchant dialog dans ${brand.repository}.

Une fois terminé, indiquez les fichiers créés ou modifiés, ce que vous avez ignoré et les étapes qu’il me reste à faire. Lisez toujours le skill mochi avant de construire une interface avec mochi.`,
  wallTexts: {
    basics: "Bases",
    save: "Enregistrer",
    saving: "Enregistrement",
    saved: "Enregistré",
    cancel: "Annuler",
    remove: "Supprimer",
    removeTitle: "Supprimer cette entrée ?",
    removeText: "Cette action est irréversible.",
    removeIt: "Supprimer",
    mail: "Adresse e-mail",
    message: "Message",
    messageHint: "Comment pouvons-nous vous aider ?",
    team: "Équipe",
    teams: ["Ventes", "Finance", "Opérations", "Ingénierie"],
    show: "Colonnes",
    columns: ["Responsable", "Échéance", "Priorité"],
    period: "Période",
    periods: ["Jour", "Semaine", "Mois"],
    badges: ["Terminé", "En cours", "À faire"],
    checkBox: "Case à cocher",
    radios: "Boutons radio",
    switch: "Interrupteur",

    chat: "Questions sur la doc interne",
    example: "Démo",
    question: "Quel est le préavis pour résilier le contrat de maintenance ?",
    answers: [
      {
        text: "Vous devez envoyer un préavis écrit au moins 60 jours avant la date d’échéance.",
        source: 1,
      },
      {
        text: "Passé ce délai, le contrat est reconduit automatiquement pour un an aux mêmes conditions.",
        source: 2,
      },
    ],
    sources: [
      {
        title: "Contrat de maintenance",
        place: "Article 8",
        excerpt:
          "La partie qui ne souhaite pas renouveler le contrat notifie sa décision par écrit au moins 60 jours avant la date d’échéance.",
      },
      {
        title: "Guide des contrats",
        place: "Page 12",
        excerpt:
          "Sans préavis envoyé dans les délais, le contrat est reconduit pour un an aux mêmes conditions.",
      },
    ],
    draft: "Pouvez-vous aussi rédiger le courrier de non-renouvellement ?",
    reply:
      "Voici une proposition : « Nous vous informons que nous ne renouvellerons pas notre contrat de maintenance, qui prendra fin au terme de la période en cours. » L’adresse d’envoi figure à la dernière page du contrat.",
    unknown:
      "Cette démo utilise des réponses préenregistrées, et tout ce que vous saisissez reste dans votre navigateur.",
    attach: "Joindre un fichier",
    scope: "Chercher dans",
    scopes: ["Contrats", "Procédures", "Comptes rendus"],

    run: "Établir un devis",
    steps: [
      { plan: "Lire la demande", result: "200 pièces, pour la fin du mois" },
      {
        plan: "Chercher des devis similaires",
        result: "3 devis correspondants trouvés",
        detail: "Tous pour la même référence, entre 150 et 300 pièces.",
      },
      {
        plan: "Vérifier le tarif unitaire actuel",
        result: "9,80 € l’unité",
        detail: "Tarif mis à jour à 9,80 € l’unité en octobre.",
      },
      { plan: "Rédiger le devis", result: "Devis.pdf prêt" },
      { plan: "Vérifier les totaux", result: "Totaux vérifiés" },
    ],
    quote: "Devis.pdf",
    writingQuote: "Génération",
    runAgain: "Relancer",

    approval: "Assistant devis",
    approvalState: {
      open: "À valider",
      allowed: "Envoyé",
      refused: "Annulé",
    },
    ask: "Envoyer ce devis au client par e-mail ?",
    mailFacts: [
      ["À", "Claire Mercier"],
      ["Objet", "Votre devis"],
      ["Pièce jointe", "Devis.pdf"],
      ["Total", "1 960,00 €"],
    ],
    allow: "Autoriser",
    refuse: "Ne pas envoyer",
    allowed: "E-mail envoyé",
    refused: "E-mail non envoyé",

    create: "Nouvel agent",
    agentName: "Nom",
    agentNameValue: "Assistant devis",
    instructions: "Instructions",
    instructionsValue:
      "Lire les demandes entrantes et préparer un devis valable 30 jours à partir des anciens devis et de la grille tarifaire en vigueur. Toujours demander l’accord du responsable de compte avant l’envoi.",
    toolbox: "Outils disponibles",
    toolNames: [
      "Rechercher des documents",
      "Créer des devis",
      "Envoyer un e-mail",
      "Consulter les agendas",
    ],
    createIt: "Créer l’agent",
    creating: "Création",
    created: "Créé",

    claims: "Notes de frais",
    claimList: [
      { title: "Billets de TGV", person: "Thomas Moreau", amount: 312 },
      { title: "Stand salon pro", person: "Aminata Diallo", amount: 1840 },
      { title: "Formation continue", person: "Inès Benali", amount: 450 },
      { title: "Dîner client", person: "Julien Lefèvre", amount: 186 },
    ],
    content: "Dépense",
    state: "Statut",
    amount: "Montant",
    status: { waiting: "En attente", approved: "Validé", returned: "À revoir" },
    money: (value) => `${value.toLocaleString("fr-FR")} €`,
    chooseAll: "Sélectionner toutes les notes en attente",
    choose: (title) => `Sélectionner « ${title} »`,
    chosen: (count) => `${count} sélectionnée${count > 1 ? "s" : ""}`,
    approve: "Valider",
    approving: "Validation",
    approved: "Validé",

    enquiries: "Demandes",
    enquiriesOf: (count) => `${count} demandes`,
    unit: "ce mois-ci",
    change: "Hausse de 12 %",
    byMonth: "Par mois",
    byTeam: "Par équipe",
    enquiryTeams: ["Ventes", "Support", "Finance", "Opérations"],
    view: "Grouper par",
    byAgent: "Traitées par l’IA",
    byPerson: "Traitées par l’équipe",

    members: "Membres",
    invite: "Inviter",
    inviting: "Envoi",
    invited: "Invitation envoyée",
    inviteMail: "Adresse e-mail à inviter",
    pending: "Invité",
    roleOf: (name) => `Rôle de ${name}`,
    roles: { admin: "Admin", editor: "Éditeur", viewer: "Lecteur" },

    settings: "Notifications",
    finished: "Me prévenir quand un agent a terminé",
    asked: "Me prévenir quand une validation est requise",
    digest: "Recevoir un récapitulatif hebdomadaire par e-mail",
    sound: "Jouer un son de notification",
    volume: "Volume",

    event: "Atelier mochi en équipe",
    going: (count) => `${count} participant${count > 1 ? "s" : ""}`,
    answer: "Réponse",
    yes: "J’y vais",
    maybe: "Peut-être",
    no: "Indisponible",
    you: "Vous",
    people: [
      { name: "Camille Laurent", team: "Design" },
      { name: "Thomas Moreau", team: "Ingénierie" },
      { name: "Inès Benali", team: "Produit" },
      { name: "Lucas Girard", team: "Design" },
      { name: "Aminata Diallo", team: "Communication" },
      { name: "Julien Lefèvre", team: "Ingénierie" },
      { name: "Chloé Marchand", team: "Design" },
      { name: "Antoine Petit", team: "Produit" },
    ],

    skill: "Skill d’agent",
    request: "Créez une page de paramètres avec mochi",
    done: [
      "Composants Switch et de mise en page installés",
      "Cartes stylées avec les tokens d’angles imbriqués",
      "Libellés, états de focus et mode sombre vérifiés",
    ],
  },
} satisfies FurtherTexts<
  typeof import("../../src/texts") &
    typeof import("../../src/agent-setup-texts") &
    typeof import("../../src/agent-prompt") &
    typeof import("../../src/wall-texts")
>;
