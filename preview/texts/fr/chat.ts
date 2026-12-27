import type { FurtherTexts } from "../../src/define-texts";

export default {
  chatTexts: {
    chats: "Discussions",
    search: "Rechercher",
    nothing: "Aucune discussion trouvée",
    create: "Nouvelle discussion",
    back: "Retour aux composants",
    groups: {
      today: "Aujourd’hui",
      yesterday: "Hier",
      earlier: "La semaine dernière",
    },
    scenes: "Scénarios",
    restart: "Recommencer",
    questions: "Aller au message",
    greeting: "Comment puis-je vous aider aujourd’hui ?",
    greetingNote:
      "Je peux consulter vos fichiers, vos e-mails et votre agenda. Je vous demanderai toujours confirmation avant d’envoyer ou de modifier quoi que ce soit.",
    thinking: "Réflexion",
    stopped: "Génération interrompue",
    again: "Réessayer",
    waits: "En attente",
    works: "En cours",
    attach: "Joindre un fichier",
    example: "Démo",
    exampleNote:
      "Démo avec réponses et saisie vocale préenregistrées. Rien n’est enregistré ni envoyé.",
    models: [
      ["standard", "Standard", "Pour les tâches courantes"],
      ["fast", "Rapide", "Réponses immédiates aux questions courtes"],
      ["deep", "Approfondi", "Prend plus de temps sur les sujets complexes"],
    ],
    room: {
      conversation: "Historique de la discussion",
      files: "Pièces jointes",
      instructions: "Instructions système",
      low: "Cette discussion commence à être longue. Ouvrez-en une nouvelle pour des réponses plus rapides.",
    },
    returned: "Revenu au point de reprise",
    undo: "Annuler",
    starters: [
      ["minutes", "Résumer les décisions des réunions de la semaine"],
      ["trip", "Estimer le coût du déplacement à Lyon la semaine prochaine"],
      ["mails", "Quels clients attendent encore une réponse ?"],
      ["rooms", "Y a-t-il une salle de réunion libre lundi après-midi ?"],
    ],
    scripts: {
      "Résumer les décisions des réunions de la semaine": {
        steps: [
          {
            plan: "Recherche des comptes rendus de la semaine",
            result: "3 comptes rendus trouvés",
            detail:
              "Réunion commerciale de lundi, point planning de mercredi et point d’équipe de jeudi.",
            ms: 1500,
          },
          {
            plan: "Extraction des décisions retenues",
            result: "5 décisions relevées",
            ms: 1900,
          },
          {
            plan: "Vérification des responsables et des dates dans l’agenda",
            result: "Responsables et échéances confirmés",
            ms: 1400,
          },
        ],
        text: "Cinq décisions ressortent des réunions de la semaine, par ordre d’urgence :\n\n- **Devis révisé** : Camille l’envoie d’ici le 28 décembre en détaillant la maintenance sur une ligne à part.[1]\n- **Lieu du salon** : Julien appelle aujourd’hui pour poser une option sur la salle avant Noël.[2]\n- **Demandes entrantes** : l’équipe commerciale reprend toutes les questions clients à partir de janvier.[1]\n- **Accueil** : passage à un roulement hebdomadaire dès janvier.[3]\n- **Prochaine réunion de planning** : fixée au mercredi 13 janvier à 10 h.[2]\n\nSeuls le devis et l’appel pour la salle doivent être bouclés d’ici la fin de l’année. Le reste démarre en janvier.",
        sources: [
          {
            title: "Réunion commerciale du 21 décembre",
            place: "Dossier partagé Commercial",
            excerpt:
              "Camille envoie le devis révisé d’ici le 28 avec la maintenance chiffrée à part. L’équipe commerciale traite toutes les demandes entrantes dès janvier.",
          },
          {
            title: "Point planning du 23 décembre",
            place: "Dossier partagé Planning",
            excerpt:
              "Julien réserve la salle par téléphone avant la coupure de Noël. Prochaine réunion le 13 janvier à 10 h.",
          },
          {
            title: "Point d’équipe du 24 décembre",
            place: "Dossier partagé Opérations",
            excerpt:
              "À partir de janvier, la permanence à l’accueil tourne chaque semaine.",
          },
        ],
        next: [
          "Rappeler leurs échéances à Camille et Julien",
          "Ajouter les échéances à mon agenda",
        ],
      },
      "Rappeler leurs échéances à Camille et Julien": {
        text: "J’ai préparé un rappel pour chacun : le devis du 28 décembre pour Camille et l’appel au lieu du salon aujourd’hui avant Noël pour Julien.",
        approval: {
          request: "Envoyer ces e-mails à Camille et Julien ?",
          facts: [
            ["À", "Camille Laurent, Julien Moreau"],
            ["Objet", "Actions à suivre après les réunions de la semaine"],
          ],
          allow: "Envoyer",
          refuse: "Ne pas envoyer",
          allowed: "E-mails envoyés",
          refused: "Envoi annulé",
          then: {
            text: "Les deux e-mails sont partis. Je programmerai aussi une relance avant chaque échéance.",
          },
          instead: {
            text: "J’ai enregistré les deux messages dans vos brouillons. Dites-moi ce que vous souhaitez modifier.",
          },
        },
      },
      "Ajouter les échéances à mon agenda": {
        text: "J’ai ajouté deux rappels à votre agenda : l’appel pour la salle aujourd’hui 24 décembre à 15 h, et la remise du devis révisé le lundi 28 décembre à 17 h, chacun avec une alerte une heure avant.",
      },
      "Estimer le coût du déplacement à Lyon la semaine prochaine": {
        steps: [
          {
            plan: "Vérification des dates dans votre agenda",
            result: "Départ le 28 décembre, retour le 29 décembre",
            ms: 1300,
          },
          {
            plan: "Recherche des tarifs TGV aller-retour",
            result: "Tarifs TGV Paris-Lyon relevés",
            ms: 1700,
          },
          {
            plan: "Consultation du barème de remboursement hôtel",
            result: "Plafond fixé à 160 € par nuit",
            detail: "Même barème pour tous les postes.",
            ms: 1300,
          },
        ],
        text: "Pour deux jours et une nuit sur place, comptez **environ 315 €**.\n\n- Le TGV aller-retour revient à environ 130 €.\n- L’hôtel est pris en charge jusqu’à 160 € la nuit.[1]\n- Les transports en commun sur deux jours représentent environ 25 €.\n\nLes trains des fêtes se remplissent vite : mieux vaut réserver dès aujourd’hui.",
        sources: [
          {
            title: "Politique voyages et notes de frais",
            place: "Section 4, Hébergement",
            excerpt:
              "Les nuitées d’hôtel sont remboursées aux frais réels, dans la limite de 160 € par nuit.",
          },
        ],
        next: [
          "Préparer l’ordre de mission",
          "Et un aller-retour dans la journée ?",
        ],
      },
      "Préparer l’ordre de mission": {
        steps: [
          {
            plan: "Saisie des dates et du budget prévisionnel",
            result: "Dates et estimation renseignées",
            ms: 2200,
          },
        ],
        text: "Le projet est prêt. J’ai laissé le motif du déplacement vide pour que vous puissiez le compléter avant de le transmettre pour validation.",
        file: { name: "Ordre de mission Lyon.docx", bytes: 38_000 },
      },
      "Et un aller-retour dans la journée ?": {
        text: "Sur une seule journée, le déplacement reviendrait à **environ 155 €**, soit 160 € d’économie d’hôtel. En revanche, vous avez un rendez-vous client à 10 h le deuxième jour : il faudrait d’abord le décaler.",
      },
      "Quels clients attendent encore une réponse ?": {
        thoughts:
          "Je vais croiser les e-mails reçus cette semaine avec les réponses envoyées, puis classer les messages en attente par ancienneté. Si un client demande une date de livraison, je vérifierai le planning de l’entrepôt avant de proposer une réponse.",
        steps: [
          {
            plan: "Analyse des e-mails reçus cette semaine",
            result: "46 messages entrants vérifiés",
            ms: 1700,
          },
          {
            plan: "Vérification des réponses envoyées",
            result: "3 e-mails sans réponse",
            ms: 1500,
          },
          {
            plan: "Consultation du planning d’expédition de l’entrepôt",
            result: "Créneau du 15 janvier disponible",
            detail:
              "Aucune expédition concurrente ce jour-là et stock suffisant.",
            ms: 1200,
          },
        ],
        text: "Trois clients attendent un retour.\n\n- **Claire Dupuis** a demandé lundi de décaler sa livraison au 15 janvier.\n- **Thomas Garnier** a demandé mardi une réédition de sa facture.\n- **Inès Benali** a demandé hier un devis pour 20 unités supplémentaires.\n\nLa demande de Claire est la plus ancienne. Le 15 janvier convient à l’entrepôt : j’ai préparé une confirmation.",
        approval: {
          request: "Envoyer cette réponse à Claire Dupuis ?",
          facts: [
            ["À", "Claire Dupuis"],
            ["Objet", "Nouvelle date de livraison"],
            [
              "Message",
              "Bonjour Claire, c’est bien noté : votre livraison est reprogrammée au vendredi 15 janvier.",
            ],
          ],
          allow: "Envoyer",
          refuse: "Ne pas envoyer",
          allowed: "Réponse envoyée",
          refused: "Envoi annulé",
          then: {
            text: "La réponse est envoyée à Claire et le planning de l’entrepôt est mis à jour.\n\nIl reste la facture de Thomas et le devis d’Inès. Par quoi voulez-vous continuer ?",
            next: [
              "Rééditer la facture de Thomas",
              "Préparer le devis pour Inès",
            ],
          },
          instead: {
            text: "J’ai enregistré la réponse dans vos brouillons. Dites-moi ce que vous souhaitez ajuster.",
          },
        },
      },
      "Rééditer la facture de Thomas": {
        text: "J’ai réédité la facture de novembre avec sa référence d’origine et la date du jour. Je vous laisse la relire avant envoi.",
        file: { name: "Facture Thomas Garnier novembre.pdf", bytes: 126_000 },
      },
      "Préparer le devis pour Inès": {
        text: "J’ai préparé un devis pour 20 unités à son tarif unitaire habituel. Le montant total s’élève à **1 840 € HT**, valable 30 jours.",
        file: { name: "Devis Inès Benali 20 unités.pdf", bytes: 118_000 },
      },
      "Y a-t-il une salle de réunion libre lundi après-midi ?": {
        text: "Deux salles sont libres lundi après-midi.\n\n- **Salle du 2e étage** : libre de 14 h à 16 h, 8 places.\n- **Salle du 4e étage** : libre de 15 h à 18 h, 20 places.\n\nChoisissez une salle et une durée ci-dessous pour réserver, ou indiquez un autre créneau.",
        inquiry: {
          questions: [
            {
              id: "room",
              question: "Quelle salle voulez-vous réserver ?",
              kind: "single",
              options: [
                {
                  value: "small",
                  label: "Salle du 2e étage",
                  note: "8 places",
                },
                {
                  value: "large",
                  label: "Salle du 4e étage",
                  note: "20 places",
                },
              ],
            },
            {
              id: "time",
              question: "Quel créneau faut-il bloquer ?",
              note: "Les deux salles sont libres entre 15 h et 16 h.",
              kind: "single",
              options: [
                { value: "15:00", label: "15 h (30 min)" },
                { value: "15:00-16:00", label: "15 h (1 heure)" },
              ],
            },
          ],
          then: {
            text: "La salle est réservée et ajoutée à votre agenda. Indiquez-moi les participants quand vous voulez pour que j’envoie les invitations.",
          },
        },
      },
    },
    withFiles: {
      text: "Les fichiers ne sont ni lus ni envoyés dans cette démo.",
      next: [
        "Estimer le coût du déplacement à Lyon la semaine prochaine",
        "Y a-t-il une salle de réunion libre lundi après-midi ?",
      ],
    },
    unknown: {
      text: "Cette démo ne couvre que les questions préparées, je n’ai donc pas de réponse pour celle-ci.\n\nEssayez l’un des prompts ci-dessous.",
      next: [
        "Estimer le coût du déplacement à Lyon la semaine prochaine",
        "Y a-t-il une salle de réunion libre lundi après-midi ?",
      ],
    },
    heeded: {
      text: "Bien noté, merci.\n\nCe scénario de démo s’arrête ici. En conditions réelles, l’agent prendrait le relais à partir de votre réponse.",
    },
    saved: [
      {
        id: "holiday",
        title: "Message de fermeture de fin d’année",
        when: "today",
        turns: [
          {
            question:
              "Prépare un e-mail pour prévenir nos clients de la fermeture de fin d’année.",
            files: [{ name: "Clients décembre.xlsx", bytes: 84_000 }],
            answer: {
              steps: [
                {
                  plan: "",
                  result: "42 contacts clients lus dans le tableur",
                  ms: 6000,
                },
                {
                  plan: "",
                  result:
                    "3 interlocuteurs mis à jour après changement de poste",
                  detail:
                    "Nouvelles adresses récupérées dans les fiches de passation.",
                  ms: 9000,
                },
                {
                  plan: "",
                  result: "Message de fermeture rédigé",
                  ms: 7000,
                },
              ],
              text: "J’ai relevé 42 comptes dans le fichier. Le message précise que nos bureaux seront fermés **du 30 décembre au 3 janvier inclus** et indique le numéro d’astreinte en cas d’urgence.\n\nTrois comptes ont changé d’interlocuteur cette année : j’ai mis leurs destinataires à jour.[1]",
              sources: [
                {
                  title: "Notes de passation grands comptes",
                  place: "Dossier partagé Commercial",
                  excerpt:
                    "Trois comptes ont changé de contact principal ; les nouvelles adresses figurent ci-dessous.",
                },
              ],
              approval: {
                request: "Programmer l’envoi du message aux 42 clients ?",
                facts: [
                  ["À", "42 contacts clients"],
                  ["Objet", "Fermeture de fin d’année et numéro d’astreinte"],
                  ["Envoi prévu", "Aujourd’hui à 15 h"],
                ],
                allow: "Programmer",
                refuse: "Annuler",
                allowed: "Programmé pour 15 h",
                refused: "Annulé",
                then: {
                  text: "L’envoi est programmé à 15 h pour les 42 comptes. Je vous signalerai ici toute adresse en erreur.",
                },
                instead: {
                  text: "Envoi annulé. Le brouillon et la liste des destinataires sont conservés : dites-moi ce qu’il faut modifier.",
                },
              },
            },
          },
        ],
      },
      {
        id: "maintenance",
        title: "Comparatif des devis de maintenance",
        when: "yesterday",
        turns: [
          {
            question:
              "Nous avons reçu trois devis de maintenance. Compare-les et dis-moi lequel retenir.",
            files: [
              { name: "Devis maintenance 01.pdf", bytes: 212_000 },
              { name: "Devis maintenance 02.pdf", bytes: 187_000 },
              { name: "Devis maintenance 03.pdf", bytes: 240_000 },
            ],
            answer: {
              steps: [
                { plan: "", result: "Lecture des 3 devis PDF", ms: 8000 },
                {
                  plan: "",
                  result: "Comparaison des plages horaires et des exclusions",
                  detail:
                    "Le devis 3 facture les pièces détachées en supplément.",
                  ms: 11_000,
                },
              ],
              text: "Je vous recommande le **devis 2**. À 5 400 € par an, il inclut les interventions hors horaires ouvrés et les pièces de rechange.[2]\n\n- Le devis 1 a le forfait le plus bas à 4 800 € par an, mais facture chaque intervention hors horaires en supplément.[1]\n- Le devis 3 est à 5 100 € par an, avec les pièces facturées à part.[3]\n\nNous avons eu quatre interventions hors horaires l’an dernier. Avec le devis 1, elles ajoutent environ 300 € chacune, ce qui fait dépasser le coût total du devis 2.",
              sources: [
                {
                  title: "Devis maintenance 01.pdf",
                  place: "Pièce jointe",
                },
                {
                  title: "Devis maintenance 02.pdf",
                  place: "Pièce jointe",
                },
                {
                  title: "Devis maintenance 03.pdf",
                  place: "Pièce jointe",
                },
              ],
              file: { name: "Comparatif maintenance.xlsx", bytes: 46_000 },
            },
            checkpoint: "Comparaison des trois devis",
          },
          {
            question:
              "Et si les interventions hors horaires diminuent de moitié ?",
            answer: {
              text: "À deux interventions par an, le devis 1 revient à environ 5 400 €, soit autant que le devis 2. Le devis 2 reste plus sûr à budgéter : son forfait tout compris vous couvre s’il faut intervenir davantage.",
            },
          },
        ],
      },
      {
        id: "newcomers",
        title: "Arrivées de janvier",
        when: "yesterday",
        turns: [
          {
            question:
              "Deux personnes rejoignent l’équipe début janvier. Que faut-il préparer avant leur premier jour ?",
            answer: {
              text: "Leur arrivée est prévue le mardi 5 janvier. Voici les étapes pour que tout soit prêt à temps.[1]\n\n- **Avant la coupure des fêtes** : commander deux ordinateurs portables et les badges d’accès.\n- **D’ici le 4 janvier** : installer les postes de travail et les lignes téléphoniques.\n- **Le 5 janvier au matin** : faire le point sur les documents d’embauche et faire visiter les locaux.\n\nLes demandes de matériel informatique demandent cinq jours ouvrés de délai : il faut lancer la commande dès aujourd’hui.",
              sources: [
                {
                  title: "Liste d’accueil des nouveaux arrivants",
                  place: "Dossier partagé RH",
                  excerpt:
                    "Transmettre les demandes d’ordinateur portable au moins cinq jours ouvrés avant la date d’arrivée.",
                },
              ],
            },
          },
        ],
      },
      {
        id: "hotel",
        title: "Plafond hôtel en déplacement",
        when: "earlier",
        turns: [
          {
            question: "Y a-t-il un plafond par nuit pour l’hôtel ?",
            before: {
              question:
                "Quelle est notre politique de notes de frais en déplacement ?",
              answer: {
                text: "Les transports et l’hébergement sont remboursés aux frais réels, avec un forfait repas de 25 € par jour. Dites-moi quel point vous voulez détailler.",
              },
            },
            answer: {
              text: "Oui, **160 € par nuit**. Au-delà de ce tarif, il faut la validation préalable de votre responsable avant de réserver.[1]",
              sources: [
                {
                  title: "Politique voyages et notes de frais",
                  place: "Section 4, Hébergement",
                  excerpt:
                    "Les nuitées d’hôtel sont remboursées aux frais réels, dans la limite de 160 € par nuit.",
                },
              ],
            },
          },
        ],
      },
    ],
    daily: {
      title: "Point quotidien sur les commandes",
      questions: [
        "Qu’ont donné les commandes d’hier ?",
        "Fais-moi le bilan des commandes d’hier.",
        "Combien de commandes avons-nous reçues hier, et y a-t-il un point à surveiller ?",
      ],
      report: (orders, more) =>
        `Nous avons reçu **${orders} ${orders > 1 ? "commandes" : "commande"}**, ${more === 0 ? "autant que le jour ouvré précédent" : more > 0 ? `soit ${more} de plus que le jour ouvré précédent` : `soit ${-more} de moins que le jour ouvré précédent`}.`,
      remarks: [
        "Toutes les expéditions sont à l’heure et aucune livraison urgente n’a été demandée.",
        "Une référence arrive en stock bas. Je vois avec l’entrepôt quand le prochain réassort est attendu et je vous tiens au courant rapidement.",
        "Deux clients ont demandé à modifier leurs quantités :\n\n- **Commande 1** : passage de 30 à 50 unités (stock disponible).\n- **Commande 2** : passage de 10 à 8 unités (pas encore expédiée).\n\nSi un commercial valide ce matin, les deux colis pourront encore partir aujourd’hui.",
        "Un gros lot de commandes est arrivé hier en fin d’après-midi : la préparation se terminera vers midi, sans impact sur les délais de livraison.",
        "Trois commandes viennent de nouveaux clients. Dès que les comptes seront attribués, les commerciaux pourront leur envoyer un mot de bienvenue.",
      ],
    },
  },
  voiceTexts: {
    msPerLetter: 48,
    dictated: [
      ["Estimer"],
      [" le coût", " le coup"],
      [" du déplacement"],
      [" à Lyon", " à Riom"],
      [" la semaine prochaine"],
    ],
    talk: [
      {
        user: [["Quel est", "Quelle est"], [" mon programme"], [" de lundi ?"]],
        agent: [
          "Vous avez trois rendez-vous lundi.",
          "Réunion de planning à 10 h, appel avec Mme Mercier à 14 h et entretien à 16 h.",
          "Je vous conseille de relire le point sur les livraisons avant l’appel.",
        ],
      },
      {
        user: [
          ["Est-ce qu’on peut"],
          [" décaler", " décalé"],
          [" l’entretien"],
          [" d’une demi-heure ?"],
        ],
        agent: [
          "Oui, c’est possible.",
          "Vos deux agendas sont libres à 16 h 30.",
          "Voulez-vous que je déplace le créneau et que j’envoie une mise à jour ?",
        ],
      },
      {
        user: [["Oui,"], [" merci."]],
        agent: [
          "C’est fait.",
          "L’entretien est déplacé à 16 h 30 et l’invitation a été mise à jour.",
        ],
      },
    ],
  },
} satisfies FurtherTexts<
  typeof import("../../src/chat-texts") & typeof import("../../src/voice-texts")
>;
