import type { ToolContent } from '../types'

export const smedContent: ToolContent = {
  toolId: 'smed',
  textOrigin: 'rédigé',

  simple:
    "Le SMED (Single Minute Exchange of Die) est une méthode de réduction du temps de changement de série. Elle consiste à distinguer les opérations internes (machine arrêtée) des opérations externes (machine en marche), puis à convertir les internes en externes et à optimiser chaque opération pour atteindre des changements en moins de 10 minutes.",

  keyPoints: [
    "SMED = Single Minute Exchange of Die : changement d'outil/moule en moins de 10 minutes (single digit).",
    'Opération interne : réalisée machine arrêtée. Opération externe : réalisable machine en marche.',
    'Étape 1 : Séparer les internes des externes. Étape 2 : Convertir les internes en externes. Étape 3 : Optimiser toutes les opérations.',
    "Un Pareto des temps de changement identifie les 20 % d'opérations qui représentent 80 % du temps.",
    'La synchronisation (opérations en parallèle) est un levier majeur de réduction.',
    'Un chantier SMED réduit typiquement le temps de changement de 50 % à 80 %.',
  ],

  deep: [
    "Le SMED a été développé par Shigeo Shingo chez Toyota dans les années 1950-1970. L'objectif initial était de réduire le temps de changement de matrices de presses de plusieurs heures à moins de 10 minutes. La méthode a depuis été appliquée à tout type de changement de série : moule d'injection, reconfiguration de ligne, changement d'outil CNC, preparation de batch pharmaceutique.",
    "La distinction interne/externe est l'acte fondateur du SMED. Avant d'optimiser quoi que ce soit, on classe chaque opération : peut-elle être réalisée pendant que la machine produit encore ? (externe) ou nécessite-t-elle l'arrêt de la machine ? (interne). Dans la pratique, beaucoup d'opérations classées 'internes' ne le sont que par habitude : préparer les outils, amener le prochain moule, préchauffer les matériaux sont des opérations parfaitement réalisables en externe.",
    "Dans l'exemple Excel (chantier SMED sur une presse à injection ARBURG, changement de moule), l'analyse révèle un temps total de changement de 33:90 min (démontage 13:55 + montage 18:41 + réglage 11:06). Le Pareto des 25 opérations montre que les 12 premières (Bridage/Débridage des parties mobile et fixe, circuit refroidissement, réglage machine) représentent 80 % du temps total. Les actions définies : pistolet pneumatique remplaçant la clé à cliquet (réduction de 95 % du temps de bridage), système de bridage rapide, poche porte-outils, synchronisation des opérations.",
    "Les résultats obtenus après le chantier sont significatifs. Démontage : 13:55 → 4:05 (−60 %). Montage : 18:41 → 11:17 (−45 %). Réglage : 11:06 → 1:06 (−98 %). Temps total : 33:90 → 7:03 (−50 % environ). Ces gains permettent de réduire les tailles de lots, d'augmenter la flexibilité de production et de rapprocher la production de la demande réelle.",
  ],

  objectives: [
    'Réduire le temps de changement de série pour augmenter la flexibilité de la ligne.',
    "Augmenter la disponibilité des équipements (amélioration de l'OEE).",
    'Permettre des lots plus petits et une production plus proche de la demande réelle.',
    'Réduire les stocks de produits finis liés aux grandes tailles de lots.',
  ],

  whenToUse: [
    'En phase Improve, quand les temps de changement de série sont un facteur limitant de la flexibilité.',
    "Quand l'OEE révèle que les changements de série représentent une part significative du temps d'arrêt.",
    "Lorsqu'on souhaite réduire les tailles de lots pour approcher le Juste-à-Temps.",
    "Avant l'introduction d'une nouvelle référence ou d'un nouveau moule/outil.",
  ],

  steps: [
    {
      title: 'Préparer et filmer le changement',
      description: 'Enregistrer en vidéo un changement de série réel. Lister toutes les opérations avec leur durée.',
    },
    {
      title: 'Analyser le déroulement',
      description: 'Construire le tableau de déroulement du changement avec n°, description et durée de chaque opération.',
    },
    {
      title: 'Faire le Pareto des temps',
      description: "Classer les opérations par durée décroissante. Identifier les 20 % d'opérations qui représentent 80 % du temps.",
    },
    {
      title: 'Classer en Interne / Externe',
      description: "Pour chaque opération, déterminer si elle nécessite l'arrêt machine (Interne) ou peut être réalisée machine en marche (Externe).",
    },
    {
      title: 'Convertir les Internes en Externes',
      description: 'Identifier les opérations internes réalisables en externe (préparation, préchauffage, pré-assemblage). Les planifier en cours de production.',
    },
    {
      title: 'Optimiser les opérations restantes',
      description: 'Pour les opérations internes incompressibles : simplifier (visserie rapide, détrompeurs), synchroniser (deux opérateurs en parallèle), standardiser.',
    },
    {
      title: 'Évaluer les gains, standardiser et généraliser',
      description: 'Mesurer le nouveau temps de changement. Calculer les gains. Standardiser via une fiche de suivi. Généraliser aux autres machines et moules.',
    },
  ],

  examples: [
    {
      title: 'Chantier SMED — Presse à injection ARBURG (changement de moule)',
      origin: 'excel',
      sourceSheet: 'Chantier SMED',
      tables: [
        {
          caption: 'Pareto des opérations de changement (extrait — 12 premières = 80 % du temps)',
          headers: ['N°', 'Opération', 'Durée (min)', '% cumulé', 'Type'],
          rows: [
            ['10', 'Débrider partie fixe', '4:53', '14 %', 'Interne → Améliorée (pistolet)'],
            ['9', 'Débrider partie mobile', '4:00', '25 %', 'Interne → Améliorée (pistolet)'],
            ['14', 'Brider partie fixe (montage)', '4:00', '36 %', 'Interne → Améliorée (pistolet)'],
            ['22', 'Réglage machine', '11:06', '31 %', 'Interne → Réduit à 1:06 (−98 %)'],
            ['5', 'Débranchement circuit refroidissement', '2:52', '8 %', 'Interne → Synchronisé'],
            ['18', 'Brider partie mobile (montage)', '2:46', '8 %', 'Interne → Améliorée'],
          ],
        },
        {
          caption: 'Résultats globaux avant / après chantier SMED',
          headers: ["Type d'opération", 'Avant (min)', 'Après (min)', 'Gain (%)'],
          rows: [
            ['Démontage du moule', '13:55', '4:05', '−60 %'],
            ['Montage du moule', '18:41', '11:17', '−45 %'],
            ['Réglage', '11:06', '1:06', '−98 %'],
            ['Temps total de changement', '33:90', '7:03', '−50 %'],
          ],
        },
        {
          caption: 'Gains de la synchronisation des opérations',
          headers: ['Opération machine arrêtée', 'Opération synchronisée en externe', 'Gain (s)'],
          rows: [
            ['Arrêt machine', 'Préparer outils + déplacer palan + porter chariot moules', '52 s'],
            ['Réglage machine', 'Rangement outillages', '60 s'],
          ],
        },
      ],
      note: "La plus grande réduction vient du réglage machine (−98 %) grâce à la synchronisation avec le rangement outillages et à l'optimisation des paramètres. Le bridage/débridage (−95 %) a bénéficié du remplacement de la clé à cliquet par un pistolet pneumatique à 211 DT, avec un retour sur investissement en quelques jours.",
    },
  ],

  quiz: [
    {
      id: 'smed-1',
      prompt: "Que signifie l'acronyme SMED ?",
      options: [
        'Standard Method for Equipment Design',
        'Single Minute Exchange of Die',
        'Systematic Method for Equipment Downtime',
        'Smart Manufacturing Equipment Design',
      ],
      correctIndex: 1,
      explanation: `SMED = Single Minute Exchange of Die : changement d'outil/matrice en temps à un seul chiffre (moins de 10 minutes). "Die" désigne les matrices de presses en fonderie.`,
    },
    {
      id: 'smed-2',
      prompt: "Quelle est la première étape fondamentale d'un chantier SMED ?",
      options: [
        'Acheter un nouveau système de bridage rapide',
        'Former tous les opérateurs à la nouvelle procédure',
        'Distinguer les opérations internes (machine arrêtée) des opérations externes (machine en marche)',
        'Calculer le ROI du changement avant de commencer',
      ],
      correctIndex: 2,
      explanation: "La première étape est la séparation Interne/Externe. C'est l'acte fondateur : avant d'optimiser quoi que ce soit, il faut savoir ce qui nécessite vraiment l'arrêt de la machine.",
    },
    {
      id: 'smed-3',
      prompt: "Dans l'exemple Excel, quelle amélioration technique a réduit le temps de bridage/débridage de 95 % ?",
      options: [
        "L'installation d'un nouveau type de moule plus léger",
        'Le remplacement de la clé à cliquet par un pistolet pneumatique',
        "L'ajout d'un opérateur supplémentaire",
        'La modification du programme de la presse',
      ],
      correctIndex: 1,
      explanation: "Le remplacement de la clé à cliquet par un pistolet pneumatique (coût : 211 DT) a réduit le temps de bridage/débridage de 939 s à 9 s, soit −95 %. C'est un investissement à retour très rapide.",
    },
    {
      id: 'smed-4',
      prompt: `Qu'est-ce que la "synchronisation" dans un chantier SMED ?`,
      options: [
        'Synchroniser les horaires des équipes avec le planning de production',
        'Réaliser certaines opérations internes en parallèle (deux opérateurs simultanément) pour réduire le temps total',
        'Synchroniser le réglage machine avec le système ERP',
        'Mettre en place un signal sonore pour démarrer le changement',
      ],
      correctIndex: 1,
      explanation: "La synchronisation consiste à faire réaliser certaines opérations internes en parallèle par deux opérateurs (un sur la partie mobile, l'autre sur la fixe), ou à masquer des tâches internes derrière d'autres. Cela réduit le temps total sans éliminer d'opérations.",
    },
    {
      id: 'smed-5',
      prompt: "Quel est l'impact d'un temps de changement réduit sur la stratégie de production ?",
      options: [
        "Il permet d'augmenter les tailles de lots pour amortir le coût du changement",
        "Il permet de réduire les tailles de lots, d'être plus flexible et de rapprocher la production de la demande réelle",
        "Il n'a d'impact que sur la maintenance des équipements",
        "Il permet d'éliminer le besoin de Kanban",
      ],
      correctIndex: 1,
      explanation: "Un changement rapide rend économiquement viable des lots plus petits. Cela augmente la flexibilité, réduit les stocks de produits finis et permet de s'approcher du Juste-à-Temps.",
    },
  ],
}
