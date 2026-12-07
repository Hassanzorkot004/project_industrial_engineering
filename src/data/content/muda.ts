import type { ToolContent } from '../types'

export const mudaContent: ToolContent = {
  toolId: 'muda',
  textOrigin: 'rédigé',

  simple:
    "MUDA est le terme japonais pour « gaspillage ». Dans le Lean Manufacturing, il désigne toute activité qui consomme des ressources sans créer de valeur pour le client. On distingue huit familles de MUDA, identifiées lors d'une observation terrain, puis traitées par des actions correctives ciblées.",

  keyPoints: [
    "Les 8 MUDA : Surproduction, Surstock, Surprocessing (sur-qualité), Transport, Déplacement, Temps d'attente, Erreurs/Défauts, Compétences non utilisées.",
    'La Surproduction est considérée le pire des MUDA car elle génère tous les autres (stock, transport, attente).',
    'Chaque MUDA est évalué sur deux axes : Importance (1–3) et Urgence (1–3).',
    "Pour chaque gaspillage, on identifie la cause racine probable et une solution d'action.",
    "L'outil se remplit lors d'une observation terrain (Gemba Walk) sur la ligne ou dans l'atelier.",
    'Difficulté de mise en œuvre (Facile / Moyen / Difficile) oriente la priorisation des actions.',
  ],

  deep: [
    "Le concept de MUDA est au cœur du Toyota Production System (TPS). Taiichi Ohno, père du TPS, a identifié sept familles de gaspillages auxquelles on a ajouté une huitième (compétences non utilisées) dans les versions occidentales du Lean. L'objectif n'est pas d'éliminer 100 % des NVA — certaines sont nécessaires — mais d'éliminer toutes celles qui n'apportent aucune valeur même indirecte.",
    "La Surproduction produit plus que ce que le client demande ou avant qu'il en ait besoin. Elle est dangereuse parce qu'elle masque tous les autres problèmes : les pièces en excès remplissent les allées (transport), mobilisent du capital (stock), peuvent se détériorer (qualité) et cachent les déséquilibres de ligne (attente). C'est pourquoi le Lean prescrit de produire juste ce qu'il faut, au bon moment, en flux tiré.",
    "Dans l'exemple Excel (fabrication de bennes), la grille MUDA liste 14 gaspillages observés sur la ligne de débitage et le poste plasma. Parmi eux : manutention longue de la MP (transport), manque d'ordonnancement des pièces (surprocessing), temps perdu à chercher les plans (déplacement), déchets de tôles réutilisables jetés (surprocessing), attente d'outils de manutention (attente). Chaque observation est accompagnée d'une cause racine et d'une solution.",
    "La grille MUDA débouche directement sur un plan d'action Improve. Les gaspillages de priorité 1 et urgence 1 (combinés avec une difficulté Facile) sont traités en premier. Les actions typiques sont : réorganisation de la logistique (rapprocher le stock MP), création de supports identifiables pour les pièces semi-finies, préparation de dossiers techniques pour les pièces standards, élaboration d'un programme de découpage.",
  ],

  objectives: [
    'Identifier et classer tous les gaspillages présents dans un processus.',
    'Prioriser les gaspillages selon leur importance et leur urgence.',
    'Déterminer les causes racines et les solutions pour chaque MUDA.',
    "Alimenter le plan d'action Improve avec des cibles concrètes.",
  ],

  whenToUse: [
    'En phase Analyze, après la cartographie VSM, pour détailler chaque source de gaspillage.',
    "Lors d'un Gemba Walk (observation terrain) sur une ligne ou dans un atelier.",
    'En phase Improve, pour prioriser les chantiers Kaizen.',
    "Dans le cadre d'un audit Lean périodique.",
  ],

  steps: [
    {
      title: "Préparer l'observation (Gemba Walk)",
      description: "Définir le secteur et le processus à observer. Constituer l'équipe d'observation (méthodes, production, qualité).",
    },
    {
      title: 'Observer et décrire chaque gaspillage',
      description: 'Pour chaque étape du processus, noter les gaspillages observés avec une description précise de ce qui se passe.',
    },
    {
      title: 'Classer dans les 8 familles MUDA',
      description: 'Cocher la ou les familles concernées : Surproduction, Surstock, Surprocessing, Transport, Déplacement, Attente, Défauts, Compétences.',
    },
    {
      title: 'Évaluer Importance et Urgence',
      description: 'Attribuer une note de 1 (faible) à 3 (élevé) sur chaque axe. Les gaspillages notés 3/3 sont traités en priorité.',
    },
    {
      title: 'Identifier la cause racine probable',
      description: 'Pour chaque MUDA, se demander pourquoi il existe. Identifier la cause organisationnelle, technique ou de flux.',
    },
    {
      title: 'Proposer une solution',
      description: 'Formuler une action corrective ou préventive concrète, avec une estimation de la difficulté de mise en œuvre.',
    },
    {
      title: "Formaliser le plan d'action",
      description: "Désigner un responsable, fixer une date et suivre l'avancement de chaque action lors des revues de projet.",
    },
  ],

  examples: [
    {
      title: 'Grille MUDA — Ligne de débitage et poste plasma (fabrication de bennes)',
      origin: 'excel',
      sourceSheet: 'MUDA',
      tables: [
        {
          caption: 'Extrait des gaspillages observés (secteur : Industries mécaniques)',
          headers: ['Étape', 'Description du gaspillage', 'Famille MUDA', 'Cause probable', 'Solution proposée'],
          rows: [
            ['Ligne Débitage', 'Manutention MP vers les postes trop longue', 'Transport', 'Zone de stockage MP éloignée de la ligne', 'Prévoir zone de stockage plus proche avec solutions de manutention facilitée'],
            ['Poste Plasma', "Manque d'ordonnancement des pièces", 'Surprocessing', 'Absence de base de données des modèles', 'Préparer dossiers techniques pour chaque modèle standard'],
            ['Ligne Débitage', 'Temps perdu à chercher les plans', 'Déplacement', "Pas de zone d'affichage des plans au poste", "Prévoir supports d'affichage des plans au poste"],
            ['Ligne Débitage', "Attente d'outil de manutention entre machines", 'Attente', 'Non-disponibilité des outils de manutention', 'Préparer chariots dédiés à la circulation inter-machines'],
            ['Poste Plasma', "Stock de pièces finies d'anciens OF", 'Surstock', 'Manque de programme de découpage', 'Élaborer un programme de découpage et de pliage'],
            ['Ligne Débitage', 'Déformation des tôles stockées par terre', 'Défauts', "Paquets stockés à l'extérieur ou par terre", 'Fabriquer des supports de tôles superposés'],
            ['Ligne Débitage', "Arrêts de travail par manque d'alimentation", 'Attente', 'Manque de stock tampon entre sections', 'Avoir un minimum de stock entre les sections'],
          ],
        },
      ],
      note: "La grille révèle que les gaspillages dominants sont le Transport et l'Attente, tous deux liés à une mauvaise organisation spatiale et logistique de l'atelier. La solution principale est une réimplantation (Layout) qui rapproche les zones de stockage des lignes de production.",
    },
  ],

  quiz: [
    {
      id: 'muda-1',
      prompt: 'Combien de familles de MUDA distingue-t-on dans le Lean Manufacturing occidental ?',
      options: ['5', '7', '8', '10'],
      correctIndex: 2,
      explanation: 'On distingue 8 familles : Surproduction, Surstock, Surprocessing, Transport, Déplacement, Attente, Défauts/Erreurs, et Compétences non utilisées (ajoutée par les adaptations occidentales du TPS).',
    },
    {
      id: 'muda-2',
      prompt: 'Pourquoi la Surproduction est-elle considérée comme le pire des MUDA ?',
      options: [
        "Parce qu'elle est la plus facile à identifier",
        "Parce qu'elle génère tous les autres gaspillages : stock, transport, attente, risques qualité",
        "Parce qu'elle augmente directement le taux de défauts",
        "Parce qu'elle est la seule à impacter le client final",
      ],
      correctIndex: 1,
      explanation: "Produire en excès crée du stock (MUDA 2), qui nécessite du transport (MUDA 4), génère de l'attente (MUDA 6) et peut cacher des défauts (MUDA 7). Elle amplifie tous les autres gaspillages.",
    },
    {
      id: 'muda-3',
      prompt: "Dans l'exemple Excel, quel est le gaspillage principal identifié sur la ligne de débitage ?",
      options: [
        'Un taux de rebuts élevé sur les tôles découpées',
        "Des déplacements et transports excessifs dus à l'éloignement du stockage MP et au manque d'outils de manutention",
        'Une surproduction de bennes non commandées',
        "Un manque d'opérateurs qualifiés sur la ligne plasma",
      ],
      correctIndex: 1,
      explanation: "La grille MUDA identifie principalement des gaspillages de Transport (zone MP éloignée) et d'Attente (non-disponibilité des outils de manutention). La solution principale est une réimplantation de l'atelier.",
    },
    {
      id: 'muda-4',
      prompt: 'Que signifie "Surprocessing" (sur-qualité) comme type de MUDA ?',
      options: [
        'Produire plus de pièces que la demande',
        'Faire subir au produit plus de traitements ou de contrôles que ce que le client exige réellement',
        'Stocker plus de matière première que nécessaire',
        'Faire attendre un opérateur pendant un cycle machine',
      ],
      correctIndex: 1,
      explanation: "Le Surprocessing consiste à effectuer plus d'opérations que nécessaire : un polissage inutile, un contrôle redondant, une documentation excessive. C'est dépenser des ressources pour une valeur que le client ne demande pas.",
    },
    {
      id: 'muda-5',
      prompt: 'Comment prioriser les MUDA à traiter en premier dans la grille Excel ?',
      options: [
        'Commencer par les MUDA les plus difficiles à résoudre',
        "Traiter d'abord les MUDA avec Importance = 3 et Urgence = 3, et de préférence de difficulté Facile",
        "Traiter tous les MUDA dans l'ordre où ils apparaissent dans la grille",
        'Commencer par les MUDA liés à la Qualité uniquement',
      ],
      correctIndex: 1,
      explanation: 'La grille évalue chaque MUDA sur Importance (1–3) et Urgence (1–3). Les combinaisons 3/3 sont prioritaires. Parmi elles, on commence par les actions de difficulté Facile pour des gains rapides (Quick Wins).',
    },
  ],
}
