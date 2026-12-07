import type { ToolContent } from '../types'

export const ishikawa5whyContent: ToolContent = {
  toolId: 'ishikawa-5why',
  textOrigin: 'rédigé',

  simple:
    "Le diagramme d'Ishikawa (ou diagramme en arête de poisson) et la méthode des 5 Pourquoi sont deux outils complémentaires d'analyse des causes racines. Ishikawa structure les causes potentielles en cinq familles (les 5M), tandis que les 5 Pourquoi creusent chaque cause par questionnement itératif jusqu'à la cause profonde.",

  keyPoints: [
    "Les 5M d'Ishikawa : Matière, Matériel/Machine, Méthode, Main-d'œuvre, Milieu.",
    "Le diagramme se lit de droite à gauche : l'effet (le problème) est à droite, les causes à gauche.",
    'Les 5 Pourquoi questionnent successivement chaque cause : "Pourquoi ce problème ?" → réponse → "Pourquoi cette réponse ?" → etc.',
    "On distingue trois chaînes de pourquoi : cause d'occurrence (pourquoi le défaut s'est produit), cause de non-détection, cause systémique.",
    "Une cause n'est retenue que si elle est vérifiée par un fait terrain, pas seulement supposée.",
    'Ces outils interviennent en D4 du 8D et en phase Analyze du DMAIC.',
  ],

  deep: [
    "Le diagramme d'Ishikawa a été développé par Kaoru Ishikawa dans les années 1960 pour structurer la réflexion collective lors des cercles qualité. Sa force réside dans sa capacité à organiser visuellement des causes potentielles nombreuses et à éviter l'oubli de familles entières. Les 5M couvrent les cinq dimensions d'un processus de production, et chaque branche principale peut se ramifier en sous-causes de plus en plus précises.",
    "La méthode des 5 Pourquoi a été popularisée par Taiichi Ohno chez Toyota. L'idée est simple : chaque réponse à un 'Pourquoi ?' devient la nouvelle question. En répétant l'exercice cinq fois (parfois plus, parfois moins), on dépasse les symptômes superficiels pour atteindre la cause racine systémique. La règle d'or est de vérifier chaque réponse par des faits mesurables avant de passer au niveau suivant.",
    "Dans l'exemple Excel (QRQC sur une augmentation des accidents), les 5M identifient : M1 (Main-d'œuvre) : fatigue, bavardage, précipitation ; M2 (Milieu) : sol glissant, éclairage insuffisant ; M3 (Méthode) : travail sans lunettes, pièces chaudes au sol, machine sans protection ; M4 (Matière) : cheveux flottants ; M5 (Machine) : erreur de programmation. La chaîne des 5 Pourquoi sur la machine sans protection aboutit à : machine sans protection → opérateur enlève le capteur → le capteur ralentit la production → le temps de cycle du capteur est trop long → cause racine à investiguer sur le paramétrage du capteur.",
    "Les deux outils sont souvent utilisés ensemble : Ishikawa pour la phase d'exploration (toutes les causes potentielles), 5 Pourquoi pour la phase de confirmation (vérifier la chaîne causale de chaque cause retenue). Le résultat alimente directement le D5 du 8D (actions correctives) ou la phase Improve du DMAIC.",
  ],

  objectives: [
    "Structurer et visualiser toutes les causes potentielles d'un problème.",
    'Identifier la ou les causes racines réelles par questionnement itératif.',
    "Distinguer causes d'occurrence, de non-détection et causes systémiques.",
    "Préparer le plan d'actions correctives sur des bases factuelles.",
  ],

  whenToUse: [
    'En phase Analyze du DMAIC, après avoir mesuré et quantifié le problème.',
    "En D4 du 8D, pour l'analyse approfondie des causes racines.",
    "Lors d'un QRQC, pour tout problème récurrent ou significatif.",
    "En réunion d'équipe pluridisciplinaire (méthodes, production, qualité, maintenance).",
  ],

  steps: [
    {
      title: "Définir le problème clairement (l'effet)",
      description: "Formuler le problème de façon précise et mesurable. L'inscrire à la tête du poisson (à droite).",
    },
    {
      title: 'Dessiner le squelette',
      description: "Tracer l'arête centrale horizontale et les cinq branches principales (5M).",
    },
    {
      title: 'Brainstormer les causes potentielles',
      description: 'Pour chaque M, lister toutes les causes potentielles en équipe. Pas de censure à ce stade.',
    },
    {
      title: 'Vérifier et retenir les causes',
      description: 'Pour chaque cause proposée, rechercher une preuve terrain (mesure, observation, historique). Ne retenir que les causes vérifiées.',
    },
    {
      title: 'Appliquer les 5 Pourquoi sur chaque cause retenue',
      description: 'Creuser chaque cause retenue par questionnement successif. Vérifier chaque réponse par des faits avant de continuer.',
    },
    {
      title: 'Identifier la cause racine',
      description: 'La cause racine est atteinte quand la réponse au "Pourquoi ?" est une décision de management, un défaut de standard ou un paramètre système modifiable.',
    },
    {
      title: 'Formaliser et préparer les actions',
      description: 'Documenter la chaîne causale complète et proposer les actions correctives pour chaque cause racine identifiée.',
    },
  ],

  examples: [
    {
      title: 'Analyse D4 — Augmentation des accidents et incidents de travail (atelier de soudure)',
      origin: 'excel',
      sourceSheet: 'ISHIKAWA5WHY',
      tables: [
        {
          caption: "Diagramme d'Ishikawa — Causes potentielles par famille (5M)",
          headers: ['Famille (M)', 'Causes potentielles identifiées'],
          rows: [
            ["M1 — Main-d'œuvre", 'Fatigue des opérateurs, manque de concentration, bavardage, précipitation'],
            ['M2 — Milieu', 'Sol glissant, éclairage insuffisant'],
            ['M3 — Méthode', 'Travail sans lunettes, blouse ouverte, pièces chaudes au sol, outils sur machine, main en zone de travail, machine sans protection, copeaux dans bac, accès difficile au poste'],
            ['M4 — Matière', "Cheveux flottants (risque d'entraînement)"],
            ['M5 — Machine', "Erreur de programmation de la machine, technique d'usinage inadaptée"],
          ],
        },
        {
          caption: 'Chaîne des 5 Pourquoi — Cause "Machine sans protection"',
          headers: ['Niveau', 'Question', 'Réponse / Fait'],
          rows: [
            ['Problème', 'Constat', 'Augmentation des accidents et incidents de travail'],
            ['Pourquoi 1', 'Pourquoi y a-t-il des accidents ?', 'La machine fonctionne sans protection'],
            ['Pourquoi 2', 'Pourquoi la machine est-elle sans protection ?', "L'opérateur enlève le capteur de protection"],
            ['Pourquoi 3', "Pourquoi l'opérateur enlève-t-il le capteur ?", 'Le capteur ralentit la production'],
            ['Pourquoi 4', 'Pourquoi le capteur ralentit-il la production ?', 'Le temps de réponse du capteur est trop long'],
            ['Pourquoi 5', 'Pourquoi le temps de réponse est-il trop long ?', 'Cause racine à investiguer : paramétrage ou type de capteur inadapté'],
          ],
        },
      ],
      note: "La cause racine n'est pas l'imprudence de l'opérateur (symptôme) mais un défaut de conception ou de paramétrage du dispositif de sécurité. L'action corrective vise le système, pas l'individu.",
    },
  ],

  quiz: [
    {
      id: 'ishi-1',
      prompt: "Que représentent les 5M dans le diagramme d'Ishikawa ?",
      options: [
        'Les cinq phases du DMAIC',
        "Cinq familles de causes potentielles : Matière, Matériel, Méthode, Main-d'œuvre, Milieu",
        'Cinq types de gaspillages MUDA',
        'Les cinq étapes de la méthode 8D',
      ],
      correctIndex: 1,
      explanation: "Les 5M structurent l'analyse en cinq familles de causes : Matière (composants), Matériel/Machine (équipements), Méthode (procédures), Main-d'œuvre (personnel), Milieu (environnement).",
    },
    {
      id: 'ishi-2',
      prompt: `Pourquoi appelle-t-on le diagramme d'Ishikawa "arête de poisson" ?`,
      options: [
        "Parce qu'il a été inventé dans une usine de poissons",
        'Parce que sa forme (arête centrale + branches latérales) ressemble à un squelette de poisson',
        "Parce qu'il mesure la fluidité du processus comme l'eau",
        "Parce qu'il contient toujours exactement cinq branches",
      ],
      correctIndex: 1,
      explanation: 'Le diagramme ressemble visuellement à un squelette de poisson : une arête centrale horizontale (le problème) avec des branches obliques (les familles de causes) et des sous-branches (les causes détaillées).',
    },
    {
      id: 'ishi-3',
      prompt: 'Dans la méthode des 5 Pourquoi, que doit-on faire avant de passer au niveau suivant ?',
      options: [
        'Consulter le directeur de production',
        'Vérifier la réponse par des faits mesurables ou des observations terrain',
        'Passer immédiatement au pourquoi suivant sans vérification',
        'Écrire la réponse dans le SIPOC',
      ],
      correctIndex: 1,
      explanation: 'Chaque réponse doit être validée par un fait, une mesure ou une observation terrain avant de continuer. Sans cette vérification, on risque de poursuivre une chaîne causale incorrecte.',
    },
    {
      id: 'ishi-4',
      prompt: "Dans l'exemple Excel, quelle est la cause racine identifiée pour les accidents liés à la machine sans protection ?",
      options: [
        "L'imprudence des opérateurs",
        'Un défaut de paramétrage ou un type de capteur de sécurité inadapté qui ralentit la production',
        'Un manque de formation sur les règles de sécurité',
        "Un éclairage insuffisant dans l'atelier",
      ],
      correctIndex: 1,
      explanation: "La chaîne des 5 Pourquoi remonte jusqu'à un temps de réponse trop long du capteur de sécurité, qui pousse l'opérateur à le retirer. La cause racine est technique (capteur inadapté), pas comportementale.",
    },
    {
      id: 'ishi-5',
      prompt: "Quelle est la différence entre la cause d'occurrence et la cause de non-détection dans les 5 Pourquoi ?",
      options: [
        "Il n'y a pas de différence, les deux désignent la même chose",
        "Cause d'occurrence = pourquoi le défaut s'est produit ; cause de non-détection = pourquoi il n'a pas été détecté à temps",
        "Cause d'occurrence = cause machine ; cause de non-détection = cause humaine",
        "La cause de non-détection est toujours plus grave que la cause d'occurrence",
      ],
      correctIndex: 1,
      explanation: "On analyse deux chaînes : pourquoi le problème est apparu (occurrence) et pourquoi il n'a pas été intercepté avant d'atteindre le client ou de provoquer un accident (non-détection). Les deux mènent à des actions correctives différentes.",
    },
  ],
}
