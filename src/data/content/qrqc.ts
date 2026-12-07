import type { ToolContent } from '../types'

export const qrqcContent: ToolContent = {
  toolId: 'qrqc',
  textOrigin: 'rédigé',

  simple:
    "Le QRQC (Quick Response Quality Control) est une méthode de réaction rapide aux problèmes qualité sur le terrain. Elle combine une description QQOQCCP, une analyse 5M, une vérification des causes et un plan d'action corrective/préventive, tout en s'appuyant sur des faits terrain plutôt que sur des suppositions.",

  keyPoints: [
    'QRQC = Quick Response Quality Control : réponse rapide, sur le terrain, basée sur les faits.',
    'Trois règles fondamentales : aller voir (Genchi Genbutsu), analyser les faits réels (sur pièce réelle), réagir vite.',
    "La description du problème utilise la méthode QQOQCCP avec la logique Est / N'est pas.",
    "L'analyse 5M identifie les causes potentielles ; les actions sont classées en correctives et préventives.",
    'On évalue les risques sur produits et processus similaires pour horizontaliser les actions.',
    'Un QRQC usine peut être déclenché à plusieurs niveaux : poste (QRQC poste), UAP (QRQC UAP), usine (QRQC usine).',
  ],

  deep: [
    "Le QRQC a été développé par Nissan et popularisé dans l'industrie automobile française par des équipementiers comme Valeo. Sa philosophie est opposée aux approches bureaucratiques de résolution de problèmes : il privilégie la vitesse et la proximité terrain. Les pièces non conformes et les documents de référence sont physiquement présents lors de l'analyse, pas des photocopies ou des rapports.",
    "La structure du QRQC s'articule en quatre parties. Première partie : la description QQOQCCP, qui répond aux sept questions classiques mais en ajoutant systématiquement 'Qui l'a détecté ?' et 'Comment ?' pour ancrer l'analyse dans les faits observés. Deuxième partie : l'analyse 5M, plus rapide qu'un Ishikawa complet, avec une vérification terrain de chaque cause. Troisième partie : vérification des risques sur les produits et processus similaires. Quatrième partie : plan d'action correctif et préventif avec pilote et délai.",
    "Dans l'exemple Excel (augmentation des accidents dans l'atelier de soudure), le QRQC illustre une analyse complète : le problème est décrit précisément (augmentation des accidents chaque semaine, coût d'absence mesuré), les 5M identifient des causes concrètes (sol glissant, absence de protection machine, travail sans lunettes), les 5 Pourquoi remontent jusqu'au temps de réponse du capteur trop long, et deux actions correctives/préventives sont définies avec responsables.",
    "La différence entre QRQC et 8D réside dans la vitesse et le niveau de formalisme. Le QRQC vise une réaction en heures (sur le terrain, avec les pièces), le 8D vise une résolution durable en jours ou semaines. Dans la pratique industrielle, un QRQC peut déclencher un 8D si le problème s'avère complexe ou récurrent. Les deux outils sont complémentaires.",
  ],

  objectives: [
    'Réagir rapidement à un problème qualité ou sécurité sur le terrain.',
    'Analyser les causes sur faits réels (pièces, documents, observations terrain).',
    'Mettre en place des actions correctives et préventives avec responsables et délais.',
    'Évaluer et traiter les risques sur les produits et processus similaires.',
  ],

  whenToUse: [
    "Dès détection d'un problème qualité, sécurité ou productivité sur une ligne ou un poste.",
    "En réunion QRQC quotidienne ou hebdomadaire de l'UAP (Unité Autonome de Production).",
    "Quand une réponse rapide est nécessaire avant d'engager une analyse 8D complète.",
    "Pour tout problème récurrent qui n'a pas encore été résolu de façon durable.",
  ],

  steps: [
    {
      title: 'Détecter et signaler',
      description: "L'opérateur, le chef de ligne ou le responsable qualité détecte le problème et le remonte immédiatement.",
    },
    {
      title: 'Aller sur le terrain (Gemba)',
      description: 'Se rendre au poste concerné avec les pièces non conformes réelles. Ne pas analyser sur photos ou rapports seuls.',
    },
    {
      title: 'Décrire le problème (QQOQCCP)',
      description: 'Remplir la description : Qui a détecté, Quoi, Où, Quand, Comment, Combien, Pourquoi impacte le client. Utiliser les données chiffrées.',
    },
    {
      title: 'Analyser les causes (5M)',
      description: 'Explorer les cinq familles de causes potentielles. Pour chaque cause identifiée, vérifier sur le terrain si elle est retenue.',
    },
    {
      title: 'Appliquer les 5 Pourquoi',
      description: "Creuser la cause principale jusqu'à la cause racine par questionnement itératif, en vérifiant chaque réponse.",
    },
    {
      title: 'Évaluer les risques similaires',
      description: 'Vérifier si le même problème peut exister sur des produits ou processus voisins. Si oui, lancer une analyse transversale.',
    },
    {
      title: "Définir et suivre le plan d'action",
      description: "Formaliser les actions correctives et préventives avec un pilote et un délai. Vérifier l'efficacité lors du QRQC suivant.",
    },
  ],

  examples: [
    {
      title: 'QRQC Usine — Augmentation des accidents et incidents de travail (atelier de soudure)',
      origin: 'excel',
      sourceSheet: 'QRQC',
      tables: [
        {
          caption: 'Description du problème (QQOQCCP)',
          headers: ['Question', 'Réponse'],
          rows: [
            ['Qui a détecté ?', 'Directeur des ressources humaines'],
            ['Quoi ?', 'Augmentation des accidents et incidents incluant brûlures et intoxications'],
            ['Où ?', "Atelier de soudure de l'entreprise"],
            ['Quand ?', 'Chaque semaine'],
            ['Combien ?', "Coût d'absence = Nb absences justifiées × (coût horaire × 5 × 8 h)"],
            ['Comment détecté ?', "Nombre d'absences justifiées"],
            ['Pourquoi impacte ?', 'Zéro accident = objectif de sécurité non atteint'],
          ],
        },
        {
          caption: 'Analyse 5M (extrait)',
          headers: ['Famille', 'Causes potentielles identifiées'],
          rows: [
            ["M1 — Main-d'œuvre", 'Fatigue, manque de concentration, bavardage, précipitation'],
            ['M2 — Milieu', 'Sol glissant, éclairage insuffisant'],
            ['M3 — Méthode', 'Travail sans lunettes, pièces chaudes au sol, machine sans protection, copeaux dans bac'],
            ['M4 — Matière', 'Cheveux flottants'],
            ['M5 — Machine', "Erreur de programmation, technique d'usinage inadaptée"],
          ],
        },
        {
          caption: "Plan d'action corrective/préventive",
          headers: ['Action', 'Responsable', 'Type'],
          rows: [
            ['Définir une méthodologie claire de sécurité au poste', 'Nawres', 'Préventive'],
            ['Réaliser des formations sur les règles de sécurité', 'Ichrak', 'Corrective/Préventive'],
          ],
        },
      ],
      note: "L'analyse QRQC montre que les causes systémiques (absence de méthodologie claire, manque de formation) sont tout aussi importantes que les causes techniques (machine sans protection). Un bon QRQC traite les deux niveaux.",
    },
  ],

  quiz: [
    {
      id: 'qrqc-1',
      prompt: "Que signifie l'acronyme QRQC ?",
      options: [
        'Quality Review and Quality Check',
        'Quick Response Quality Control',
        'Quantitative Risk and Quality Control',
        'Quick Resolution for Quality Concerns',
      ],
      correctIndex: 1,
      explanation: "QRQC = Quick Response Quality Control. L'accent est mis sur la rapidité de la réaction et l'ancrage dans les faits terrain.",
    },
    {
      id: 'qrqc-2',
      prompt: "Quelle est la règle fondamentale du QRQC concernant l'analyse ?",
      options: [
        'Analyser uniquement à partir de rapports écrits',
        'Se rendre sur le terrain avec les pièces réelles et analyser sur faits observés',
        "Déléguer l'analyse au service qualité central",
        "Attendre 24h avant de commencer l'analyse",
      ],
      correctIndex: 1,
      explanation: "Le QRQC exige d'aller voir (Genchi Genbutsu) : se rendre sur le terrain, travailler sur les pièces réelles et les documents de référence physiques. Pas d'analyse à distance sur des photocopies.",
    },
    {
      id: 'qrqc-3',
      prompt: 'Quelle est la différence principale entre un QRQC et un 8D ?',
      options: [
        'Le QRQC utilise 8 étapes, le 8D en utilise 4',
        'Le QRQC vise une réaction rapide en heures sur le terrain ; le 8D vise une résolution durable en jours/semaines',
        'Le 8D est réservé aux problèmes qualité, le QRQC aux problèmes de sécurité uniquement',
        "Le QRQC ne nécessite pas d'analyse des causes racines",
      ],
      correctIndex: 1,
      explanation: 'Le QRQC privilégie la vitesse et la proximité terrain (réaction en heures). Le 8D est plus formel et vise une résolution durable et documentée. Un QRQC peut déclencher un 8D si le problème est complexe.',
    },
    {
      id: 'qrqc-4',
      prompt: 'Que veut dire "évaluer les risques sur produits et processus similaires" dans un QRQC ?',
      options: [
        "Vérifier si le problème peut exister sur d'autres lignes, machines ou références produits similaires",
        'Calculer le coût financier du problème',
        "Évaluer la compétence des opérateurs sur d'autres postes",
        'Vérifier si le problème concerne le client final ou seulement la production',
      ],
      correctIndex: 0,
      explanation: `Cette étape "d'horizontalisation" vérifie si la même cause racine peut provoquer le même problème ailleurs dans l'usine, sur des équipements ou références similaires. C'est une mesure de prévention transversale.`,
    },
    {
      id: 'qrqc-5',
      prompt: "Dans l'exemple Excel, quelles sont les deux actions définies dans le plan d'action QRQC ?",
      options: [
        'Remplacer la machine et recruter un opérateur supplémentaire',
        'Définir une méthodologie claire de sécurité et réaliser des formations',
        'Installer un capteur de présence et modifier le programme machine',
        "Acheter des EPI et changer l'éclairage de l'atelier",
      ],
      correctIndex: 1,
      explanation: "Le plan d'action identifie deux actions : (1) définir une méthodologie claire (Nawres) et (2) réaliser des formations (Ichrak). Elles traitent les causes systémiques de management et de méthode.",
    },
  ],
}
