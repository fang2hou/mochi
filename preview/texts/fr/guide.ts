import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    exampleGuide: "Guide avec navigation et recherche",
    exampleStates: "Chargement, introuvable, échec",
    docs: "Docs facturation",
    navigation: "Documentation",
    search: "Rechercher",
    searchDocs: "Rechercher dans la doc",
    pages: "Pages",
    version: "Version",
    copyPage: "Copier pour IA",
    updated: "Mis à jour le 14 décembre",
    minutes: "4 min de lecture",
    oldTitle: "Vous lisez la version 3",
    oldText: "La version 4 réessaie pendant toute une journée.",
    toLatest: "Voir la v4",
    start: "Premiers pas",
    intro: "Introduction",
    introLead:
      "Créez vos factures, envoyez-les et suivez leur règlement depuis votre code.",
    quickstart: "Démarrage rapide",
    quickstartLead:
      "Envoyez-vous une première facture en cinq minutes. Rien n’est débité en mode test.",
    keys: "Clés API",
    keysLead:
      "Chaque requête porte une clé. Gardez-en une pour les tests et une pour la production.",
    invoices: "Factures",
    create: "Créer et envoyer",
    createLead:
      "Préparez un brouillon, relisez-le, puis envoyez la facture par e-mail ou par lien.",
    correct: "Corriger une facture",
    correctLead:
      "Une facture envoyée ne change jamais. Émettez plutôt un avoir rectificatif qui la référence.",
    files: "Fichiers PDF",
    languages: "Langues",
    languagesLead:
      "La facture est éditée dans la langue du client, selon ses formats de date et de nombre.",
    logo: "Votre logo",
    logoLead:
      "Importez votre logo une seule fois pour qu’il figure sur chaque nouvelle facture.",
    webhooks: "Webhooks",
    receive: "Recevoir des webhooks",
    events: "Types d’événements",
    eventsLead:
      "Tous les événements envoyés, de invoice.created à invoice.paid.",
    limits: "Erreurs et limites",
    limitsLead:
      "Le sens de chaque code d’erreur et le nombre de requêtes autorisées par minute.",
    receiveLead:
      "Nous appelons votre serveur dès qu’une facture est payée, sans que vous ayez à vérifier.",
    install: "Installer la bibliothèque",
    installText:
      "La bibliothèque vérifie les signatures pour vous et n’a aucune dépendance.",
    endpoint: "Ajouter une URL",
    step1:
      "Ouvrez Webhooks dans votre tableau de bord et saisissez une adresse commençant par https.",
    step2:
      "Choisissez les événements voulus. La plupart des équipes commencent par invoice.paid.",
    step3: "Copiez le secret de signature dans vos variables d’environnement.",
    verify: "Vérifier la signature",
    verifyText:
      "Chaque requête est signée. Si la signature diffère, l’appel ne vient pas de nous.",
    language: "Langage",
    manager: "Gestionnaire de paquets",
    rawTitle: "Transmettez le corps brut",
    rawText:
      "Dès qu’un framework analyse le corps de la requête, la signature ne correspond plus.",
    answer: "Répondez sous 10 secondes",
    answerText:
      "Renvoyez d’abord un statut 2xx, puis traitez l’événement. Une réponse lente compte comme un échec.",
    retries: "Si votre serveur est injoignable",
    retriesText:
      "Nous réessayons jusqu’à obtenir une réponse. Après le dernier essai, l’événement reste 30 jours dans le tableau de bord.",
    attempt: "Essai",
    sentAfter: "Envoi",
    at1: "Immédiat",
    at2: "Après 5 minutes",
    at3: "Après 2 heures",
    at4: "Après 8 heures",
    at5: "Après 24 heures",
    test: "Tester sur votre poste",
    testText:
      "Cette commande redirige les événements de test vers un serveur local.",
    helpful: "Cette page vous a-t-elle aidé ?",
    yes: "Utile",
    no: "Pas utile",
    missing: "Que manque-t-il ?",
    missingHint: "Je cherchais…",
    send: "Envoyer",
    thanks: "Merci pour votre retour",
    state: "État",
    stateLoading: "Chargement",
    stateMissing: "Introuvable",
    stateFailed: "Échec",
    missingTitle: "« Corriger une facture » n’existe pas en version 3",
    missingText: "Les corrections ont été ajoutées dans la version 4.",
    openLatest: "Ouvrir la v4",
    failedTitle: "Impossible de charger cette page",
    failedText: "Vérifiez votre connexion puis réessayez.",
    tryAgain: "Réessayer",
  },
} satisfies FurtherTexts<typeof import("../../demos/guide")>;
