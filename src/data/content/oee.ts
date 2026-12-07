import type { ToolContent } from '../types'

export const oeeContent: ToolContent = {
  toolId: 'oee',
  textOrigin: 'rédigé',

  simple:
    "L'OEE (Overall Equipment Effectiveness), ou TRS (Taux de Rendement Synthétique), mesure l'efficacité globale d'un équipement en combinant trois facteurs : la disponibilité, la performance et la qualité. Un OEE de 100 % signifie que la machine produit en continu, à vitesse nominale, sans défaut.",

  keyPoints: [
    'OEE = Disponibilité × Performance × Qualité.',
    'Disponibilité = Temps de travail disponible / Temps de travail effectif (hors arrêts non planifiés).',
    'Performance = Quantité produite / (Cadence idéale × Temps disponible).',
    'Qualité = Pièces conformes / Pièces produites totales.',
    "L'OEE de référence mondiale (classe mondiale) est ≥ 85 %.",
    "Les six grandes pertes (pannes, réglages, micro-arrêts, sous-vitesse, rebuts, démarrages) sont les causes d'écart par rapport à 100 %.",
  ],

  deep: [
    "L'OEE a été introduit par Seiichi Nakajima dans les années 1970 dans le cadre de la TPM (Total Productive Maintenance). C'est l'indicateur de référence pour mesurer l'utilisation réelle d'un équipement. Il est calculé par équipe ou par jour, et son suivi dans le temps révèle les tendances de dégradation.",
    "Les trois composantes mesurent des pertes distinctes. La Disponibilité capture les arrêts non planifiés (pannes, réglages). La Performance capture les micro-arrêts et la sous-vitesse (l'équipement tourne mais pas à sa cadence nominale). La Qualité capture les rebuts et les retouches. Ces trois taux sont multiplicatifs : si chacun est à 95 %, l'OEE tombe à 86 %. Si l'un descend à 80 %, l'OEE chute à 72 %.",
    "Dans l'exemple Excel (ligne Fabrication TA), les calculs s'appuient sur les données suivantes : 576 min/équipe × 3 équipes = 1 728 min de présence, desquelles on retranche les pauses (30 min/équipe) et les arrêts non planifiés (20 min/équipe). On obtient un Temps disponible de 1 578 min. Sur ce temps, 487 pièces sont produites (dont 5 refusées) à une cadence idéale de 60 pièces/heure. Cela donne Disponibilité = 96,3 %, Performance = 92,6 %, Qualité = 99,0 %, OEE = 88,3 %.",
    "Un OEE de 88,3 % est supérieur au seuil classe mondiale (85 %), mais l'analyse par composante montre que c'est la Performance (92,6 %) qui tire l'OEE vers le bas : il y a des micro-arrêts ou de la sous-vitesse à investiguer. La Disponibilité à 96,3 % est excellente ; la Qualité à 99,0 % est très bonne mais légèrement en dessous du standard 99,9 %.",
  ],

  objectives: [
    "Mesurer l'efficacité globale d'un équipement de production.",
    "Identifier quelle composante (disponibilité, performance ou qualité) dégrade l'OEE.",
    'Fournir une base de comparaison avant/après amélioration.',
    'Prioriser les interventions de maintenance et les chantiers Lean.',
  ],

  whenToUse: [
    "En phase Measure, pour caractériser l'état actuel d'un équipement ou d'une ligne.",
    'En suivi quotidien ou hebdomadaire pour détecter les dérives.',
    'Avant un chantier TPM ou SMED pour établir la baseline.',
    "Pour justifier un investissement en comparant l'OEE actuel et l'OEE cible.",
  ],

  steps: [
    {
      title: 'Définir les paramètres de base',
      description: "Saisir le temps de présence par équipe, le nombre d'équipes, les pauses planifiées et la cadence idéale de l'équipement.",
    },
    {
      title: 'Relever les arrêts non planifiés',
      description: 'Total des arrêts non planifiés par équipe (pannes, réglages non planifiés, attentes matière…).',
    },
    {
      title: 'Compter les pièces produites et refusées',
      description: 'Nombre total de pièces produites par équipe et nombre de pièces non conformes (rebuts + retouches).',
    },
    {
      title: 'Calculer le Temps effectif et le Temps disponible',
      description: 'Temps effectif = (Présence – Pauses) × Nb équipes. Temps disponible = Temps effectif – Arrêts non planifiés × Nb équipes.',
    },
    {
      title: 'Calculer les trois taux',
      description: 'Disponibilité = Temps disponible / Temps effectif. Performance = Pièces produites / (Cadence idéale × Temps disponible). Qualité = Pièces conformes / Pièces produites.',
    },
    {
      title: "Calculer l'OEE et interpréter",
      description: 'OEE = Disponibilité × Performance × Qualité. Comparer à la cible (≥ 85 %) et identifier la composante la plus dégradée.',
    },
  ],

  examples: [
    {
      title: 'Ligne Fabrication TA — Calcul OEE sur 3 équipes',
      origin: 'excel',
      sourceSheet: 'OEE',
      tables: [
        {
          caption: 'Données de base',
          headers: ['Paramètre', 'Valeur', 'Variable'],
          rows: [
            ['Temps de présence / équipe', '576 min', 'a'],
            ["Nombre d'équipes", '3', 'b'],
            ['Pauses déjeuner / équipe', '30 min × 1 = 30 min', 'd'],
            ['Arrêts non planifiés / équipe', '20 min', 'e'],
            ['Cadence idéale', '60 pièces/heure = 1 pièce/min', 'f'],
            ['Pièces produites / équipe', '487', 'g'],
            ['Pièces refusées / équipe', '5', 'h'],
          ],
        },
        {
          caption: 'Résultats calculés',
          headers: ['Indicateur', 'Valeur calculée', 'Cible classe mondiale'],
          rows: [
            ['Temps effectif', '1 638 min', '—'],
            ['Temps disponible', '1 578 min', '—'],
            ['Pièces conformes', '482 pièces', '—'],
            ['Disponibilité', '96,3 %', '≥ 90,0 %'],
            ['Performance', '92,6 %', '≥ 95,0 %'],
            ['Qualité', '99,0 %', '≥ 99,9 %'],
            ['OEE Global', '88,3 %', '≥ 85,4 %'],
          ],
        },
      ],
      note: "L'OEE de 88,3 % dépasse le seuil classe mondiale. La composante à surveiller est la Performance (92,6 % vs cible 95 %), signe de micro-arrêts ou de sous-vitesse à investiguer. La Qualité (99,0 % vs 99,9 %) représente aussi un axe d'amélioration mineur.",
    },
  ],

  quiz: [
    {
      id: 'oee-1',
      prompt: "Quelle est la formule de l'OEE ?",
      options: [
        'OEE = Disponibilité + Performance + Qualité',
        'OEE = Disponibilité × Performance × Qualité',
        'OEE = (Pièces conformes / Pièces produites) × 100',
        'OEE = Temps utile / Temps de présence',
      ],
      correctIndex: 1,
      explanation: "OEE = Disponibilité × Performance × Qualité. Les trois taux sont multiplicatifs, ce qui rend l'indicateur très sensible à toute dégradation d'une des composantes.",
    },
    {
      id: 'oee-2',
      prompt: 'Quel est le seuil OEE communément reconnu comme « classe mondiale » ?',
      options: ['≥ 60 %', '≥ 75 %', '≥ 85 %', '= 100 %'],
      correctIndex: 2,
      explanation: "Un OEE ≥ 85 % est considéré comme « classe mondiale ». En dessous de 65 %, l'équipement est généralement considéré peu performant.",
    },
    {
      id: 'oee-3',
      prompt: "Dans l'exemple Excel, quelle composante est la plus dégradée par rapport à sa cible ?",
      options: ['Disponibilité (96,3 % vs 90 %)', 'Performance (92,6 % vs 95 %)', 'Qualité (99,0 % vs 99,9 %)', "Toutes sont à l'objectif"],
      correctIndex: 1,
      explanation: 'La Performance est à 92,6 % pour une cible de 95 %, soit un écart de 2,4 points. Cela traduit des micro-arrêts ou une sous-vitesse de la ligne.',
    },
    {
      id: 'oee-4',
      prompt: "Que mesure la composante « Performance » de l'OEE ?",
      options: [
        'Le taux de pièces conformes produites',
        'La capacité de la machine à tourner sans tomber en panne',
        'La capacité de la machine à produire à sa cadence nominale (micro-arrêts et sous-vitesse)',
        "Le nombre d'équipes travaillant sur la machine",
      ],
      correctIndex: 2,
      explanation: 'La Performance = Quantité produite / (Cadence idéale × Temps disponible). Elle capture les micro-arrêts et la sous-vitesse : la machine tourne, mais pas à son rythme théorique.',
    },
    {
      id: 'oee-5',
      prompt: 'Quelle est la différence entre Temps effectif et Temps disponible dans le calcul OEE ?',
      options: [
        'Aucune différence, ce sont les mêmes',
        'Le Temps disponible = Temps effectif – arrêts non planifiés',
        'Le Temps effectif = Temps disponible – pauses planifiées',
        'Le Temps effectif inclut les pauses, le Temps disponible les exclut',
      ],
      correctIndex: 1,
      explanation: "Temps effectif = Présence – pauses planifiées. Temps disponible = Temps effectif – arrêts non planifiés. C'est ce dernier qui sert au calcul de Disponibilité.",
    },
  ],
}
