import type { ToolContent } from '../types'

export const analyseDeroulementContent: ToolContent = {
  toolId: 'analyse-deroulement',
  textOrigin: 'rédigé',

  simple:
    "L'analyse de déroulement est un tableau qui décompose un processus étape par étape en classant chaque étape dans l'une des cinq catégories : opération, transport, contrôle, attente, stockage. Elle calcule l'efficacité (% d'opérations à valeur ajoutée) et l'efficience (temps VA / temps total) pour identifier les gaspillages.",

  keyPoints: [
    "Cinq catégories d'activités : Opération (◯), Transport (→), Contrôle (◇), Attente (▷), Stockage (▽).",
    'Seules les opérations qui transforment le produit sont à Valeur Ajoutée (VA).',
    "Efficacité = Nombre d'opérations VA / Nombre total d'étapes.",
    'Efficience = Temps VA / Temps total (Lead Time).',
    'On documente aussi la distance parcourue et la quantité/poids pour chaque étape de transport.',
    "L'outil oriente les actions vers Éliminer, Combiner, Changer de séquence ou Améliorer chaque étape (ECIA).",
  ],

  deep: [
    "L'analyse de déroulement (aussi appelée diagramme de déroulement ou flow process chart) est l'outil de décomposition fine d'un processus. Contrairement à la VSM qui donne une vue macro, l'analyse de déroulement descend au niveau de chaque geste ou déplacement. Elle est particulièrement utile pour les processus manuels ou semi-automatiques où les gaspillages de mouvement et d'attente sont nombreux.",
    "La classification en cinq catégories vient des travaux de Frank et Lillian Gilbreth au début du XXe siècle. Dans un contexte Lean, on oppose la catégorie Opération (transformation réelle du produit = VA) aux quatre autres (transport, contrôle, attente, stockage = NVA en général). Le contrôle peut être considéré NVA nécessaire (NVAN) car il n'ajoute pas de valeur mais est requis pour garantir la conformité.",
    "Dans l'exemple Excel (fabrication de bennes, lignes Plasma + Cisaillement + Pliage), on dénombre 10 opérations, 6 transports, 4 contrôles, 3 attentes et 4 stockages sur 23 étapes. Le Lead Time total est de 213,98 minutes, dont seulement 73,69 min à valeur ajoutée. L'efficacité est de 37 % (10 opérations VA / 27 étapes) et l'efficience de 34 % (73,69 / 213,98). Ces ratios très bas indiquent un fort potentiel d'amélioration.",
    "La colonne Actions (Éliminer / Combiner / Changer / Améliorer) de l'analyse de déroulement traduit directement les observations en décisions. Éliminer : supprimer une étape sans valeur (un stockage inutile). Combiner : fusionner deux transports en un seul. Changer : modifier la séquence pour éviter une attente. Améliorer : réduire la durée d'une étape VA. Ces décisions alimentent ensuite le plan d'action Improve.",
  ],

  objectives: [
    "Visualiser et classer toutes les étapes d'un processus (VA et NVA).",
    "Calculer les ratios d'efficacité et d'efficience pour quantifier les gaspillages.",
    "Mesurer les distances de déplacement et les temps d'attente.",
    "Identifier les pistes d'amélioration : éliminer, combiner, réorganiser.",
  ],

  whenToUse: [
    'En phase Measure, pour analyser en détail un processus manuel ou de manutention.',
    "Lorsque les temps d'attente et de transport semblent importants mais non quantifiés.",
    "Avant un réaménagement de poste ou d'atelier.",
    'En complément de la VSM pour zoomer sur un processus spécifique.',
  ],

  steps: [
    {
      title: 'Définir le périmètre',
      description: "Choisir le processus à analyser, fixer le début et la fin de l'observation.",
    },
    {
      title: 'Observer et décomposer',
      description: "Lister chaque étape dans l'ordre chronologique. Pour chaque étape, noter la description, le temps, la distance et la quantité si transport.",
    },
    {
      title: 'Classer chaque étape',
      description: "Cocher la colonne correspondante : Opération, Transport, Contrôle, Attente ou Stockage. Identifier si c'est VA ou NVA.",
    },
    {
      title: 'Calculer les totaux et les ratios',
      description: 'Compter les étapes par catégorie. Calculer Lead Time total, temps VA, efficacité et efficience.',
    },
    {
      title: 'Annoter les observations',
      description: 'Dans la colonne Observations, noter les causes des gaspillages identifiés (distance trop grande, absence de zone de stockage…).',
    },
    {
      title: 'Définir les actions (ECIA)',
      description: "Pour chaque étape NVA ou améliorable, cocher l'action : Éliminer, Combiner, Changer de séquence ou Améliorer.",
    },
    {
      title: "Reconstruire l'analyse état futur",
      description: "Après amélioration, refaire l'analyse pour comparer les nouveaux ratios avec l'état initial.",
    },
  ],

  examples: [
    {
      title: 'Fabrication de bennes — Lignes Plasma, Cisaillement et Pliage',
      origin: 'excel',
      sourceSheet: 'analyse déroulement',
      tables: [
        {
          caption: "Synthèse par catégorie d'activité",
          headers: ['Catégorie', 'Nb étapes', 'Temps (min)', 'VA ?'],
          rows: [
            ['Opération (transformation)', '10', '73,69', 'OUI'],
            ['Transport (déplacement)', '6', 'NC', 'NON'],
            ['Contrôle (vérification)', '4', 'NC', 'NVA nécessaire'],
            ['Attente', '3', '24,00 (est.)', 'NON'],
            ['Stockage', '4', 'NC', 'NON'],
            ['TOTAL', '27', '213,98', '—'],
          ],
        },
        {
          caption: "Exemples d'étapes et observations clés",
          headers: ['Étape', 'Description', 'Type', 'Problème / Action'],
          rows: [
            ['3', 'Déplacement chariot vers stock tôles', 'Transport', '62,9 m — Distance trop grande → Améliorer'],
            ['5', 'Mise tôle sur machine plasma', 'Opération', '0:42 min — Moyen de mise en position inefficace → Améliorer'],
            ['7', 'Programmation machine plasma', 'Opération', '32 min — Long → Combiner/Améliorer'],
            ['Attente', 'Attente disponibilité manutention', 'Attente', '12 min — Problème de disponibilité engins → Éliminer'],
            ['14', 'Déplacer pièces vers ligne pliage', 'Transport', '82,4 m — Distance importante → Améliorer implantation'],
          ],
        },
        {
          caption: 'Résultats globaux',
          headers: ['Indicateur', 'Valeur'],
          rows: [
            ['Lead Time total', '213,98 min'],
            ['Temps à Valeur Ajoutée', '73,69 min'],
            ['Efficacité (% étapes VA)', '37 %'],
            ['Efficience (tps VA / tps total)', '34 %'],
          ],
        },
      ],
      note: "Avec seulement 34 % d'efficience, les 2/3 du temps sont consacrés à des activités sans valeur ajoutée. Le principal levier est la réorganisation de l'implantation pour réduire les distances de transport et les attentes d'engins de manutention.",
    },
  ],

  quiz: [
    {
      id: 'deroul-1',
      prompt: "Quelles sont les cinq catégories d'activités d'une analyse de déroulement ?",
      options: [
        'Planification, Exécution, Contrôle, Correction, Clôture',
        'Opération, Transport, Contrôle, Attente, Stockage',
        'VA, NVA, NVAN, Gaspillage, Rebut',
        'Définir, Mesurer, Analyser, Améliorer, Contrôler',
      ],
      correctIndex: 1,
      explanation: "Les cinq catégories classiques sont : Opération (transformation), Transport (déplacement), Contrôle (vérification), Attente et Stockage. Seule l'Opération est généralement à valeur ajoutée.",
    },
    {
      id: 'deroul-2',
      prompt: "Dans l'exemple Excel, quelle est l'efficience du processus (temps VA / temps total) ?",
      options: ['37 %', '34 %', '63 %', '88 %'],
      correctIndex: 1,
      explanation: "L'efficience = 73,69 / 213,98 = 34 %. Cela signifie que les 2/3 du Lead Time sont consacrés à des activités sans valeur ajoutée.",
    },
    {
      id: 'deroul-3',
      prompt: `Que signifie l'action "Éliminer" dans le cadre d'une analyse de déroulement ?`,
      options: [
        "Réduire le temps d'une opération à valeur ajoutée",
        'Supprimer complètement une étape sans valeur ajoutée',
        'Fusionner deux étapes successives en une seule',
        "Changer l'ordre de deux étapes pour améliorer le flux",
      ],
      correctIndex: 1,
      explanation: "Éliminer = supprimer une étape inutile (un stockage tampon, une attente évitable). C'est l'action la plus efficace car elle réduit à la fois le temps et le Lead Time.",
    },
    {
      id: 'deroul-4',
      prompt: 'Quelle est la différence entre efficacité et efficience dans cet outil ?',
      options: [
        'Aucune différence, ce sont deux mots pour la même mesure',
        "Efficacité = % d'étapes VA ; Efficience = tps VA / tps total",
        'Efficacité = tps VA / tps total ; Efficience = % étapes VA',
        'Efficacité mesure la qualité, efficience mesure la vitesse',
      ],
      correctIndex: 1,
      explanation: "Efficacité = proportion d'étapes à VA (ici 37 %). Efficience = proportion du temps passé à VA (ici 34 %). Les deux peuvent diverger selon la durée des étapes.",
    },
    {
      id: 'deroul-5',
      prompt: "Quel problème majeur est identifié dans l'analyse de déroulement de la fabrication de bennes ?",
      options: [
        'Un taux de rebuts élevé sur la ligne plasma',
        "Des distances de déplacement trop importantes (>60 m) et des attentes d'engins de manutention",
        "Un manque d'opérateurs sur la ligne de pliage",
        'Une programmation machine trop rapide',
      ],
      correctIndex: 1,
      explanation: "L'analyse identifie notamment 62,9 m pour importer la MP et 82,4 m pour déplacer les pièces vers la ligne de pliage, ainsi qu'une attente de 12 min due au manque de disponibilité des engins de manutention.",
    },
  ],
}
