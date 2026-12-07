import type { ToolContent } from '../types'

export const vsmLayoutContent: ToolContent = {
  toolId: 'vsm-layout',
  textOrigin: 'rédigé',

  simple:
    "La VSM (Value Stream Mapping) cartographie l'ensemble des flux de matières et d'informations d'un processus, du fournisseur au client, en séparant la valeur ajoutée des gaspillages. Le Layout est le plan d'implantation physique de l'atelier qui représente les zones, postes et flux de déplacement.",

  keyPoints: [
    "VSM = cartographie du flux de valeur : on représente chaque étape, les stocks intermédiaires, les temps de cycle et les délais d'attente.",
    "Le Lead Time total = somme des temps de file d'attente + temps de traitement. La VA réelle est souvent < 5 % du Lead Time.",
    'VA / NVA : Valeur Ajoutée vs Non-Valeur Ajoutée. La VSM rend visible la part de NVA à éliminer.',
    'Le Layout matérialise les flux physiques (▲ déblage, ► montage/soudure, ► sablage/peinture) et révèle les croisements et distances inutiles.',
    "On réalise d'abord la VSM état actuel (Present State), puis on conçoit la VSM état futur (Future State / VSD) avec les améliorations.",
    'Métriques clés : C/T (Cycle Time), C/O (Change Over), OEE, FPY (First Pass Yield), Takt Time.',
  ],

  deep: [
    "La VSM est l'outil de vision globale du flux de valeur. Contrairement à l'analyse de déroulement qui détaille les opérations d'un seul processus, la VSM couvre l'ensemble de la chaîne, de la réception de la matière première jusqu'à l'expédition au client. Elle inclut les flux d'informations (commandes, ordres de fabrication, planification ERP) en plus des flux physiques.",
    "On construit la VSM Present State en marchant la chaîne à rebours (du client vers le fournisseur) pour ne pas manquer les stocks cachés et les temps d'attente. Sur chaque boîte de processus, on note les métriques : C/T (temps de cycle), C/O (temps de changement de série), OEE, FPY et nombre d'opérateurs. Sous la ligne de temps, on distingue la frange basse (temps à valeur ajoutée) de la frange haute (temps d'attente en stock).",
    "Le Layout complète la VSM en montrant où les postes sont physiquement implantés. Il révèle les distances de déplacement, les croisements de flux et les zones de stockage mal placées. Dans l'exemple Excel, le plan de l'atelier de fabrication de bennes montre que la zone de stockage MP est éloignée de la ligne de débitage (62,9 m de déplacement), que les flux de montage et soudure se croisent, et que l'administration est enclavée. Ces constats alimentent directement la VSM Future State.",
    "La VSM Future State (ou Value Stream Design) est la cible d'amélioration. On y intègre les principes Lean : lissage de la production (Heijunka), flux tirés (Kanban), réduction des stocks intermédiaires, rapprochement des postes, cellules flexibles (îlots). Le delta entre Present et Future State constitue le plan d'action Improve.",
  ],

  objectives: [
    "Visualiser l'ensemble du flux de valeur et identifier les sources de gaspillage.",
    'Mesurer le Lead Time réel et la part de valeur ajoutée.',
    "Identifier les goulots d'étranglement et les stocks tampons inutiles.",
    "Concevoir l'état futur cible pour orienter les chantiers d'amélioration.",
  ],

  whenToUse: [
    "En phase Measure, pour cartographier l'état actuel du processus.",
    'Quand on souhaite réduire le Lead Time global ou améliorer le flux.',
    "Avant de lancer un réaménagement d'atelier (Layout futur).",
    "Pour aligner l'équipe sur une vision commune de la chaîne de valeur.",
  ],

  steps: [
    {
      title: 'Définir le périmètre et la famille de produits',
      description: "Choisir la famille de produits à cartographier (ceux qui suivent les mêmes étapes). Fixer les frontières : du fournisseur clé jusqu'au client final.",
    },
    {
      title: 'Dessiner le flux client et les données de demande',
      description: 'Indiquer la demande client (pièces/jour ou /mois), le Takt Time et le mode de livraison.',
    },
    {
      title: 'Cartographier le flux Present State (en marchant la chaîne)',
      description: "Représenter chaque processus avec ses métriques (C/T, C/O, OEE, opérateurs), les stocks intermédiaires et les flux d'information.",
    },
    {
      title: 'Calculer Lead Time et VA/NVA',
      description: "Sur la ligne de temps en bas de la VSM, noter les temps d'attente (stock) et les temps de traitement. Calculer VA, NVA et ratio VA/NVA.",
    },
    {
      title: 'Réaliser ou mettre à jour le Layout',
      description: "Sur le plan d'atelier, tracer les flux de matières avec des flèches codées par couleur. Mesurer les distances de déplacement.",
    },
    {
      title: "Identifier les opportunités d'amélioration (Kaizen bursts)",
      description: 'Annoter la VSM avec les points à améliorer (réduction de stocks, rapprochement de postes, flux tirés…).',
    },
    {
      title: 'Dessiner la VSM Future State',
      description: "Concevoir l'état cible en intégrant les améliorations : flux continu, Kanban, cellules flexibles, lissage. Calculer le nouveau Lead Time cible.",
    },
  ],

  examples: [
    {
      title: 'Layout atelier — Fabrication de bennes et semi-remorques',
      origin: 'excel',
      sourceSheet: 'Layout atelier',
      tables: [
        {
          caption: "Flux identifiés dans le plan d'implantation",
          headers: ['Flux', 'Description', 'Problème identifié'],
          rows: [
            ['▲ Déblage', 'Matière première → Zone ébavurage / déblage', 'Distance stock MP → ligne débitage : 62,9 m'],
            ['► Montage/Soudure', 'Pièces semi-finies → Postes soudure → Zone assemblage', 'Flux croisés entre postes soudure et zone assemblage'],
            ['► Sablage/Peinture', 'Assemblé → Cabine sablage → Cabine peinture → Expédition', 'Cabine peinture en bout de flux, éloignée de la cabine sablage'],
          ],
        },
        {
          caption: 'Métriques clés VSM (formules de référence)',
          headers: ['Indicateur', 'Formule', 'Remarque'],
          rows: [
            ['Takt Time', 'Temps net disponible / Demande client', 'Rythme imposé par le marché'],
            ['OEE', 'FPY × Disponibilité × Performance', 'Efficacité globale équipement'],
            ['Ratio VA/NVA', 'Temps VA / Lead Time total', 'Souvent < 5 % en production traditionnelle'],
            ['Lead Time', 'Somme temps en stock + temps de traitement', "Inclut toutes les files d'attente"],
          ],
        },
      ],
      note: "Le Layout de l'Excel montre un flux en U partiel (stock MP → débitage → pliage → soudure → assemblage → peinture → expédition) avec plusieurs ruptures de flux dues aux distances et au manque de zones de stockage identifiées.",
    },
  ],

  quiz: [
    {
      id: 'vsm-1',
      prompt: 'Que signifie VSM ?',
      options: [
        'Visual Standard Management',
        'Value Stream Mapping',
        'Variable Speed Monitoring',
        'Volume Stock Measurement',
      ],
      correctIndex: 1,
      explanation: "VSM = Value Stream Mapping, soit cartographie du flux de valeur. Elle représente tous les flux physiques et d'information depuis le fournisseur jusqu'au client.",
    },
    {
      id: 'vsm-2',
      prompt: 'Dans quel sens marche-t-on la chaîne pour construire une VSM Present State ?',
      options: [
        'Du fournisseur vers le client (sens du flux)',
        'Du client vers le fournisseur (à rebours)',
        "Dans l'ordre alphabétique des postes",
        'En commençant par les stocks les plus importants',
      ],
      correctIndex: 1,
      explanation: "On marche à rebours (du client vers le fournisseur) pour ne pas rater les stocks cachés et les temps d'attente entre processus.",
    },
    {
      id: 'vsm-3',
      prompt: 'Que révèle un ratio VA/NVA très faible (par exemple 5 %) ?',
      options: [
        'Le processus est très efficace',
        'La majeure partie du Lead Time est constituée de temps sans valeur ajoutée (attentes, stocks)',
        'Il faut augmenter la cadence des opérateurs',
        "L'OEE est supérieur à 85 %",
      ],
      correctIndex: 1,
      explanation: "Un ratio VA/NVA de 5 % signifie que 95 % du Lead Time est du gaspillage (attentes, stocks intermédiaires). C'est une cible d'amélioration majeure.",
    },
    {
      id: 'vsm-4',
      prompt: "Quel problème principal révèle le Layout de l'atelier de fabrication de bennes dans l'Excel ?",
      options: [
        "Trop d'opérateurs sur la ligne",
        'Une distance excessive entre le stockage MP et la ligne de débitage (≈ 63 m)',
        "L'absence de cabine de peinture",
        'Un taux de rebuts élevé',
      ],
      correctIndex: 1,
      explanation: "L'analyse de déroulement associée note que le chariot élévateur parcourt 62,9 m pour importer la matière première depuis le stock vers la ligne plasma/débitage.",
    },
    {
      id: 'vsm-5',
      prompt: 'Quelle est la différence entre la VSM Present State et la VSM Future State ?',
      options: [
        "La Present State est dessinée au crayon, la Future State à l'ordinateur",
        "La Present State cartographie l'état actuel avec ses gaspillages ; la Future State décrit l'état cible après améliorations Lean",
        'Ce sont deux noms pour le même document',
        "La Future State inclut uniquement les flux d'information",
      ],
      correctIndex: 1,
      explanation: "La Present State documente l'existant (gaspillages inclus). La Future State (ou VSD) représente l'état cible visé après mise en œuvre des améliorations : flux tirés, réduction des stocks, cellules flexibles.",
    },
  ],
}
