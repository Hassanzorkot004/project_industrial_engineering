import type { ToolContent } from '../types'

export const ilotsContent: ToolContent = {
  toolId: 'ilots',
  textOrigin: 'rédigé',

  simple:
    "La méthode des îlots de production (ou cellules flexibles) regroupe machines et pièces en familles cohérentes pour réduire les transports, les files d'attente et les changements de série. L'algorithme de King (ROC — Rank Order Clustering) permet de diagonaliser la matrice machines/pièces pour identifier automatiquement les familles technologiques.",

  keyPoints: [
    'Un îlot regroupe les machines qui travaillent ensemble pour une famille de pièces similaires.',
    "L'algorithme de King (ROC) trie itérativement lignes (machines) et colonnes (pièces) par équivalents décimaux jusqu'à faire apparaître des blocs diagonaux.",
    'Chaque bloc diagonal = un îlot de production = une cellule flexible.',
    "Bénéfices : réduction des flux inter-ateliers, réduction des en-cours, autonomie de l'équipe, meilleure polyvalence.",
    `Les pièces qui n'entrent pas dans un îlot sont appelées "pièces inter-cellules" : elles nécessitent un traitement particulier.`,
    "Le Taux d'utilisation interne d'un îlot = % des opérations réalisées à l'intérieur de la cellule sans sortir.",
  ],

  deep: [
    "La production en îlots (ou technologie de groupe) est une rupture par rapport à l'organisation fonctionnelle classique (atelier de tournage, atelier de fraisage, atelier de soudure…). Dans une organisation fonctionnelle, chaque pièce traverse plusieurs ateliers séparés, ce qui génère des transports, des attentes et des en-cours importants. Dans un îlot, toutes les machines nécessaires à une famille de pièces sont regroupées en U ou en C, permettant un flux continu et un opérateur polyvalent.",
    "L'algorithme de King (ROC) automatise la recherche des îlots optimaux. Il repose sur une matrice d'incidence binaire : 1 si la pièce utilise la machine, 0 sinon. L'algorithme attribue à chaque ligne (machine) un équivalent décimal en lisant la ligne comme un nombre binaire pondéré, trie les lignes par ordre décroissant, recalcule les équivalents décimaux des colonnes (pièces), trie les colonnes, et répète jusqu'à convergence. Les blocs de 1 qui apparaissent sur la diagonale définissent les îlots.",
    "Dans l'exemple Excel (8 machines × 10 pièces), l'algorithme converge en deux itérations et identifie trois îlots distincts. Îlot A (Cellule A) : machines M1-Scie, M4-Perceuse, M7-Soudure pour pièces P02, P08, P05, P10 (taux d'utilisation interne 66,7 %). Îlot B (Cellule B) : M2-Tour CNC, M5-Presse, M8-Peinture pour P01, P07, P04 (77,8 %). Îlot C (Cellule C) : M3-Fraiseuse, M6-Plieuse pour P03, P06, P09 (100 %). Aucune pièce inter-cellule : tous les flux sont internalisés.",
    "Le Taux d'utilisation interne est un indicateur clé de la qualité de la solution. 100 % (Îlot C) signifie que toutes les pièces de la famille font toutes leurs opérations dans l'îlot, sans sortir. 66,7 % (Îlot A) signifie que certaines pièces ont des opérations hors de l'îlot, ce qui génère encore des flux inter-cellules. L'objectif est d'atteindre des taux proches de 100 % en affinant la décomposition ou en investissant dans des équipements complémentaires.",
  ],

  objectives: [
    'Regrouper machines et familles de pièces pour minimiser les flux inter-ateliers.',
    "Réduire les en-cours, les temps de transit et les files d'attente.",
    "Favoriser la polyvalence des opérateurs et l'autonomie des cellules.",
    "Fournir une base rationnelle au réaménagement du plan d'atelier.",
  ],

  whenToUse: [
    "En phase Improve, pour restructurer l'organisation d'un atelier de production.",
    'Quand les analyses VSM et MUDA révèlent des flux inter-ateliers excessifs.',
    "Lors d'une extension ou d'un réaménagement d'atelier.",
    'Quand la variété de pièces est importante mais que des familles technologiques existent.',
  ],

  steps: [
    {
      title: "Construire la matrice d'incidence initiale",
      description: 'Lister toutes les machines en lignes et toutes les pièces en colonnes. Mettre 1 si la pièce utilise la machine, 0 sinon.',
    },
    {
      title: 'Calculer les équivalents décimaux des lignes',
      description: 'Pour chaque ligne, lire les 0/1 de gauche à droite comme un nombre binaire pondéré (2^(n-j)). Calculer la somme.',
    },
    {
      title: 'Trier les lignes par ordre décroissant',
      description: 'Réordonner les lignes (machines) du plus grand au plus petit équivalent décimal.',
    },
    {
      title: 'Calculer les équivalents décimaux des colonnes et trier',
      description: 'Faire la même opération sur les colonnes (pièces) et les trier par ordre décroissant.',
    },
    {
      title: "Répéter jusqu'à convergence",
      description: "Réitérer les tris lignes/colonnes jusqu'à ce que l'ordre ne change plus. Les blocs de 1 sur la diagonale sont les îlots.",
    },
    {
      title: 'Identifier et nommer les îlots',
      description: "Délimiter chaque bloc diagonal. Calculer le Taux d'utilisation interne et recenser les pièces inter-cellules.",
    },
    {
      title: 'Concevoir le Layout des cellules',
      description: 'Implanter chaque îlot en U ou en C pour favoriser le flux continu. Définir les postes polyvalents et les règles de fonctionnement.',
    },
  ],

  examples: [
    {
      title: 'Algorithme de King (ROC) — 8 machines × 10 pièces',
      origin: 'excel',
      sourceSheet: '2. Résultat & Îlots',
      tables: [
        {
          caption: "Matrice diagonalisée après convergence de l'algorithme",
          headers: ['Machine', 'P01', 'P07', 'P04', 'P02', 'P08', 'P05', 'P10', 'P03', 'P06', 'P09', 'Îlot'],
          rows: [
            ['M2 - Tour CNC', '1', '1', '1', '—', '—', '—', '—', '—', '—', '—', 'B'],
            ['M5 - Presse', '1', '1', '1', '—', '—', '—', '—', '—', '—', '—', 'B'],
            ['M8 - Peinture', '1', '1', '—', '—', '—', '—', '—', '—', '—', '—', 'B'],
            ['M1 - Scie', '—', '—', '—', '1', '1', '1', '1', '—', '—', '—', 'A'],
            ['M4 - Perceuse', '—', '—', '—', '1', '1', '1', '—', '—', '—', '—', 'A'],
            ['M7 - Soudure', '—', '—', '—', '1', '1', '—', '1', '—', '—', '—', 'A'],
            ['M3 - Fraiseuse', '—', '—', '—', '—', '—', '—', '—', '1', '1', '1', 'C'],
            ['M6 - Plieuse', '—', '—', '—', '—', '—', '—', '—', '1', '1', '1', 'C'],
          ],
        },
        {
          caption: 'Synthèse des îlots identifiés',
          headers: ['Îlot', 'Machines', 'Pièces', 'Taux utilisation interne', 'Pièces inter-cellules'],
          rows: [
            ['Cellule A', 'M1-Scie, M4-Perceuse, M7-Soudure', 'P02, P08, P05, P10', '66,7 %', '0'],
            ['Cellule B', 'M2-Tour CNC, M5-Presse, M8-Peinture', 'P01, P07, P04', '77,8 %', '0'],
            ['Cellule C', 'M3-Fraiseuse, M6-Plieuse', 'P03, P06, P09', '100,0 %', '0'],
          ],
        },
      ],
      note: "La Cellule C atteint 100 % d'utilisation interne : toutes ses pièces font toutes leurs opérations dans la cellule. La Cellule A (66,7 %) a encore des flux sortants à réduire. Un modèle vierge 12×15 est disponible dans l'Excel pour des analyses plus complexes.",
    },
  ],

  quiz: [
    {
      id: 'ilots-1',
      prompt: "Quel est l'avantage principal de l'organisation en îlots de production par rapport à l'organisation fonctionnelle classique ?",
      options: [
        "Elle permet d'avoir plus de machines dans un atelier",
        "Elle réduit les flux inter-ateliers, les en-cours et les temps d'attente en regroupant machines et familles de pièces",
        'Elle supprime le besoin de formation des opérateurs',
        'Elle augmente la spécialisation de chaque opérateur',
      ],
      correctIndex: 1,
      explanation: "L'organisation en îlots regroupe les machines d'une famille technologique, ce qui permet un flux continu à l'intérieur de la cellule, réduisant les transports, les en-cours et les délais par rapport à un atelier organisé par métier.",
    },
    {
      id: 'ilots-2',
      prompt: `Que représente un "1" dans la matrice d'incidence de l'algorithme de King ?`,
      options: [
        'La machine est en panne',
        'La pièce utilise cette machine dans son processus de fabrication',
        "La machine est prioritaire dans l'îlot",
        "Le coût d'utilisation de la machine est élevé",
      ],
      correctIndex: 1,
      explanation: "Dans la matrice d'incidence, 1 signifie que la pièce (colonne) utilise la machine (ligne) pour au moins une opération. 0 signifie qu'il n'y a pas d'opération entre cette pièce et cette machine.",
    },
    {
      id: 'ilots-3',
      prompt: "Dans l'exemple Excel, quel îlot atteint un taux d'utilisation interne de 100 % ?",
      options: ['Cellule A (M1, M4, M7)', 'Cellule B (M2, M5, M8)', 'Cellule C (M3, M6)', "Aucun îlot n'atteint 100 %"],
      correctIndex: 2,
      explanation: "La Cellule C (Fraiseuse + Plieuse, pièces P03/P06/P09) atteint 100 % d'utilisation interne : toutes les pièces de la famille font toutes leurs opérations dans la cellule sans flux inter-cellules.",
    },
    {
      id: 'ilots-4',
      prompt: 'Que sont les "pièces inter-cellules" dans la méthode des îlots ?',
      options: [
        'Des pièces qui ne sont fabriquées dans aucun îlot',
        'Des pièces qui nécessitent des opérations dans plusieurs îlots différents, générant des flux inter-cellules',
        'Des pièces de rechange stockées entre les cellules',
        'Des pièces de très grande taille ne pouvant pas entrer dans une cellule',
      ],
      correctIndex: 1,
      explanation: "Une pièce inter-cellule a des opérations réparties sur plusieurs îlots. Elle sort d'un îlot pour aller dans un autre, ce qui recrée des flux inter-ateliers. L'objectif est de minimiser leur nombre.",
    },
    {
      id: 'ilots-5',
      prompt: "Combien d'itérations l'algorithme de King répète-t-il ?",
      options: [
        'Exactement 5 fois, comme les 5 Pourquoi',
        "Jusqu'à convergence : tant que l'ordre des lignes ou des colonnes change, on continue",
        'Toujours 2 itérations, ni plus ni moins',
        "Autant de fois qu'il y a de machines",
      ],
      correctIndex: 1,
      explanation: "L'algorithme de King s'arrête quand ni le tri des lignes ni le tri des colonnes ne modifie plus l'ordre. Dans l'exemple Excel, il converge en deux itérations, mais des matrices plus complexes peuvent en nécessiter davantage.",
    },
  ],
}
