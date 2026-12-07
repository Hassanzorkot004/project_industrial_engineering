import type { ToolContent } from '../types'

export const releveOperationsContent: ToolContent = {
  toolId: 'releve-operations',
  textOrigin: 'rédigé',

  simple:
    "Le relevé des opérations élémentaires est un tableau qui liste toutes les tâches d'une ligne de production, les affecte à un poste et les classe en VA (Valeur Ajoutée), NVAN (NVA nécessaire) ou NVA (gaspillage). Il alimente directement le diagramme Yamazumi et les simulations de rééquilibrage.",

  keyPoints: [
    'Chaque opération reçoit un temps standard Ts issu du chronométrage.',
    'Trois catégories : VA (transforme le produit), NVAN (nécessaire sans transformer), NVA (gaspillage à éliminer).',
    "L'affectation de poste permet de calculer automatiquement la charge de chaque poste.",
    `La colonne "Action Kaizen" identifie le potentiel d'amélioration de chaque opération.`,
    'La colonne "Poste Cible (Simulation)" permet de tester un rééquilibrage virtuel avant de le déployer.',
    'Le relevé est la source de données principale du Yamazumi.',
  ],

  deep: [
    "Le relevé des opérations élémentaires est le document de base de l'ingénierie de production. Il est construit à partir des chronométrages de terrain et recense toutes les opérations dans l'ordre de réalisation. Pour chaque opération, on indique le poste auquel elle est affectée, sa description précise, son type de tâche (manuelle, contrôle, machine…), sa catégorie (VA / NVAN / NVA) et son temps standard Ts.",
    "La classification VA / NVAN / NVA est l'acte analytique central. Une opération est VA si elle transforme physiquement le produit d'une façon que le client est prêt à payer (clipsage, vissage, soudure, pliage…). Elle est NVAN si elle est nécessaire au processus sans transformation (positionnement, réglage, contrôle obligatoire). Elle est NVA si elle peut être éliminée sans perdre de valeur (déplacement évitable, attente, ébavurage dû à un défaut fournisseur).",
    "La colonne 'Action Kaizen' traduit l'analyse en décisions concrètes. Pour chaque NVA ou NVAN, on indique l'action envisagée : 'Éliminer via kitting au poste' (OP-03), 'Masquer temps ou accélérer vérin' (OP-07), 'Remplacer par scan code-barres' (OP-16). Ces actions sont quantifiées en gain de temps et alimentent le plan d'amélioration Improve.",
    "La colonne 'Poste Cible (Simulation)' permet de tester un rééquilibrage virtuel : on change l'affectation de poste de certaines opérations et on observe l'impact sur les barres Yamazumi. Dans l'exemple, l'OP-08 (Monter capot de protection) est candidate au transfert du Poste 2 (goulot) vers le Poste 4 (sous-chargé), ce qui réduirait la charge du goulot de 7,5 s.",
  ],

  objectives: [
    'Inventorier toutes les opérations élémentaires avec leur temps standard et leur catégorie.',
    'Alimenter le diagramme Yamazumi avec des données précises.',
    "Identifier les opérations NVA candidates à l'élimination.",
    'Simuler des rééquilibrages de ligne avant de les déployer.',
  ],

  whenToUse: [
    'En phase Measure, pour construire la base de données des temps opératoires.',
    'En phase Improve, pour simuler et valider un rééquilibrage de ligne.',
    "Lors d'une modification de gamme ou d'introduction d'un nouveau produit.",
    'Comme document de référence pour la standardisation du travail.',
  ],

  steps: [
    {
      title: "Lister toutes les opérations dans l'ordre",
      description: 'Parcourir la ligne poste par poste et noter chaque opération élémentaire avec sa description précise.',
    },
    {
      title: 'Affecter chaque opération à un poste',
      description: 'Indiquer le poste de travail actuel de chaque opération.',
    },
    {
      title: 'Renseigner le type de tâche',
      description: 'Manuelle, contrôle, machine/attente, etc.',
    },
    {
      title: 'Classer en VA / NVAN / NVA',
      description: "Pour chaque opération, répondre à la question : cette tâche transforme-t-elle le produit d'une façon que le client valorise ?",
    },
    {
      title: 'Saisir le temps standard Ts',
      description: 'Reporter le Ts issu du chronométrage industriel (en secondes).',
    },
    {
      title: 'Renseigner les actions Kaizen',
      description: "Pour chaque NVA et NVAN, proposer une action d'amélioration et estimer le gain en temps.",
    },
    {
      title: 'Simuler le rééquilibrage',
      description: "Changer les affectations de poste pour les opérations candidates, recalculer les charges et vérifier l'équilibrage résultant.",
    },
  ],

  examples: [
    {
      title: 'Ligne assemblage — 20 opérations sur 5 postes',
      origin: 'excel',
      sourceSheet: 'Relevé Opérations',
      tables: [
        {
          caption: 'Extrait du relevé des opérations',
          headers: ['N° Op.', 'Poste', 'Description', 'Catégorie', 'Ts (s)', 'Action Kaizen'],
          rows: [
            ['OP-01', 'Poste 1', 'Prendre châssis et positionner sur gabarit', 'NVAN', '5,5', 'Rapprocher bac à portée de main (−2s)'],
            ['OP-02', 'Poste 1', 'Clipser les 4 pattes de fixation principales', 'VA', '12,0', 'Standard conforme'],
            ['OP-03', 'Poste 1', 'Déplacement vers étagère pour chercher joints', 'NVA', '4,5', 'Éliminer via kitting au poste'],
            ['OP-04', 'Poste 1', "Insérer joint d'étanchéité sur pourtour", 'VA', '6,0', 'Standard conforme'],
            ['OP-06', 'Poste 2', 'Visser 4 vis M5 au tournevis électrique', 'VA', '14,5', 'Standard conforme'],
            ['OP-07', 'Poste 2', 'Attendre descente vérin de sertissage', 'NVA', '5,0', 'Masquer temps ou accélérer vérin'],
            ['OP-08', 'Poste 2', 'Monter capot de protection supérieur', 'VA', '7,5', 'Transférer vers Poste 4 si besoin'],
            ['OP-09', 'Poste 2', 'Ébavurer bavure plastique occasionnelle', 'NVA', '4,0', 'Corriger moule fournisseur (→ 0 s)'],
            ['OP-16', 'Poste 4', 'Chercher stylo et cocher fiche suiveuse papier', 'NVA', '3,5', 'Remplacer par scan code-barres'],
            ['OP-17', 'Poste 4', 'Apposer étiquette conformité validée', 'VA', '4,0', 'Standard conforme'],
          ],
        },
        {
          caption: 'Part VA par poste (état actuel)',
          headers: ['Poste', 'Temps VA (s)', 'Temps total (s)', 'Part VA (%)'],
          rows: [
            ['Poste 1', '18,0', '28,0', '64,3 %'],
            ['Poste 2', '22,0', '35,0', '62,9 %'],
            ['Poste 3', '19,5', '29,0', '67,2 %'],
            ['Poste 4', '4,0', '21,0', '19,0 %'],
            ['Poste 5', '17,5', '24,0', '72,9 %'],
          ],
        },
      ],
      note: "Le Poste 4 (Contrôle Fonctionnel) n'a que 19 % de VA car il est dominé par des NVAN (branchement banc de test, cycle test). La NVA la plus facile à éliminer sur la ligne est l'OP-09 (ébavurage bavure) : c'est un problème fournisseur qui devrait être à 0 s.",
    },
  ],

  quiz: [
    {
      id: 'releve-1',
      prompt: 'Quelle est la différence entre NVAN et NVA dans le relevé des opérations ?',
      options: [
        'NVAN est une faute de frappe pour NVA',
        'NVAN = activité sans valeur mais nécessaire au processus (contrôle, réglage) ; NVA = gaspillage pur éliminable',
        'NVAN = gaspillage pur ; NVA = activité nécessaire',
        "Les deux désignent exactement le même type d'activité",
      ],
      correctIndex: 1,
      explanation: 'NVAN (NVA Nécessaire) = pas de valeur pour le client mais indispensable au process (ex. : contrôle qualité). NVA = gaspillage pur à éliminer (ex. : déplacement évitable, attente).',
    },
    {
      id: 'releve-2',
      prompt: 'À quoi sert la colonne "Poste Cible (Simulation)" dans le relevé des opérations ?',
      options: [
        'À noter le numéro du poste actuel',
        "À tester virtuellement un transfert d'opération vers un autre poste pour simuler un rééquilibrage",
        "À indiquer le poste de remplacement en cas d'absence d'opérateur",
        "À identifier la machine cible pour l'opération",
      ],
      correctIndex: 1,
      explanation: "La colonne Poste Cible (Simulation) permet de tester des transferts d'opérations sur papier avant de les déployer, afin d'optimiser l'équilibrage de ligne sans arrêter la production.",
    },
    {
      id: 'releve-3',
      prompt: "Dans l'exemple Excel, quelle opération du Poste 2 (goulot) est candidate au transfert vers le Poste 4 ?",
      options: [
        'OP-06 : Visser 4 vis M5',
        'OP-07 : Attendre descente vérin',
        'OP-08 : Monter capot de protection supérieur',
        'OP-09 : Ébavurer bavure plastique',
      ],
      correctIndex: 2,
      explanation: "L'OP-08 (7,5 s, VA) est identifiée comme candidate au transfert vers le Poste 4. Cela réduirait la charge du Poste 2 de 35 s à 27,5 s, en dessous du Takt Time de 30 s.",
    },
    {
      id: 'releve-4',
      prompt: 'Quelle source de données alimente principalement le relevé des opérations ?',
      options: [
        'Le plan de production ERP',
        'Les temps standards Ts issus du chronométrage industriel',
        'Les fiches de non-conformité qualité',
        'Le diagramme de Gantt du projet',
      ],
      correctIndex: 1,
      explanation: 'Le relevé des opérations est alimenté par les temps standards Ts du chronométrage. Ces Ts (en secondes) sont saisis dans le tableau pour calculer les charges de poste et construire le Yamazumi.',
    },
    {
      id: 'releve-5',
      prompt: 'Quel outil est directement alimenté par le relevé des opérations ?',
      options: ['Le diagramme SIPOC', 'La matrice SWOT', 'La charte de Yamazumi', "Le diagramme d'Ishikawa"],
      correctIndex: 2,
      explanation: 'Le relevé des opérations est la source de données directe du diagramme Yamazumi : les temps Ts par poste sont agrégés pour construire les barres empilées VA/NVAN/NVA.',
    },
  ],
}
