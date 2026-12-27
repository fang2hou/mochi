import type { FurtherTexts } from "../../src/define-texts";

export default {
  supplierTexts: {
    title: "Fiche fournisseur",
    note: "L’agent remplit 36 champs à partir de trois documents. Vous ne voyez que les cinq qui posent question.",
    ask: "Pouvez-vous remplir la fiche fournisseur des Papeteries de l’Aulne avec ces documents ?",
    sections: [
      {
        title: "Société",
        fields: [
          {
            id: "name",
            label: "Raison sociale",
            value: "Papeteries de l’Aulne SAS",
            document: "certificate",
          },
          {
            id: "trade",
            label: "Nom commercial",
            value: "Papeteries de l’Aulne",
            document: "contract",
          },
          {
            id: "form",
            label: "Forme juridique",
            value: "SAS",
            document: "certificate",
          },
          {
            id: "register",
            label: "N° de gestion",
            value: "2009B01418",
            document: "certificate",
          },
          {
            id: "founded",
            label: "Immatriculation",
            value: "3 avril 2009",
            document: "certificate",
          },
          {
            id: "state",
            label: "Greffe",
            value: "Lyon",
            document: "certificate",
          },
          {
            id: "business",
            label: "Activité",
            value: "Papier et emballages",
            document: "contract",
          },
          {
            id: "website",
            label: "Site web",
            value: "papeteries-aulne.example",
            document: "contract",
          },
        ],
      },
      {
        title: "Adresse",
        fields: [
          {
            id: "country",
            label: "Pays",
            value: "France",
            document: "certificate",
          },
          {
            id: "street",
            label: "Rue",
            value: "42 rue de Gerland",
            document: "certificate",
            before: "15 quai Rambaud",
            ask: {
              flag: "Modifié",
              why: "Ils ont déménagé en juin. Votre fiche de 2023 porte encore l’ancienne adresse.",
            },
          },
          {
            id: "city",
            label: "Ville",
            value: "Lyon",
            document: "certificate",
          },
          {
            id: "zip",
            label: "Code postal",
            value: "69007",
            document: "certificate",
          },
          {
            id: "phone",
            label: "Standard",
            value: "04 65 71 01 48",
            document: "contract",
            ask: {
              flag: "Écart",
              why: "Le dernier chiffre diffère entre le tableau et le pied de page du contrat. Lequel est le bon ?",
              readings: [
                { value: "04 65 71 01 48", note: "Tableau du contrat" },
                { value: "04 65 71 01 43", note: "Pied de page" },
              ],
            },
          },
          {
            id: "mail",
            label: "E-mail",
            value: "accueil@papeteries-aulne.example",
            document: "contract",
          },
        ],
      },
      {
        title: "Contact",
        fields: [
          {
            id: "contact",
            label: "Contact",
            value: "Lucie Garnier",
            document: "contract",
            before: "Marc Delmas",
            ask: {
              flag: "Modifié",
              why: "Lucie Garnier a signé le nouveau contrat. Marc Delmas était votre contact jusqu’ici.",
            },
          },
          {
            id: "role",
            label: "Fonction",
            value: "Chargée de compte",
            document: "contract",
          },
          {
            id: "direct",
            label: "Ligne directe",
            value: "04 65 71 01 78",
            document: "contract",
          },
          {
            id: "contactMail",
            label: "E-mail",
            value: "l.garnier@papeteries-aulne.example",
            document: "contract",
          },
          {
            id: "orders",
            label: "Commandes",
            value: "commandes@papeteries-aulne.example",
            document: "contract",
          },
        ],
      },
      {
        title: "Fiscalité",
        fields: [
          {
            id: "tax",
            label: "N° TVA",
            value: "FR 72 509418276",
            document: "certificate",
          },
          { id: "w9", label: "Quitus fiscal", value: "Oui" },
          { id: "exempt", label: "Exonéré de TVA", value: "Non" },
          { id: "report", label: "Autoliquidation", value: "Non" },
        ],
      },
      {
        title: "Coordonnées bancaires",
        fields: [
          {
            id: "bank",
            label: "Banque",
            value: "Crédit Rhodanien",
            document: "bank",
          },
          {
            id: "routing",
            label: "Code BIC",
            value: "CRRHFRPPLYO",
            document: "bank",
          },
          {
            id: "kind",
            label: "Type de compte",
            value: "Compte courant",
            document: "bank",
          },
          {
            id: "account",
            label: "IBAN",
            value: "FR76 1418 0200 4471 0926 5814 206",
            document: "bank",
            before: "FR76 1418 0200 2208 5310 7411 903",
            ask: {
              flag: "Modifié",
              why: "Ce compte diffère de celui utilisé jusqu’ici. Appelez un numéro déjà connu avant de valider.",
            },
          },
          {
            id: "holder",
            label: "Titulaire",
            value: "Papeteries de l’Aulne SAS",
            document: "bank",
          },
          {
            id: "since",
            label: "Valide dès le",
            value: "1er janvier 2027",
            document: "bank",
          },
        ],
      },
      {
        title: "Conditions",
        fields: [
          {
            id: "currency",
            label: "Devise",
            value: "Euro",
            document: "contract",
          },
          {
            id: "terms",
            label: "Échéance",
            value: "30 jours",
            document: "contract",
            ask: {
              flag: "Écart",
              why: "Le contrat prévoit 30 jours, leur dernier e-mail propose 45.",
              readings: [
                { value: "30 jours", note: "Selon le contrat" },
                { value: "45 jours", note: "Selon l’e-mail" },
              ],
            },
          },
          {
            id: "method",
            label: "Règlement",
            value: "Virement bancaire",
            document: "contract",
          },
          {
            id: "freight",
            label: "Livraison",
            value: "Franco dès 500 €",
            document: "contract",
          },
          {
            id: "start",
            label: "Début",
            value: "1er janvier 2027",
            document: "contract",
          },
          {
            id: "renewal",
            label: "Reconduction",
            value: "Annuelle",
            document: "contract",
          },
          { id: "owner", label: "Responsable", value: "Achats" },
        ],
      },
    ],
    papers: [
      {
        id: "certificate",
        name: "Kbis",
        heading: "Extrait d’immatriculation au RCS",
        issuer: "Greffe du tribunal de commerce",
        intro:
          "Le registre du commerce et des sociétés atteste des mentions suivantes :",
        rows: [
          ["name", "Dénomination"],
          ["form", "Forme"],
          ["register", "N° de gestion"],
          ["founded", "Date d’immatriculation"],
          ["state", "Greffe"],
          ["street", "Siège social"],
          ["city", "Commune"],
          ["zip", "Code postal"],
          ["country", "Pays"],
          ["tax", "N° TVA"],
        ],
        again: ["tax", "FR 72 509413276"],
        foot: "Délivré le 30 novembre 2026",
      },
      {
        id: "bank",
        name: "RIB",
        heading: "Relevé d’identité bancaire",
        issuer: "Crédit Rhodanien",
        intro:
          "Nous attestons que notre client détient le compte suivant dans nos livres :",
        rows: [
          ["holder", "Titulaire"],
          ["bank", "Banque"],
          ["routing", "Code BIC"],
          ["kind", "Nature"],
          ["account", "IBAN"],
          ["since", "Pour tout règlement dès le"],
        ],
        foot: "8 décembre 2026",
      },
      {
        id: "contract",
        name: "Contrat",
        heading: "Contrat de fourniture",
        issuer: "Papeteries de l’Aulne",
        intro: "Les deux parties conviennent des conditions suivantes :",
        rows: [
          ["trade", "Fournisseur"],
          ["business", "Produits"],
          ["contact", "Contact"],
          ["role", "Fonction"],
          ["direct", "Ligne directe"],
          ["contactMail", "E-mail"],
          ["orders", "Commandes"],
          ["mail", "Secrétariat"],
          ["website", "Site web"],
          ["currency", "Devise"],
          ["terms", "Échéance"],
          ["method", "Règlement"],
          ["freight", "Livraison"],
          ["start", "Prise d’effet"],
          ["renewal", "Reconduction"],
          ["phone", "Standard"],
        ],
        again: ["phone", "04 65 71 01 43"],
        foot: "Signé le 14 décembre 2026",
      },
    ],
    certain: (count) => `${count} autres champs concordent avec les documents`,
    count: (count) => `${count} champs`,
    overview: "Voir toute la fiche",
    register: "Enregistrer Papeteries de l’Aulne",
    registering: "Enregistrement",
    registerNote:
      "Crée le fournisseur et transmet le nouvel IBAN à la comptabilité pour validation.",
    registered: "Enregistré",
    rejected: "Enregistrement suspendu",
    rejectedNote:
      "Ce numéro de TVA ne figure pas au répertoire Sirene de l’Insee. Rien n’a été enregistré.",
    rejectedAsk: {
      flag: "Rejeté",
      why: "Aucune société ne porte ce numéro au répertoire Sirene. Le pied de page du même certificat indique un 3 là où le tableau porte un 8.",
      readings: [
        {
          value: "FR 72 509413276",
          note: "Trouvé : Papeteries de l’Aulne SAS",
          source: "Pied du certificat",
          fits: true,
        },
        {
          value: "FR 72 509418276",
          note: "Introuvable",
          source: "Tableau du certificat",
          fits: false,
        },
      ],
    },
    scripts: {
      "Pouvez-vous remplir la fiche fournisseur des Papeteries de l’Aulne avec ces documents ?":
        {
          sends: [
            { name: "certificate.pdf", bytes: 412000 },
            { name: "bank-letter.pdf", bytes: 158000 },
            { name: "supply-agreement.pdf", bytes: 1240000 },
          ],
          steps: [
            {
              plan: "Lecture des 3 documents",
              result: "3 documents lus",
              ms: 1800,
            },
            {
              plan: "Recherche de fiches existantes",
              result: "Fiche de 2023 trouvée",
              detail:
                "Papeteries de l’Aulne était fournisseur jusqu’au printemps 2024.",
              ms: 1400,
            },
            {
              plan: "Saisie des 36 champs",
              result: "36 champs saisis",
              ms: 1700,
            },
          ],
          text: "La fiche est remplie. 31 champs sur 36 concordent avec les documents. J’ai besoin de vous pour les cinq restants : trois ont changé depuis 2023, un numéro de téléphone est imprimé en deux versions et un diffère entre deux pièces.",
          work: { kind: "supplier" },
        },
      registered: {
        text: "Papeteries de l’Aulne est enregistré. La comptabilité doit encore valider le nouvel IBAN ; aucun virement ne partira d’ici là.",
        next: ["Passez plutôt le délai de paiement à 60 jours"],
      },
      "Passez plutôt le délai de paiement à 60 jours": {
        text: "Cela s’écarte du contrat signé, il faut donc l’accord des Papeteries de l’Aulne. J’ai préparé une demande.",
        approval: {
          request:
            "Demander un délai de 60 jours au lieu de {terms} aux Papeteries de l’Aulne ?",
          facts: [
            ["Destinataire", "Lucie Garnier"],
            ["Échéance", "60 jours au lieu de {terms}"],
            ["D’ici l’accord", "Le délai de {terms} s’applique"],
          ],
          allow: "Envoyer la demande",
          refuse: "Ne pas envoyer",
          allowed: "Demande envoyée",
          refused: "Rien n’a été envoyé",
          then: {
            steps: [
              {
                plan: "Envoi de la demande",
                result: "Demande envoyée",
                ms: 1100,
              },
            ],
            text: "La demande a été envoyée à Lucie Garnier. Je mettrai la fiche à jour dès son accord.",
          },
          instead: { text: "Entendu, on garde le délai de {terms}." },
        },
      },
    },
  },
} satisfies FurtherTexts<typeof import("../../src/supplier-texts")>;
