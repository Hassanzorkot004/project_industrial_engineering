import type { ToolContent } from '../types'

export const bilanFinancierContent: ToolContent = {
  toolId: 'bilan-financier',
  textOrigin: 'rédigé',

  simple:
    "Le bilan financier chiffre ce que le projet DMAIC a coûté et ce qu'il rapporte. On additionne les coûts par phase (D, M, A, I, C), on compare les coûts de non-qualité avant et après amélioration pour obtenir le gain annuel, puis on calcule le retour sur investissement (ROI), la valeur actuelle nette (VAN) et le délai de retour. C'est l'argument décisif pour faire vivre le projet : un gain démontré est un projet qui se généralise.",

  keyPoints: [
    'Coûts par phase : main d\u2019œuvre (heures × taux horaire chargé), matériel/équipement, formation, prestation externe.',
    'Gains « Hard » : financièrement vérifiables (rebuts, retouches, réclamations) — comptés à 100 %.',
    'Gains « Soft » : indirects (temps de cycle, ergonomie, morale) — pondérés par un coefficient de prudence (ex. 0,5).',
    'Gain annuel retenu = Σ (coût annuel AVANT − coût annuel APRÈS) × coefficient.',
    'ROI = (gains cumulés − investissement) / investissement, sur l\u2019horizon choisi (ex. 3 ans).',
    'VAN = Σ flux actualisés − investissement : un euro de l\u2019an 1 vaut moins qu\u2019un euro aujourd\u2019hui (taux d\u2019actualisation).',
    'Délai de retour (payback) = investissement / gain mensuel : le temps pour amortir le projet.',
    'Dans le classeur : 12 800 DT investis, 31 000 DT de gain annuel retenu, ROI 3 ans = 6,27, VAN = 67 090 DT, payback ≈ 5 mois.',
  ],

  deep: [
    "Le bilan financier fait partie de la phase Control : clôturer le projet, c'est prouver que les gains tiennent et qu'ils valent l'investissement. Le classeur Excel structure ce bilan en 4 feuilles : la fiche projet (hypothèses : taux horaire chargé, taux d'actualisation, coefficient de prudence), les coûts par phase, les gains avant/après, et la synthèse (ROI, VAN, délai de retour).",
    "La valorisation des gains exige la rigueur comptable. Un gain Hard (rebuts évités, retouches évitées, réclamations évitées) se mesure : volume annuel × coût unitaire, avant puis après. Un gain Soft (gain de temps de cycle, réduction des déplacements) est réel mais plus fragile à démontrer : on l'actualise avec un coefficient de prudence (0,5 dans l'exemple) pour ne pas survendre le projet. La somme retenue de l'exemple : 12 000 + 12 500 + 4 000 + 2 500 = 31 000 DT/an.",
    "Les coûts se répartissent sur les 5 phases : D (réunion de cadrage, SIPOC), M (collecte, étude MSA, instruments), A (analyse des causes, essais), I (mise en œuvre, outillage, formation) et C (plan de contrôle, audit, accompagnement). La phase Improve concentre logiquement l'essentiel (6 800 DT sur 12 800, soit 53 %). Cette granularité sert aussi au pilotage : comparer le coût réel d'une phase à son budget.",
    "Trois indicateurs concluent. Le ROI sur 3 ans : (3 × 31 000 − 12 800) / 12 800 = 6,27, soit 6,27 DT rendus pour 1 DT investi. La VAN au taux de 8 % : les flux 31 000 actualisés (28 704 + 26 578 + 24 609) moins l'investissement de 12 800 = 67 090 DT. Le délai de retour : 12 800 / (31 000/12) = 4,95 mois. Un payback sous 12 mois et une VAN positive valident l'investissement sans ambiguïté.",
    "Attention aux pièges classiques : ne compter que les gains Hard (sous-estime), ne pas renouveler l'audit à 3 et 6 mois (gains qui s'érodent), oublier les coûts cachés de la phase Control (surveillance, audits) qui sont la prime d'assurance de la pérennité. La synthèse financière est aussi un argument de généralisation : le ROI démontré sur un projet pilote débloque le budget pour l'étendre à d'autres lignes.",
  ],

  objectives: [
    'Chiffrer le coût complet du projet, phase par phase et par catégorie.',
    'Démontrer le gain : coûts de non-qualité avant/après, en distinguant Hard et Soft.',
    'Calculer ROI, VAN et délai de retour pour valider l\u2019investissement.',
    'Fournir la synthèse qui sert de référence pour généraliser le projet.',
  ],

  whenToUse: [
    'En fin de phase Control, pour la clôture et le rapport final du projet.',
    'En phase Define, pour estimer a priori la rentabilité attendue (business case).',
    'Pour arbitrer entre plusieurs projets DMAIC candidats au lancement.',
    'Pour justifier auprès de la direction la généralisation à d\u2019autres lignes.',
  ],

  steps: [
    {
      title: 'Renseigner la fiche projet',
      description: 'Taux horaire chargé, taux d\u2019actualisation, coefficient de prudence sur les gains Soft, devise, périmètre et objectif SMART.',
    },
    {
      title: 'Lister les coûts par phase',
      description: 'Pour chaque phase D-M-A-I-C : désignation, catégorie (main d\u2019œuvre, matériel, formation, externe), quantité × coût unitaire.',
    },
    {
      title: 'Valoriser les gains',
      description: 'Pour chaque famille de non-qualité : volume et coût unitaire AVANT, APRÈS, type Hard/Soft et coefficient. Gain retenu = (AVANT − APRÈS) × coefficient.',
    },
    {
      title: 'Calculer les indicateurs',
      description: 'Gain annuel retenu, ROI sur l\u2019horizon, VAN avec actualisation, délai de retour = investissement / gain mensuel.',
    },
    {
      title: 'Construire la synthèse',
      description: 'Répartition des coûts par phase et par catégorie, flux de trésorerie cumulés sur 3 ans, indicateurs clés.',
    },
    {
      title: 'Auditer et pérenniser',
      description: 'Audit à 3 mois et 6 mois : vérifier que les gains tiennent, actualiser le bilan, capitaliser pour généraliser.',
    },
  ],

  examples: [
    {
      title: 'Projet « Réduction du taux de rebuts — ligne soudage »',
      origin: 'excel',
      sourceSheet: 'Fiche projet',
      tables: [
        {
          caption: 'Coûts par phase (devise TND, taux horaire chargé 25 DT/h)',
          headers: ['Phase', 'Contenu principal', 'Coût (DT)', '% du total'],
          rows: [
            ['D — Définir', 'Réunion de cadrage, charte, SIPOC', '650', '5,1 %'],
            ['M — Mesurer', 'Collecte, étude MSA, instruments', '1 900', '14,8 %'],
            ['A — Analyser', 'Analyse des causes, essais', '1 550', '12,1 %'],
            ['I — Améliorer', 'Mise en œuvre, outillage, formation', '6 800', '53,1 %'],
            ['C — Contrôler', 'Plan de contrôle, cartes, audit à 3 mois, accompagnement', '1 900', '14,8 %'],
            ['TOTAL', '', '12 800', '100 %'],
          ],
        },
        {
          caption: 'Gains annuels avant / après (objectif : rebuts 8 % → 3 %)',
          headers: ['Famille', 'Type', 'Avant (DT/an)', 'Après (DT/an)', 'Gain brut', 'Coeff.', 'Retenu'],
          rows: [
            ['Rebuts', 'Hard', '18 000', '6 000', '12 000', '1,0', '12 000'],
            ['Retouches', 'Hard', '20 000', '7 500', '12 500', '1,0', '12 500'],
            ['Réclamations clients', 'Hard', '6 000', '2 000', '4 000', '1,0', '4 000'],
            ['Gain de temps de cycle', 'Soft', '15 000', '10 000', '5 000', '0,5', '2 500'],
            ['TOTAL', '', '59 000', '25 500', '33 500', '', '31 000'],
          ],
        },
        {
          caption: 'Indicateurs de rentabilité (horizon 3 ans, actualisation 8 %)',
          headers: ['Indicateur', 'Formule', 'Valeur'],
          rows: [
            ['Gain annuel retenu', 'Σ gains pondérés', '31 000 DT'],
            ['ROI 3 ans', '(3 × 31 000 − 12 800) / 12 800', '6,27'],
            ['VAN 3 ans', 'Σ flux actualisés − 12 800', '67 090 DT'],
            ['Délai de retour', '12 800 / (31 000 / 12)', '4,95 mois'],
          ],
        },
      ],
      note: "Le gain Soft (temps de cycle) n'est compté qu'à 50 % par prudence : 5 000 DT brut → 2 500 retenus. Le payback de 5 mois et le ROI de 6,27 rendent la généralisation à d'autres lignes très défendable.",
    },
  ],

  quiz: [
    {
      id: 'bilan-1',
      prompt: 'Qu\u2019est-ce qu\u2019un gain « Soft » dans le bilan d\u2019un projet DMAIC ?',
      options: [
        'Un gain fictif destiné à embellir le rapport',
        'Un gain indirect, réel mais plus fragile à démontrer, pondéré par un coefficient de prudence',
        'Le gain sur les seuls rebuts matière',
        'Le gain comptable avant impôts',
      ],
      correctIndex: 1,
      explanation: 'Exemple du classeur : le gain de temps de cycle (5 000 DT bruts) n\u2019est retenu qu\u2019à 50 % (2 500 DT) car indirect. Les gains Hard (rebuts, retouches, réclamations) sont comptés à 100 %.',
    },
    {
      id: 'bilan-2',
      prompt: 'Investissement 12 800 DT, gain annuel retenu 31 000 DT. Quel est le délai de retour ?',
      options: [
        '≈ 5 mois : 12 800 / (31 000/12) = 4,95 mois',
        '≈ 12 mois : le gain annuel dépasse l\u2019investissement une fois par an',
        '≈ 24 mois : deux années de gains',
        '≈ 3 mois : un trimestre',
      ],
      correctIndex: 0,
      explanation: 'Payback = investissement / gain mensuel = 12 800 / 2 583 ≈ 4,95 mois : le projet s\u2019amortit en moins de 5 mois.',
    },
    {
      id: 'bilan-3',
      prompt: 'Pourquoi actualise-t-on les flux dans le calcul de la VAN ?',
      options: [
        'Pour tenir compte de l\u2019inflation administrative',
        'Parce qu\u2019un dinar encaissé dans 2 ans vaut moins qu\u2019un dinar aujourd\u2019hui (coût du capital)',
        'Pour payer les impôts en avance',
        'C\u2019est une convention sans fondement',
      ],
      correctIndex: 1,
      explanation: 'La VAN divise chaque flux futur par (1 + taux)^année. Avec 8 %, les 31 000 DT de l\u2019an 1 ne valent que 28 704 DT d\u2019aujourd\u2019hui.',
    },
    {
      id: 'bilan-4',
      prompt: 'ROI = (3 × 31 000 − 12 800) / 12 800. Que vaut-il ?',
      options: ['2,58', '6,27', '1,42', '0,41'],
      correctIndex: 1,
      explanation: '(93 000 − 12 800) / 12 800 = 6,27 : chaque dinar investi rapporte 6,27 DT sur 3 ans.',
    },
    {
      id: 'bilan-5',
      prompt: 'Quelle phase concentre l\u2019essentiel des coûts dans l\u2019exemple du classeur ?',
      options: [
        'Define, à cause des réunions',
        'Measure, à cause des instruments',
        'Improve, à cause de la mise en œuvre, de l\u2019outillage et de la formation',
        'Control, à cause des audits',
      ],
      correctIndex: 2,
      explanation: 'Improve pèse 6 800 DT sur 12 800 (53 %) : mise en œuvre, gabarit/outillage (3 500) et formation des opérateurs (1 800).',
    },
    {
      id: 'bilan-6',
      prompt: 'Le bilan financier est-il utile uniquement à la fin du projet ?',
      options: [
        'Oui, il ne sert qu\u2019à la clôture',
        'Non : il sert aussi de business case en phase Define et d\u2019argument pour généraliser',
        'Oui, mais seulement si le projet a échoué',
        'Non : il remplace la charte de projet',
      ],
      correctIndex: 1,
      explanation: 'Estimé en Define (business case), suivi en cours de projet (coûts réels vs budget), consolidé en Control (preuve des gains) : la même structure sert trois usages.',
    },
  ],
}
