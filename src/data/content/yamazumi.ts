import type { ToolContent } from '../types'

export const yamazumiContent: ToolContent = {
  toolId: 'yamazumi',
  textOrigin: 'rédigé',

  simple:
    "La charte de Yamazumi est un diagramme en barres empilées qui représente la charge de chaque poste opérateur face au Takt Time. Elle distingue les temps à Valeur Ajoutée (VA), les NVA nécessaires (NVAN) et les gaspillages (NVA), et permet d'équilibrer la ligne en redistribuant ou en éliminant les tâches.",

  keyPoints: [
    "Takt Time = Temps net disponible / Demande client : c'est le rythme imposé par le marché.",
    'Chaque barre représente un poste ; sa hauteur totale = charge totale en secondes.',
    'Les segments sont colorés : VA (vert), NVAN (orange), NVA (rouge).',
    'Un poste dont la barre dépasse le Takt Time est un goulot (SURCHARGE) ; il bloque la ligne.',
    "Le Taux d'équilibrage = Somme des charges / (Nb postes × Takt Time). Cible Lean : ≥ 85 %.",
    "L'équilibrage consiste à transférer, réduire ou éliminer des tâches pour que chaque poste soit sous le Takt Time.",
  ],

  deep: [
    "Le terme « Yamazumi » vient du japonais et signifie littéralement « empiler en montagne ». C'est un outil de visualisation de l'équilibrage de ligne, directement issu du Toyota Production System. Son principe : représenter graphiquement la charge de chaque poste pour comparer instantanément tous les postes entre eux et par rapport au Takt Time.",
    "Le Takt Time est le métronome de la ligne. Il se calcule en divisant le temps net disponible par la demande client. Si un client commande 900 pièces/jour et que l'usine dispose de 27 000 secondes nettes, le Takt Time est 30 s/pièce. Tout poste dont le temps de cycle dépasse 30 s ne peut pas tenir la cadence. Dans l'exemple Excel, le Poste 2 (Sous-assemblage Mécanique) a un temps de cycle de 35 s, soit +5 s au-dessus du Takt Time : c'est le goulot de la ligne.",
    "La décomposition VA / NVAN / NVA par poste est clé. La VA transforme le produit (valeur pour le client). La NVAN est nécessaire sans transformer le produit (contrôle, réglage). La NVA est du gaspillage pur (attente, déplacement inutile, reprise). Le Yamazumi révèle que certains postes ont une forte proportion de NVA : c'est là que les actions Kaizen doivent porter avant tout.",
    "L'équilibrage de ligne est l'action qui suit. Après avoir identifié le goulot et les postes sous-chargés, on redistribue les tâches : on transfère des opérations du poste surchargé vers les postes qui ont de la marge. On peut aussi éliminer de la NVA (pour réduire la hauteur des barres) ou améliorer les temps VA (Kaizen). Le résultat visé est que toutes les barres soient proches du Takt Time, sans dépasser.",
  ],

  objectives: [
    'Visualiser la charge de chaque poste et la comparer au Takt Time.',
    'Identifier les goulots (postes > Takt Time) et les postes sous-chargés.',
    'Distinguer VA, NVAN et NVA pour prioriser les actions Kaizen.',
    'Équilibrer la ligne pour maximiser la fluidité et la productivité.',
  ],

  whenToUse: [
    'En phase Measure, pour caractériser la répartition des charges actuelles.',
    'En phase Improve, pour concevoir une ligne équilibrée après Kaizen.',
    "Lors d'un changement de cadence ou de Takt Time (nouveau volume client).",
    "Pour dimensionner le nombre d'opérateurs nécessaires sur une ligne.",
  ],

  steps: [
    {
      title: 'Calculer le Takt Time',
      description: 'Takt Time = Temps net disponible (s/jour) / Demande client (pièces/jour). Ex : 27 000 s / 900 pcs = 30 s/pièce.',
    },
    {
      title: 'Recueillir les temps standards par poste',
      description: 'Utiliser les Ts issus du chronométrage et du Relevé des Opérations. Classer chaque opération en VA, NVAN ou NVA.',
    },
    {
      title: 'Construire les barres empilées',
      description: 'Pour chaque poste, empiler les temps VA (bas), NVAN (milieu) et NVA (haut). La hauteur totale = charge du poste.',
    },
    {
      title: 'Tracer la ligne Takt Time',
      description: 'Ajouter une ligne horizontale au niveau du Takt Time. Les barres qui dépassent cette ligne sont des goulots.',
    },
    {
      title: 'Identifier les déséquilibres',
      description: 'Repérer les postes en surcharge (> Takt Time), les postes sous-chargés et la proportion de NVA par poste.',
    },
    {
      title: 'Simuler le rééquilibrage',
      description: "Transférer des tâches du poste goulot vers les postes sous-chargés. Éliminer la NVA. Recalculer le Taux d'équilibrage.",
    },
    {
      title: 'Valider et standardiser',
      description: "Vérifier que toutes les barres passent sous le Takt Time, calculer le nouveau taux d'équilibrage et mettre à jour les gammes.",
    },
  ],

  examples: [
    {
      title: 'Ligne de production — 5 postes, Takt Time 30 s',
      origin: 'excel',
      sourceSheet: 'Charte Yamazumi',
      tables: [
        {
          caption: 'Paramètres de production',
          headers: ['Paramètre', 'Valeur'],
          rows: [
            ["Temps d'ouverture / équipe", '480 min/jour'],
            ['Pauses planifiées', '30 min/jour'],
            ['Temps net disponible', '27 000 s/jour'],
            ['Demande client', '900 pcs/jour'],
            ['Takt Time', '30,0 s/pièce'],
            ['Temps de Cycle Cible (90% TT)', '27,0 s/pièce'],
          ],
        },
        {
          caption: 'Synthèse des charges par poste',
          headers: ['Poste', 'Désignation', 'VA (s)', 'NVAN (s)', 'NVA (s)', 'Total (s)', 'Statut'],
          rows: [
            ['Poste 1', 'Préparation & Approvisionnement', '18,0', '5,5', '4,5', '28,0', 'Proche Takt'],
            ['Poste 2', 'Sous-assemblage Mécanique', '22,0', '4,0', '9,0', '35,0', '⚠ GOULOT (+5 s)'],
            ['Poste 3', 'Serrage & Câblage Principal', '19,5', '9,5', '0,0', '29,0', 'Proche Takt'],
            ['Poste 4', 'Contrôle Fonctionnel & Test', '4,0', '13,5', '3,5', '21,0', 'OK – Équilibré'],
            ['Poste 5', 'Conditionnement & Étiquetage', '17,5', '6,5', '0,0', '24,0', 'OK – Équilibré'],
            ['TOTAL', 'Ligne', '81,0', '39,0', '17,0', '137,0', 'Taux : 78,3 %'],
          ],
        },
      ],
      note: "Le Poste 2 est le goulot avec 35 s > Takt Time de 30 s. Il contient 9 s de NVA (ébavurage, attente vérin) directement éliminables ou masquables. Le Taux d'équilibrage de 78,3 % est en dessous de l'objectif Lean de 85 % : un rééquilibrage s'impose.",
    },
  ],

  quiz: [
    {
      id: 'yamazumi-1',
      prompt: 'Que représente le Takt Time ?',
      options: [
        'Le temps de cycle le plus rapide de la ligne',
        'Le temps net disponible divisé par la demande client : le rythme imposé par le marché',
        'Le temps moyen de changement de série',
        'Le temps standard calculé lors du chronométrage',
      ],
      correctIndex: 1,
      explanation: "Takt Time = Temps net disponible / Demande client. C'est le rythme auquel la ligne doit produire pour satisfaire la demande. Tout poste dont le cycle dépasse le Takt Time crée un goulot.",
    },
    {
      id: 'yamazumi-2',
      prompt: "Dans l'exemple Excel, quel poste est identifié comme goulot ?",
      options: ['Poste 1 — Préparation', 'Poste 2 — Sous-assemblage Mécanique', 'Poste 4 — Contrôle Fonctionnel', 'Poste 5 — Conditionnement'],
      correctIndex: 1,
      explanation: "Le Poste 2 a un temps de cycle de 35 s, soit 5 s au-dessus du Takt Time de 30 s. Il contient 9 s de NVA (ébavurage et attente vérin) qui sont les premières cibles d'amélioration.",
    },
    {
      id: 'yamazumi-3',
      prompt: "Quelle est la cible Lean pour le Taux d'équilibrage de ligne ?",
      options: ['≥ 50 %', '≥ 70 %', '≥ 85 %', '= 100 %'],
      correctIndex: 2,
      explanation: "La cible Lean est un Taux d'équilibrage ≥ 85 %. Dans l'exemple, le taux est de 78,3 %, ce qui indique un besoin de rééquilibrage.",
    },
    {
      id: 'yamazumi-4',
      prompt: 'Dans un Yamazumi, que représente la zone NVA (gaspillage) dans une barre ?',
      options: [
        'Les opérations qui transforment le produit',
        'Les contrôles et réglages nécessaires',
        'Les activités sans valeur pour le client : attentes, déplacements inutiles, reprises',
        'Le temps de cycle machine automatique',
      ],
      correctIndex: 2,
      explanation: "La zone NVA (rouge) représente les gaspillages purs : attentes, déplacements évitables, ébavurage, reprises. Ce sont les premières cibles d'élimination Kaizen.",
    },
    {
      id: 'yamazumi-5',
      prompt: 'Que signifie « empiler » dans une charte Yamazumi ?',
      options: [
        'Superposer plusieurs équipes sur un même poste',
        'Additionner les temps VA + NVAN + NVA en barres empilées pour chaque poste',
        'Accumuler les pièces en stock tampon entre postes',
        'Additionner les Takt Times de plusieurs lignes',
      ],
      correctIndex: 1,
      explanation: 'Dans le diagramme Yamazumi, les temps VA, NVAN et NVA sont empilés verticalement dans une même barre par poste. La hauteur totale donne la charge du poste, à comparer au Takt Time.',
    },
  ],
}
