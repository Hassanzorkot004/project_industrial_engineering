import type { ToolContent } from '../types'

export const chronometrageContent: ToolContent = {
  toolId: 'chronometrage',
  textOrigin: 'rédigé',

  simple:
    "Le chronométrage industriel consiste à mesurer les temps réels des opérations élémentaires d'un cycle de travail pour en déduire un temps standard, base du calcul de la cadence et de la charge de travail. La grille de coefficients de repos (K) permet d'intégrer les contraintes physiques et d'environnement du poste.",

  keyPoints: [
    'On mesure au moins 10 cycles consécutifs pour obtenir une moyenne fiable.',
    "L'allure est un coefficient de jugement (100 % = rythme normal) qui ramène le temps observé à un temps de base Tn.",
    'Le coefficient K intègre les majorations de repos : besoins personnels, effort physique, posture, charge mentale, bruit, chaleur, aléas techniques.',
    'Temps standard Ts = Tn × (1 + K/100) : il représente le temps alloué à un opérateur moyen dans les conditions réelles du poste.',
    'Les temps machine (cycle automatique) ne supportent pas de majoration K (K = 0 %).',
    'La cadence horaire standard = 3 600 / Ts (pièces par heure).',
  ],

  deep: [
    "Le chronométrage est l'outil de base de la mesure du travail. Son objectif est de produire un temps standard (Ts) qui sert ensuite à équilibrer les postes (Yamazumi), calculer l'OEE, dimensionner les effectifs et fixer les cadences. Sans temps standard fiable, toute analyse de performance est biaisée.",
    "La mesure se déroule en deux temps : d'abord le relevé des temps observés sur 10 cycles (C1 à C10), puis leur correction par l'allure JA (Jugement d'Allure). Un opérateur qui travaille à 110 % produit un temps de base Tn inférieur à ce qu'on a mesuré ; à 90 %, Tn est supérieur. La formule est Tn = Temps observé × Allure / 100.",
    "Le coefficient K est calculé séparément dans la grille de repos. Il classe les contraintes du poste en sept catégories : base incompressible (besoins personnels + fatigue de base), effort physique, posture, monotonie, charge mentale, environnement (température, bruit, éclairage) et aléas techniques. La somme des taux donne K. Dans l'exemple Excel, le poste Assemblage / Usinage affiche K = 37 % à cause d'une manutention lourde (15 à 25 kg), d'une posture bras levés, d'une très haute précision visuelle et d'une température élevée.",
    "Le temps standard final intègre à la fois la performance réelle de l'opérateur (allure) et les besoins physiologiques et techniques du poste (K). C'est ce temps que l'on place sur le diagramme Yamazumi et que l'on compare au Takt Time.",
  ],

  objectives: [
    'Mesurer objectivement les temps élémentaires de chaque opération.',
    'Calculer un temps standard fiable intégrant performance et conditions de travail.',
    "Fournir la base de données nécessaire à l'équilibrage des postes et au calcul de cadence.",
    "Identifier les opérations longues candidates à l'amélioration Kaizen.",
  ],

  whenToUse: [
    "En phase Measure, pour caractériser l'état actuel d'un cycle de production.",
    "Avant tout équilibrage de ligne (Yamazumi) ou calcul d'OEE.",
    "Lors de la création d'un nouveau poste ou de la modification d'une gamme.",
    'Pour vérifier que les temps alloués en ERP correspondent à la réalité terrain.',
  ],

  steps: [
    {
      title: "Préparer l'observation",
      description: "Choisir le poste, décomposer le cycle en opérations élémentaires, noter le type (Manuel / Machine) et informer l'opérateur.",
    },
    {
      title: 'Calculer le coefficient K',
      description: 'Remplir la grille de coefficients de repos en sélectionnant le niveau de chaque critère (effort, posture, bruit, etc.).',
    },
    {
      title: 'Relever 10 cycles',
      description: 'Chronométrer chaque opération élémentaire sur 10 cycles consécutifs et noter les temps en secondes.',
    },
    {
      title: "Évaluer l'allure",
      description: "Estimer l'allure JA (%) de l'opérateur pendant l'observation (100 % = rythme normal de référence).",
    },
    {
      title: 'Calculer le temps de base Tn',
      description: 'Tn = Moyenne des temps observés × Allure / 100. Pour les temps machine, Tn = temps observé (K = 0 %).',
    },
    {
      title: 'Calculer le temps standard Ts',
      description: 'Ts = Tn × (1 + K / 100) pour les opérations manuelles. Ts = Tn pour les opérations machine.',
    },
    {
      title: 'Calculer la cadence et valider',
      description: 'Cadence horaire = 3 600 / Ts total. Comparer à la demande client et valider avec le responsable méthodes.',
    },
  ],

  examples: [
    {
      title: 'Poste Assemblage / Usinage — Feuille de chronométrage (10 cycles)',
      origin: 'excel',
      sourceSheet: 'Chronometrage 10 Cycles (s)',
      tables: [
        {
          caption: 'Résultat du chronométrage (K = 37 % calculé sur la grille de repos)',
          headers: ['N°', 'Opération', 'Type', 'Allure JA', 'Moy. obs. (s)', 'Tn (s)', 'K (%)', 'Ts (s)'],
          rows: [
            ['1', 'Prendre brut et positionner en montage', 'Manuel', '105 %', '4,11', '4,32', '37 %', '5,91'],
            ['2', 'Lancer cycle et usinage automatique', 'Machine', '100 %', '15,00', '15,00', '0 %', '15,00'],
            ['3', 'Débrider, souffler et évacuer pièce', 'Manuel', '95 %', '5,40', '5,13', '37 %', '7,03'],
            ['4', 'Contrôle dimensionnel au calibre', 'Manuel', '100 %', '3,82', '3,82', '37 %', '5,23'],
            ['TOTAL', '', '', '', '28,33', '28,27', '', '33,17'],
          ],
        },
        {
          caption: 'Grille de coefficients de repos — Poste Assemblage / Usinage (extrait)',
          headers: ['Catégorie', 'Critère retenu', 'Taux (%)'],
          rows: [
            ['Base incompressible', 'Besoins personnels (5 %) + Fatigue de base (4 %)', '9,0'],
            ['Effort physique', 'Lourd 15–25 kg', '9,0'],
            ['Posture', 'Bras levés / Contraint', '7,0'],
            ['Charge mentale', 'Très haute précision', '5,0'],
            ['Environnement', 'Chaud (>28 °C) + Modéré 70–80 dB', '4,0'],
            ['Aléas techniques', 'Faibles (2 %)', '2,0'],
            ['TOTAL K', '', '37,0'],
          ],
        },
      ],
      note: "La cadence horaire standard obtenue est 3 600 / 33,17 ≈ 108,5 pièces/heure, soit 55,3 cmin/pièce. Le temps machine (op. 2) n'est pas majoré par K.",
    },
  ],

  quiz: [
    {
      id: 'chrono-1',
      prompt: "Que représente l'allure JA lors d'un chronométrage ?",
      options: [
        'Le nombre de cycles observés',
        "Un coefficient de jugement de la vitesse de travail de l'opérateur par rapport au rythme normal",
        'Le coefficient de repos K du poste',
        'Le taux de rebuts observé pendant la mesure',
      ],
      correctIndex: 1,
      explanation: "L'allure JA exprime la vitesse de travail observée par rapport à une référence (100 % = rythme normal). Elle sert à ramener le temps observé à un temps de base Tn.",
    },
    {
      id: 'chrono-2',
      prompt: 'Quelle est la formule du temps standard Ts pour une opération manuelle ?',
      options: [
        'Ts = Tn / (1 + K/100)',
        'Ts = Tn × K',
        'Ts = Tn × (1 + K/100)',
        'Ts = Temps observé × Allure',
      ],
      correctIndex: 2,
      explanation: 'Ts = Tn × (1 + K/100). Le coefficient K majore le temps de base pour tenir compte des besoins physiologiques et des conditions de travail.',
    },
    {
      id: 'chrono-3',
      prompt: "Quel coefficient K applique-t-on au temps d'un cycle machine automatique ?",
      options: ['K = 37 %', 'K = 0 %', 'K = 100 %', 'Le même K que pour les opérations manuelles'],
      correctIndex: 1,
      explanation: "Un temps machine (cycle automatique) n'est pas soumis à la fatigue de l'opérateur. On lui applique K = 0 %, donc Ts = Tn.",
    },
    {
      id: 'chrono-4',
      prompt: 'Combien de cycles consécutifs relève-t-on en général pour un chronométrage industriel fiable ?',
      options: ['2 cycles', '5 cycles', '10 cycles', '50 cycles'],
      correctIndex: 2,
      explanation: "10 cycles est la pratique standard : elle donne une moyenne représentative tout en restant réaliste en termes de temps d'observation.",
    },
    {
      id: 'chrono-5',
      prompt: "Dans l'exemple Excel, quel est le temps standard total du cycle (Ts) ?",
      options: ['28,27 s', '33,17 s', '15,00 s', '4,11 s'],
      correctIndex: 1,
      explanation: 'Le Ts total du cycle est 33,17 s, ce qui donne une cadence horaire standard de ≈ 108,5 pièces/heure.',
    },
  ],
}
