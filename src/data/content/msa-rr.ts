import type { ToolContent } from '../types'

export const msaRrContent: ToolContent = {
  toolId: 'msa-rr',
  textOrigin: 'rédigé',

  simple:
    "Le Gage R&R (Repeatability & Reproducibility) évalue la qualité d'un système de mesure avant de s'en servir pour piloter un procédé. On fait mesurer les mêmes pièces par plusieurs opérateurs, plusieurs fois chacun, puis on sépare la variabilité due à l'instrument (répétabilité, EV), celle due aux opérateurs (reproductibilité, AV) et celle due aux pièces (PV). Le verdict se lit sur le %R&R : en dessous de 10 % le système est acceptable, entre 10 et 30 % il est à surveiller, au-delà de 30 % il est défaillant.",

  keyPoints: [
    'MSA = Measurement System Analysis : analyser le système de mesure AVANT d\u2019analyser le procédé.',
    'Répétabilité (EV, Equipment Variation) : dispersion des mesures répétées par le MÊME opérateur sur la MÊME pièce.',
    'Reproductibilité (AV, Appraiser Variation) : dispersion entre opérateurs (B mesure-t-il comme A ?).',
    'R&R = √(EV² + AV²) : la variabilité totale du système de mesure. PV = variabilité des pièces, TV = √(R&R² + PV²).',
    'Formules (méthode des étendues, 5,15 écarts-types = 99 % de probabilité) : EV = 5,15 · R̄ / d2 ; AV = √[(5,15 · Xdiff / d2*)² − EV²/(n·r)] ; PV = 5,15 · Rp / d2*.',
    'Constantes pour 3 opérateurs × 10 pièces × 2 essais : d2 = 1,128 (2 essais), 5,15/1,911 ≈ 2,7 (3 opérateurs), 3,18 (10 pièces).',
    'Grille d\u2019acceptation : %R&R < 10 % → acceptable ; 10 % < %R&R < 30 % → à surveiller ; %R&R > 30 % → défaillant (remplacer/améliorer l\u2019instrument).',
    "Un procédé ne peut pas être maîtrisé mieux que son système de mesure : si %R&R est grand, on mesure le bruit, pas la pièce.",
  ],

  deep: [
    "Pourquoi faire une étude R&R en phase Control ? Parce que toutes les cartes de contrôle, tous les Cp/Cpk et toutes les décisions Conforme/Non-conforme reposent sur des mesures. Si l'instrument ou les opérateurs introduisent plus de variation que le procédé lui-même, on pilotera le bruit. L'étude R&R se place donc en tête de la phase Control (et idéalement dès la phase Measure, avant de collecter la moindre donnée).",
    "Le protocole classique est l'étude aux moyennes et étendues : 10 pièces représentatives du procédé (couvrant toute sa dispersion, pas 10 pièces identiques), 3 opérateurs (A, B, C), 2 essais chacun (essai 1 puis essai 2, dans le désordre pour éviter la triche de mémoire), instrument à résolution ≤ 10 % de la tolérance. Chaque opérateur mesure chaque pièce deux fois ; on calcule pour chaque pièce la moyenne et l'étendue (écart entre les 2 essais).",
    "La lecture des cartes internes de l'étude est riche d'enseignements. Le graphe d'interaction opérateur/pièce : si les 3 lignes sont parallèles, tous les opérateurs mesurent de la même façon ; si elles se croisent ou divergent, un opérateur a une méthode différente (formation à revoir). La carte des moyennes : si au moins la moitié des points tombent hors des limites de contrôle, le système distingue bien les pièces (il est adéquat). La carte des étendues : si toutes les étendues sont sous contrôle, tous les testeurs travaillent de la même manière ; une étendue hors contrôle signale un opérateur en difficulté ou une instabilité de l'instrument.",
    "Les formules de la méthode des étendues (celle du classeur Excel) : R̄ = moyenne des étendues par opérateur, Xdiff = écart entre la plus grande et la plus petite moyenne d'opérateur, Rp = étendue des moyennes de pièces. EV = 5,15 · R̄ / 1,128 (d2 pour 2 essais). AV = √[(2,7 · Xdiff)² − EV²/20] (2,7 = 5,15/1,911 pour 3 opérateurs ; 20 = 10 pièces × 2 essais). PV = (Rp · 5,15)/3,18. R&R = √(EV² + AV²) et TV = √(R&R² + PV²). Le 5,15 correspond à ±2,575 écarts-types, soit 99 % de la population normale.",
    "Deux ratios se calculent : %R&R par rapport à l'intervalle de tolérance (c'est LE critère d'acceptation : R&R = 0,0398 mm face à une tolérance de 0,20 mm) et %R&R par rapport à la variation totale TV (utile si l'on veut évaluer la capacité du système à classer les pièces). Si %EV domine : l'instrument est en cause (instrument plus fin, meilleure prise de pièce). Si %AV domine : la formation des opérateurs est en cause (mode opératoire, gabarit de positionnement).",
  ],

  objectives: [
    "Vérifier que le système de mesure est capable avant d'installer les cartes de contrôle de la phase Control.",
    'Quantifier séparément la répétabilité (instrument) et la reproductibilité (opérateurs).',
    "Décider objectivement : conserver, surveiller ou remplacer l'instrument / former les opérateurs.",
    'Séparer la variation des pièces (PV) de celle du système de mesure (R&R).',
  ],

  whenToUse: [
    'En début de phase Control, avant de tracer la moindre carte de contrôle.',
    'Dès la phase Measure, avant de collecter les données du projet (pré-requis des mesures fiables).',
    "À chaque acquisition d'un nouvel instrument, et périodiquement (étalonnage + R&R annuel).",
    "Quand des décisions Conforme/Non-conforme sont prises sur la base de mesures proches des limites.",
  ],

  steps: [
    {
      title: 'Préparer l\u2019étude',
      description: 'Choisir 10 pièces couvrant la dispersion réelle du procédé, 3 opérateurs habituels, l\u2019instrument et sa résolution. Noter la cote nominale et l\u2019intervalle de tolérance.',
    },
    {
      title: 'Faire mesurer',
      description: 'Chaque opérateur mesure les 10 pièces (essai n°1), puis de nouveau les 10 pièces (essai n°2), dans un ordre différent, sans voir les résultats des autres.',
    },
    {
      title: 'Calculer les moyennes et étendues',
      description: 'Pour chaque opérateur : moyenne de chaque pièce (X), écart entre essais (R), puis Xa (moyenne générale) et Ra (étendue moyenne). Calculer Xdiff (écart entre moyennes d\u2019opérateurs) et Rp (étendue des moyennes de pièces).',
    },
    {
      title: 'Calculer EV, AV, R&R, PV, TV',
      description: 'EV = 5,15 · R̄ / 1,128 ; AV = √[(2,7 · Xdiff)² − EV²/20] ; R&R = √(EV² + AV²) ; PV = (Rp · 5,15)/3,18 ; TV = √(R&R² + PV²).',
    },
    {
      title: 'Calculer les pourcentages',
      description: '%EV, %AV, %R&R, %PV par rapport à la tolérance (et par rapport à TV). Comparer à la grille d\u2019acceptation.',
    },
    {
      title: 'Interpréter les graphiques',
      description: 'Graphe d\u2019interaction (lignes parallèles ?), carte des moyennes (au moins 50 % hors limites = système adéquat), carte des étendues (toutes sous contrôle = testeurs homogènes).',
    },
    {
      title: 'Décider et agir',
      description: '%R&R < 10 % : conserver. 10-30 % : à surveiller. > 30 % : défaillant — améliorer l\u2019instrument (si %EV dominant) ou former (si %AV dominant), puis refaire l\u2019étude.',
    },
  ],

  examples: [
    {
      title: 'Étude R&R — micromètre vertical, cote nominale 25 mm, tolérance 0,20 mm',
      origin: 'excel',
      sourceSheet: 'fiche mesure R&R',
      tables: [
        {
          caption: 'Mesures de l\u2019opérateur A (2 essais, 10 pièces, mm)',
          headers: ['Pièce', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
          rows: [
            ['Essai 1', '25,012', '25,041', '24,968', '25,086', '24,991', '25,055', '25,022', '24,974', '25,103', '25,008'],
            ['Essai 2', '25,018', '25,036', '24,975', '25,079', '24,998', '25,049', '25,028', '24,981', '25,096', '25,014'],
          ],
        },
        {
          caption: 'Résultats du calcul (opérateurs A, B, C)',
          headers: ['Grandeur', 'Valeur (mm)', 'Signification'],
          rows: [
            ['R̄ (étendue moyenne)', '0,0062', 'Dispersion moyenne des 2 essais'],
            ['Xdiff', '0,0106', 'Écart entre la moyenne de B (25,0327) et celle de C (25,0222)'],
            ['Rp', '0,1290', 'Étendue des moyennes de pièces (pièce 9 max 25,1003, pièce 3 min 24,9713)'],
            ['EV (répétabilité)', '0,0285', '5,15 · 0,0062 / 1,128'],
            ['AV (reproductibilité)', '0,0278', '√[(2,7 · 0,0106)² − EV²/20]'],
            ['R&R', '0,0398', '√(EV² + AV²)'],
            ['PV (variabilité pièce)', '0,2089', '5,15 · 0,129 / 3,18'],
            ['TV', '0,2127', '√(R&R² + PV²)'],
          ],
        },
        {
          caption: 'Grille d\u2019acceptation appliquée (tolérance 0,20 mm)',
          headers: ['Indicateur', 'Valeur', 'Critère', 'Verdict'],
          rows: [
            ['%EV / tolérance', '14,2 %', '—', 'Répétabilité médiocre'],
            ['%AV / tolérance', '13,9 %', '—', 'Reproductibilité médiocre'],
            ['%R&R / tolérance', '19,9 %', '10 % < %R&R < 30 %', 'Système de mesure à surveiller'],
            ['%R&R / TV', '18,7 %', '—', 'La pièce (98,2 % de TV) domine largement'],
          ],
        },
      ],
      note: "Avec %R&R = 19,9 % de la tolérance, le micromètre est en zone conditionnelle : on peut l'utiliser mais il faut le surveiller (étalonnage plus fréquent, formation des opérateurs, prise de pièce standardisée). La variabilité pièce (98,2 % de TV) montre que le procédé est bien plus dispersé que le système de mesure : la mesure reste discriminante pour piloter la production.",
    },
  ],

  quiz: [
    {
      id: 'msa-rr-1',
      prompt: 'Que mesure la répétabilité (EV) d\u2019un système de mesure ?',
      options: [
        'La dispersion entre les mesures de différents opérateurs sur la même pièce',
        'La dispersion des mesures répétées par le même opérateur sur la même pièce',
        'La dispersion des vraies valeurs des pièces',
        'La dérive de l\u2019étalonnage dans le temps',
      ],
      correctIndex: 1,
      explanation: 'EV = Equipment Variation : même opérateur, même pièce, essais répétés. C\u2019est la variabilité propre à l\u2019instrument (et à sa mise en œuvre par un même opérateur).',
    },
    {
      id: 'msa-rr-2',
      prompt: 'Que mesure la reproductibilité (AV) ?',
      options: [
        'La capacité de l\u2019instrument à retrouver la même valeur après étalonnage',
        'La dispersion entre opérateurs : B mesure-t-il la même pièce comme A ?',
        'La dispersion des moyennes de pièces',
        'La corrélation entre deux instruments différents',
      ],
      correctIndex: 1,
      explanation: 'AV = Appraiser Variation : la part de variabilité due au fait que l\u2019on change d\u2019opérateur. Une forte AV appelle une formation et un mode opératoire commun.',
    },
    {
      id: 'msa-rr-3',
      prompt: 'Avec %R&R = 19,9 % de la tolérance, quel est le verdict de la grille d\u2019acceptation ?',
      options: [
        'Système de mesure acceptable',
        'Système de mesure à surveiller (conditionnel)',
        'Système de mesure défaillant',
        'Aucun verdict : il faut refaire l\u2019étude',
      ],
      correctIndex: 1,
      explanation: 'La grille : < 10 % acceptable ; entre 10 et 30 % à surveiller ; > 30 % défaillant. 19,9 % est en zone conditionnelle : utiliser l\u2019instrument mais le surveiller.',
    },
    {
      id: 'msa-rr-4',
      prompt: 'Que signifie la constante 5,15 dans les formules EV, AV et PV ?',
      options: [
        'Le nombre d\u2019écarts types couvrant 99 % de la population (± 2,575 σ)',
        'Le nombre de pièces multiplié par le nombre d\u2019essais',
        'Un coefficient de sécurité industriel arbitraire',
        'La résolution minimale de l\u2019instrument',
      ],
      correctIndex: 0,
      explanation: '5,15 = 2 × 2,575 σ : l\u2019intervalle contenant 99 % des mesures d\u2019une loi normale. On multiplie l\u2019étendue moyenne par 5,15/d2 pour estimer cette largeur totale.',
    },
    {
      id: 'msa-rr-5',
      prompt: 'Sur le graphe d\u2019interaction opérateur/pièce, les 3 lignes se croisent. Conclusion ?',
      options: [
        'Tous les opérateurs ont la même méthode de mesure',
        'Le système de mesure est acceptable',
        'Un opérateur ou plus a une méthode de mesure différente',
        'Les pièces ne sont pas représentatives du procédé',
      ],
      correctIndex: 2,
      explanation: 'Lignes identiques = même méthode. Lignes qui se croisent ou divergent = méthode de mesure différente selon l\u2019opérateur : travail sur la formation et le mode opératoire.',
    },
    {
      id: 'msa-rr-6',
      prompt: 'La carte des moyennes de l\u2019étude R&R montre moins de la moitié des points hors limites. Que conclure ?',
      options: [
        'Le système de mesure distingue bien les pièces : adéquat',
        'Le système de mesure est insuffisant (ne discerne pas la variabilité pièce)',
        'Les opérateurs travaillent de la même manière',
        'L\u2019instrument doit être remplacé immédiatement',
      ],
      correctIndex: 1,
      explanation: 'Si au moins la moitié des moyennes sont hors limites de contrôle, le système "voit" la différence entre pièces. En dessous, la variabilité pièce se noie dans le bruit de mesure : système peu discriminant.',
    },
  ],
}
