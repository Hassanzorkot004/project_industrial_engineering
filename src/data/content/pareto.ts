import type { ToolContent } from '../types'

export const paretoContent: ToolContent = {
  toolId: 'pareto',
  textOrigin: 'rédigé',

  simple:
    "Le diagramme de Pareto est un histogramme qui classe les causes ou défauts par ordre décroissant de fréquence ou de coût, avec une courbe cumulée superposée. Il permet d'identifier rapidement les quelques causes qui expliquent l'essentiel des problèmes (règle des 80/20).",

  keyPoints: [
    'Règle 80/20 : environ 20 % des causes génèrent 80 % des effets.',
    'On peut pondérer les anomalies sur plusieurs critères (nombre, temps, coût) avant de tracer le Pareto final.',
    'La zone ABC (A = causes prioritaires, B = secondaires, C = négligeables) oriente les actions.',
    "Un Pareto multicritère (comme dans l'Excel) calcule une note globale par pondération pour hiérarchiser les anomalies.",
    "C'est un outil de la phase Measure/Analyze : il ne cherche pas les causes, il priorise où chercher.",
  ],

  deep: [
    "Le diagramme de Pareto doit son nom à l'économiste Vilfredo Pareto, qui observa au XIXe siècle que 80 % des richesses étaient détenues par 20 % de la population. Dans l'industrie, le même déséquilibre s'applique aux défauts, pannes ou réclamations : quelques types concentrent la majorité des pertes. Traiter d'abord ces quelques causes majeures est bien plus efficace que de tout traiter simultanément.",
    "La construction classique : on recense toutes les anomalies (ou catégories), on comptabilise leur fréquence ou leur coût, on les trie par ordre décroissant, on calcule les pourcentages cumulés et on trace l'histogramme avec la courbe cumulée. La droite horizontale à 80 % sépare les causes A (prioritaires) des autres.",
    "L'Excel propose un Pareto multicritère : chaque anomalie reçoit des coefficients selon le nombre de pièces touchées, le temps perdu et le temps moyen par incident. Ces trois critères sont pondérés (coefficients 2, 3, 1 dans l'exemple), et chaque anomalie reçoit une note de 1 à 10 sur chaque critère. La note globale = somme des (note × coefficient), ce qui aboutit à un classement plus équitable que la fréquence seule.",
    "Un Pareto sert aussi à évaluer l'efficacité d'une action : on compare le Pareto avant et après amélioration. Si la cause A a bien été traitée, sa barre doit diminuer significativement sur le second diagramme.",
  ],

  objectives: [
    "Prioriser les causes ou défauts sur lesquels concentrer les efforts d'amélioration.",
    'Visualiser graphiquement la répartition des problèmes pour faciliter la décision.',
    'Éviter de disperser les ressources sur des causes mineures.',
    "Mesurer l'impact d'une action corrective (comparaison avant/après).",
  ],

  whenToUse: [
    "En phase Measure, pour hiérarchiser les types de défauts ou d'arrêts.",
    'En phase Analyze, pour identifier les causes racines les plus fréquentes.',
    "Lors d'un chantier SMED pour prioriser les opérations de changement les plus longues.",
    "Pour orienter un plan d'action maintenance (pannes les plus coûteuses).",
  ],

  steps: [
    {
      title: 'Collecter les données',
      description: "Recenser toutes les catégories d'anomalies (types de défauts, codes arrêt…) et mesurer leur occurrence, durée ou coût sur une période significative.",
    },
    {
      title: 'Choisir le critère de tri',
      description: 'Fréquence, temps perdu ou coût ? Un seul critère pour un Pareto simple ; plusieurs pour un Pareto multicritère pondéré.',
    },
    {
      title: 'Trier par ordre décroissant',
      description: 'Classer les catégories de la plus importante à la moins importante selon le critère choisi.',
    },
    {
      title: 'Calculer les pourcentages cumulés',
      description: 'Ajouter progressivement chaque part au total pour obtenir la courbe cumulée de 0 à 100 %.',
    },
    {
      title: 'Tracer le diagramme',
      description: 'Histogramme décroissant + courbe cumulée. Tracer la droite horizontale à 80 % pour identifier la zone A.',
    },
    {
      title: 'Interpréter et décider',
      description: "Les causes à gauche de l'intersection avec 80 % sont prioritaires. Lancer les analyses de causes sur ces éléments uniquement.",
    },
  ],

  examples: [
    {
      title: 'Pareto multicritère — Anomalies produits (codes T100 à T170)',
      origin: 'excel',
      sourceSheet: 'PARETO III',
      tables: [
        {
          caption: 'Données brutes et calcul des notes (coefficients : Nombre×2, Temps×3, Temps moyen×1)',
          headers: ['Code', 'Nbre pièces', 'Temps (min)', 'Tps moyen', 'Note Nombre', 'Note Temps', 'Note Tps moy.', 'Score global', 'Rang'],
          rows: [
            ['T100', '15', '2 513', '167,5', '9', '10', '9', '57', '1'],
            ['T103', '31', '2 320', '74,8', '10', '9', '5', '52', '2'],
            ['T105', '12', '1 950', '162,5', '7', '8', '8', '46', '3'],
            ['T108', '10', '1 010', '101', '6', '7', '7', '40', '4'],
            ['T107', '14', '595', '42,5', '8', '6', '3', '37', '5'],
            ['T101', '1', '180', '180', '3', '5', '10', '31', '6'],
            ['T170', '3', '95', '31,7', '5', '4', '2', '24', '7'],
            ['T102', '2', '90', '45', '4', '3', '4', '21', '8'],
            ['T150', '1', '90', '90', '2', '2', '6', '16', '9'],
            ['T130', '0', '0', '0', '1', '1', '1', '6', '10'],
          ],
        },
      ],
      note: 'T100 et T103 concentrent les deux premières priorités malgré des profils différents : T100 a le temps total le plus élevé, T103 a la fréquence la plus haute. La pondération multicritère évite de favoriser un seul indicateur.',
    },
  ],

  quiz: [
    {
      id: 'pareto-1',
      prompt: 'Que signifie la règle des 80/20 dans un contexte industriel ?',
      options: [
        '80 % des opérateurs génèrent 20 % de la production',
        'Environ 20 % des causes produisent 80 % des effets négatifs',
        '80 % du temps est consacré à 20 % des tâches à valeur ajoutée',
        'Il faut résoudre 20 % des problèmes pour atteindre 80 % de qualité',
      ],
      correctIndex: 1,
      explanation: "La règle 80/20 (principe de Pareto) stipule qu'environ 20 % des causes génèrent 80 % des problèmes. Cela oriente les actions vers les quelques causes les plus impactantes.",
    },
    {
      id: 'pareto-2',
      prompt: "Dans quel sens sont classées les barres d'un diagramme de Pareto ?",
      options: [
        'Par ordre alphabétique',
        'Par ordre croissant (la plus petite à gauche)',
        'Par ordre décroissant (la plus grande à gauche)',
        "Dans l'ordre chronologique d'apparition",
      ],
      correctIndex: 2,
      explanation: 'Les barres sont classées de la plus grande à la plus petite (gauche vers droite), ce qui permet de voir immédiatement les causes majeures.',
    },
    {
      id: 'pareto-3',
      prompt: "Dans le Pareto multicritère de l'Excel, quel code anomalie est classé en 1ère priorité ?",
      options: ['T103 (fréquence la plus haute)', 'T100 (temps total le plus élevé)', 'T130 (aucune pièce touchée)', 'T101'],
      correctIndex: 1,
      explanation: 'T100 obtient le score global le plus élevé (57 points) grâce à son temps total très élevé (2 513 min) et son temps moyen par incident important (167,5 min).',
    },
    {
      id: 'pareto-4',
      prompt: 'Dans quelle(s) phase(s) du DMAIC utilise-t-on le Pareto ?',
      options: [
        'Uniquement en Define',
        'En Measure et Analyze',
        'Uniquement en Control',
        'En Improve et Control uniquement',
      ],
      correctIndex: 1,
      explanation: 'Le Pareto sert principalement en Measure (hiérarchiser les défauts mesurés) et en Analyze (orienter la recherche de causes racines).',
    },
    {
      id: 'pareto-5',
      prompt: "Pourquoi utiliser un Pareto multicritère plutôt qu'un Pareto simple par fréquence ?",
      options: [
        'Pour rendre le graphique plus coloré',
        'Pour intégrer plusieurs dimensions (coût, temps, fréquence) et obtenir un classement plus équitable',
        'Parce que la fréquence seule suffit toujours',
        'Pour respecter la norme ISO 9001',
      ],
      correctIndex: 1,
      explanation: "Un défaut rare mais très coûteux peut être plus prioritaire qu'un défaut fréquent mais bénin. La pondération multicritère intègre ces différentes dimensions.",
    },
  ],
}
