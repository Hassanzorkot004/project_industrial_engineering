import type { ToolContent } from '../types'

export const sipocContent: ToolContent = {
  toolId: 'sipoc',
  textOrigin: 'rédigé',

  simple:
    "Le SIPOC est un tableau à cinq colonnes qui donne, sur une seule page, une vue d'ensemble d'un processus : qui fournit quoi, ce qui entre, ce qui se passe, ce qui sort et qui en bénéficie.",

  keyPoints: [
    'SIPOC = Suppliers, Inputs, Process, Outputs, Customers (Fournisseurs, Entrées, Processus, Sorties, Clients).',
    'Outil de la phase Define : il cadre le périmètre du projet avant de commencer à mesurer.',
    "Le processus se décrit en quelques grandes étapes (en général de 4 à 7), jamais dans le détail.",
    'On le remplit dans cet ordre : processus, sorties, clients, puis entrées et fournisseurs.',
    "Il ne remplace pas une cartographie détaillée (logigramme, VSM).",
  ],

  deep: [
    "Le nom SIPOC vient des initiales des cinq colonnes. On le lit de gauche à droite, du fournisseur vers le client, ce qui reproduit le sens du flux. En revanche, on le construit rarement dans cet ordre : on commence par nommer le processus et ses grandes étapes, puis on précise ce qu'il livre et à qui, et on remonte enfin vers ce dont il a besoin et qui le fournit.",
    "Dans la méthode DMAIC, le SIPOC intervient en phase Define. Son rôle principal est d'aligner l'équipe sur les frontières du projet : où le processus commence, où il s'arrête, et qui est concerné. Cela évite d'élargir le sujet en cours de route et prépare les outils suivants, comme la cartographie détaillée du processus ou le choix des indicateurs à mesurer.",
    "Trois erreurs reviennent souvent : détailler chaque geste dans la colonne Processus (on perd la vue d'ensemble), oublier les clients internes (le poste suivant est aussi un client), et confondre une entrée avec un fournisseur (le fournisseur est celui qui livre, l'entrée est ce qui est livré).",
  ],

  objectives: [
    "Délimiter le périmètre du processus étudié (début et fin).",
    'Identifier les fournisseurs, les clients et ce que chacun attend ou apporte.',
    "Donner à toute l'équipe projet une même représentation du processus.",
    'Préparer les outils suivants : cartographie détaillée et choix des indicateurs.',
  ],

  whenToUse: [
    'Au lancement du projet, en phase Define, avant toute collecte de données.',
    "Quand les membres de l'équipe n'ont pas la même vision du processus.",
    'Quand les limites du sujet (début et fin du processus) sont floues.',
    'Pour présenter un processus à la direction sur une seule page.',
  ],

  steps: [
    {
      title: 'Nommer le processus',
      description: "Donner un nom clair au processus étudié et fixer son point de départ et son point d'arrivée.",
    },
    {
      title: 'Lister les grandes étapes (P)',
      description: "Décrire le processus en 4 à 7 étapes principales, formulées avec un verbe d'action. Pas de détail opérationnel.",
    },
    {
      title: 'Identifier les sorties (O)',
      description: 'Noter les produits, services ou informations que le processus livre.',
    },
    {
      title: 'Identifier les clients (C)',
      description: 'Pour chaque sortie, indiquer qui la reçoit : clients finaux, mais aussi clients internes comme le poste suivant.',
    },
    {
      title: 'Identifier les entrées (I)',
      description: 'Lister ce dont le processus a besoin pour fonctionner : matières, informations, documents, équipements.',
    },
    {
      title: 'Identifier les fournisseurs (S)',
      description: 'Pour chaque entrée, indiquer qui la fournit : fournisseurs externes ou services internes.',
    },
    {
      title: 'Relire et valider',
      description: "Vérifier la cohérence de gauche à droite et faire valider le tableau par l'équipe et les parties prenantes.",
    },
  ],

    examples: [
    {
      title: 'Fabrication de bennes, citernes, plateaux et semi-remorques',
      origin: 'excel',
      sourceSheet: 'SIPOC',
      tables: [
        {
          headers: ['S · Fournisseur', 'I · Entrées', 'P · Processus', 'O · Sorties', 'C · Clients'],
          rows: [
            ['Fournisseur des pièces mécanique', 'Cahier des charges', 'Découpages des tôles sur la ligne plasma', 'Bennes', 'Les clients (sur demandes)'],
            ['Fournisseur des tôles et profilées', 'Dossier technique', 'Cisaillement et pliage des tôles', 'Citernes', 'Les sociétés des travaux publics et construction'],
            ['Fournisseur de peintures', 'Tôles', 'Assemblage et soudure des tôles et accessoires', 'Plateaux', ''],
            ['', 'Profilée', 'Finition, sablage et peintures', 'Semiremorque', ''],
            ['', 'Pièces mécaniques', 'Contrôle de la qualité et exigence clients', '', ''],
            ['', 'Peintures', '', '', ''],
          ],
        },
      ],
      note: "Chaque colonne se lit indépendamment : les éléments d'une même ligne ne sont pas liés entre eux. Remarquez aussi que les cinq étapes du processus restent générales, sans détail de poste.",
    },
  ],

  quiz: [
    {
      id: 'sipoc-1',
      prompt: 'Que signifie SIPOC ?',
      options: [
        'Standards, Indicators, Plans, Objectives, Controls',
        'Suppliers, Inputs, Process, Outputs, Customers',
        'Sources, Information, Production, Orders, Checks',
        'Suppliers, Improvements, Projects, Operations, Costs',
      ],
      correctIndex: 1,
      explanation: 'SIPOC reprend les initiales de Suppliers, Inputs, Process, Outputs, Customers : fournisseurs, entrées, processus, sorties, clients.',
    },
    {
      id: 'sipoc-2',
      prompt: 'Dans quelle phase du DMAIC utilise-t-on principalement le SIPOC ?',
      options: ['Measure', 'Define', 'Improve', 'Control'],
      correctIndex: 1,
      explanation: "Le SIPOC sert à cadrer le périmètre du projet : c'est un outil de la phase Define, avant les mesures.",
    },
    {
      id: 'sipoc-3',
      prompt: "Combien d\'étapes décrit-on en général dans la colonne « Processus » ?",
      options: [
        "Une vingtaine d\'étapes détaillées",
        'Quatre à sept grandes étapes',
        'Une seule étape',
        "Autant d\'étapes que d\'opérateurs",
      ],
      correctIndex: 1,
      explanation: "Le SIPOC reste une vue d'ensemble : quelques grandes étapes suffisent. Le détail relève de la cartographie du processus.",
    },
    {
      id: 'sipoc-4',
      prompt: "Dans l'exemple de l'Excel, « Cahier des charges » est classé comme…",
      options: ['Un fournisseur', 'Un client', 'Une entrée', 'Une sortie'],
      correctIndex: 2,
      explanation: "Il figure dans la colonne Entrées, avec le dossier technique, les tôles ou les pièces mécaniques : ce dont le processus a besoin pour démarrer.",
    },
    {
      id: 'sipoc-5',
      prompt: "Laquelle de ces pratiques est une erreur fréquente lors de la construction d'un SIPOC ?",
      options: [
        'Identifier les clients internes',
        'Fixer le début et la fin du processus',
        "Faire relire le tableau par l'équipe",
        "Décrire chaque geste de l\'opérateur dans la colonne Processus",
      ],
      correctIndex: 3,
      explanation: "Trop détailler la colonne Processus fait perdre la vue d'ensemble, qui est justement la raison d'être du SIPOC.",
    },
  ],
}