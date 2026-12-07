import type { ToolContent } from '../types'

export const tpmContent: ToolContent = {
  toolId: 'tpm',
  textOrigin: 'rédigé',

  simple:
    "La TPM (Total Productive Maintenance) est une démarche d'amélioration de la performance des équipements qui implique tous les acteurs — opérateurs, maintenance, méthodes — pour éliminer les six grandes pertes machines. Elle s'appuie sur un audit de maturité (ADEPA-CETIM), l'analyse des coûts de défaillance, l'étude de fiabilité et un plan d'affectation des opérations de maintenance sur cinq niveaux.",

  keyPoints: [
    'TPM = Total Productive Maintenance : implication totale (tous niveaux), productive (améliorer la production), maintenance (fiabiliser les équipements).',
    'Objectif zéro panne, zéro défaut, zéro accident par une maintenance proactive et participative.',
    "L'audit ADEPA-CETIM (93 questions, 8 thèmes) évalue la maturité du service maintenance de 0 % (Critique) à 100 %.",
    'Cinq niveaux de maintenance : N1 (opérateur/autonome) → N2 (technicien) → N3 (spécialiste) → N4 (équipe atelier) → N5 (constructeur).',
    "L'étude de fiabilité R(t) détermine la périodicité optimale de remplacement préventif pour maintenir R(t) ≥ 90 %.",
    "L'analyse des coûts de défaillance (Pareto par sous-système) priorise les interventions par impact financier.",
  ],

  deep: [
    "La TPM a été développée au Japon par Seiichi Nakajima dans les années 1970, à partir des concepts de maintenance préventive américains enrichis par les pratiques participatives japonaises. L'idée centrale est que la maintenance ne peut pas être uniquement l'affaire des services maintenance : les opérateurs de production doivent eux-mêmes prendre en charge la maintenance de premier niveau (nettoyage, graissage, contrôle visuel) sur leurs équipements. C'est la maintenance autonome.",
    "L'audit ADEPA-CETIM (développé par deux organismes techniques français) évalue le service maintenance sur 8 thèmes : gestion des équipements, maintenance 1er/2ème/3ème niveau, gestion des stocks pièces de rechange, gestion des travaux, analyse fiabilité/disponibilité, analyse des coûts, planification, base de données. Chaque question est cotée de 0 (Fausse) à 3 (VRAI). Un score global de 0 % indique un département maintenance à construire de zéro.",
    "L'étude de fiabilité R(t) est une analyse quantitative. Sur un groupe de N0 équipements suivis, on enregistre le nombre de défaillances par intervalle de temps. On calcule le taux de défaillance λ(t) = Nb défaillances / (Nb en service × Δt) et la fonction de fiabilité R(t) = Nb sans défaillance / N0 initial. Dans l'exemple Excel (14 doigts de préhension), le taux λ(t) augmente de 4,76×10⁻⁴/h à 66,67×10⁻⁴/h : c'est une loi de vieillissement, et un remplacement préventif est envisageable. En fixant R(t) ≥ 90 %, on détermine une périodicité de 210 h ≈ 13 jours ouvrés.",
    "Le plan de maintenance sur cinq niveaux (référentiel NF X 60-000) répartit toutes les opérations de maintenance entre les acteurs selon leur complexité. N1 (opérateur) : nettoyage, niveau d'huile, remplacement d'ampoule. N2 (technicien maintenance) : échange standard de pièces d'usure. N3 (spécialiste) : diagnostic complexe, calibration. N4 (équipe encadrée) : révision partielle. N5 (constructeur/sous-traitant) : rénovation lourde. Dans l'exemple, 61 % de la charge annuelle (180 h/an) est en N1, montrant l'importance de la maintenance autonome.",
  ],

  objectives: [
    'Améliorer la disponibilité et la fiabilité des équipements (OEE).',
    'Réduire les coûts de maintenance correctifs par une approche préventive et prédictive.',
    'Impliquer les opérateurs dans la maintenance autonome de leurs équipements.',
    'Structurer et planifier les interventions de maintenance sur cinq niveaux.',
  ],

  whenToUse: [
    "En phase Improve, pour améliorer durablement la disponibilité d'un équipement critique.",
    "Quand l'OEE révèle que la Disponibilité est la composante la plus dégradée.",
    "Lors du lancement d'une démarche Lean pour sécuriser la performance des équipements.",
    'Après un chantier 5S, comme étape suivante dans la feuille de route Lean.',
  ],

  steps: [
    {
      title: "Réaliser l'audit ADEPA-CETIM",
      description: 'Évaluer le niveau de maturité du service maintenance sur 8 thèmes (93 questions). Identifier les thèmes les plus défaillants pour prioriser les actions.',
    },
    {
      title: 'Analyser les coûts de défaillance par sous-système',
      description: 'Recenser toutes les interventions correctives. Calculer le coût total (MO + pièces + indisponibilité) par sous-système. Tracer le Pareto pour prioriser.',
    },
    {
      title: "Réaliser l'étude de fiabilité R(t)",
      description: 'Sur les équipements/composants à forte criticité, calculer λ(t) et R(t). Déterminer la périodicité de remplacement préventif pour maintenir R(t) ≥ 90 %.',
    },
    {
      title: 'Établir le plan de maintenance sur 5 niveaux',
      description: 'Pour chaque équipement, lister toutes les opérations de maintenance, les affecter à un niveau N1–N5 et calculer la charge annuelle par acteur.',
    },
    {
      title: 'Lancer la maintenance autonome (N1)',
      description: 'Former les opérateurs aux opérations N1 : nettoyage-inspection, graissage, contrôles visuels. Créer les standards et les fiches de route quotidiennes.',
    },
    {
      title: 'Mettre en place le planning préventif (N2–N4)',
      description: 'Planifier les interventions N2, N3 et N4 en tenant compte du planning de production. Lancer les gammes de maintenance préventive.',
    },
    {
      title: 'Mesurer et améliorer',
      description: "Suivre l'OEE et les coûts de défaillance mensuellement. Réitérer l'audit ADEPA-CETIM annuellement pour mesurer la progression.",
    },
  ],

  examples: [
    {
      title: 'TPM — Audit ADEPA-CETIM, coûts de défaillance et fiabilité',
      origin: 'excel',
      sourceSheet: '1_Audit_ADEPA_CETIM',
      tables: [
        {
          caption: "Résultats de l'audit ADEPA-CETIM (état initial à 0 %)",
          headers: ["Thème d'audit", 'Nb questions', 'Score', 'Taux', 'Niveau'],
          rows: [
            ['1. Gestion des équipements', '15', '0/45', '0 %', 'Critique'],
            ['2. Maintenance 1er/2ème/3ème niveau', '8', '0/24', '0 %', 'Critique'],
            ['3. Gestion des stocks pièces de rechange', '14', '0/42', '0 %', 'Critique'],
            ['4. Gestion des travaux', '12', '0/36', '0 %', 'Critique'],
            ['5. Analyse fiabilité/disponibilité', '13', '0/39', '0 %', 'Critique'],
            ['6. Analyse des coûts', '10', '0/30', '0 %', 'Critique'],
            ['7. Planification', '12', '0/36', '0 %', 'Critique'],
            ['8. Base de données', '9', '0/27', '0 %', 'Critique'],
            ['TOTAL', '93', '0/279', '0 %', 'Critique'],
          ],
        },
        {
          caption: 'Coûts de défaillance — Robot de peinture (extrait Pareto)',
          headers: ['Repère', 'Sous-système', 'Nb pannes', 'Coût défaillance (DT)', 'Part (%)'],
          rows: [
            ['R5', 'Nez', '2', '12 505', '29,1 %'],
            ['R4', 'Poignée de programmation', '3', '11 186', '26,0 %'],
            ['R1', 'Pistolet de peinture', '2', '5 125', '11,9 %'],
            ['R10', 'Carte C1', '1', '4 414', '10,3 %'],
            ['R2', 'Vérins', '1', '4 391', '10,2 %'],
            ['TOTAL', 'Robot complet', '13', '43 046', '100 %'],
          ],
        },
        {
          caption: 'Étude de fiabilité — 14 doigts de préhension',
          headers: ['Intervalle (h)', 'En service début', 'Défaillances', 'λ(t) (×10⁻⁴/h)', 'R(t) (%)'],
          rows: [
            ['0–150', '14', '1', '4,76', '92,9 %'],
            ['150–300', '13', '2', '10,26', '78,6 %'],
            ['300–450', '11', '4', '24,24', '50,0 %'],
            ['450–600', '7', '5', '47,62', '14,3 %'],
            ['600–750', '2', '2', '66,67', '0,0 %'],
          ],
        },
        {
          caption: 'Plan de maintenance — Répartition par niveau (extrait)',
          headers: ['Niveau', 'Acteur', 'Nb opérations', 'Charge annuelle (h)', 'Part (%)'],
          rows: [
            ['N1', 'Opérateur de production (TPM)', '4', '180,0', '61,0 %'],
            ['N2', 'Technicien de maintenance', '3', '20,0', '6,8 %'],
            ['N3', 'Technicien spécialisé', '2', '15,0', '5,1 %'],
            ['N4', 'Équipe atelier / Spécialiste', '2', '40,0', '13,6 %'],
            ['N5', 'Constructeur / Sous-traitant', '1', '40,0', '13,6 %'],
            ['TOTAL', '', '12', '295,0', '100 %'],
          ],
        },
      ],
      note: "L'audit ADEPA-CETIM à 0 % indique un point de départ : tout est à construire. Les sous-systèmes R5 (Nez) et R4 (Poignée) représentent 55 % du coût total de défaillance du robot : ce sont les premières cibles. La périodicité de remplacement préventif des doigts de préhension est fixée à 13 jours ouvrés (R(t) ≥ 90 %).",
    },
  ],

  quiz: [
    {
      id: 'tpm-1',
      prompt: 'Que signifie le "T" de TPM ?',
      options: [
        'Technical (maintenance technique)',
        'Total (implication de tous les acteurs — opérateurs, maintenance, méthodes)',
        'Targeted (maintenance ciblée sur les équipements critiques)',
        'Time-based (maintenance basée uniquement sur des intervalles de temps)',
      ],
      correctIndex: 1,
      explanation: `"Total" signifie l'implication de tous : tous les équipements, tous les niveaux hiérarchiques, toutes les phases du cycle de vie. Les opérateurs de production participent activement à la maintenance de premier niveau (autonome).`,
    },
    {
      id: 'tpm-2',
      prompt: "Dans l'étude de fiabilité de l'exemple Excel, que révèle l'évolution du taux de défaillance λ(t) ?",
      options: [
        'Le taux est constant : les doigts tombent en panne de façon aléatoire',
        'Le taux diminue : les doigts sont rodés et deviennent plus fiables avec le temps',
        'Le taux augmente fortement : les doigts vieillissent et usent, un remplacement préventif est envisageable',
        'Le taux est nul : les doigts ne tombent jamais en panne',
      ],
      correctIndex: 2,
      explanation: "λ(t) augmente de 4,76×10⁻⁴/h à 66,67×10⁻⁴/h : c'est une loi de vieillissement (phase d'usure de la courbe en baignoire). Le remplacement préventif systématique est envisageable et économiquement justifié.",
    },
    {
      id: 'tpm-3',
      prompt: "Dans l'analyse des coûts de défaillance du robot de peinture, quels sont les deux sous-systèmes les plus coûteux ?",
      options: [
        'R6 (Fusibles) et R8 (Limiteur de pression)',
        'R5 (Nez) et R4 (Poignée de programmation)',
        'R1 (Pistolet) et R2 (Vérins)',
        'R9 (Connexions) et R10 (Carte C1)',
      ],
      correctIndex: 1,
      explanation: 'R5 (Nez) représente 29,1 % du coût total (12 505 DT) et R4 (Poignée) 26,0 % (11 186 DT). Ensemble, ils représentent 55 % du coût total de défaillance. Ce sont les premières cibles de la démarche TPM.',
    },
    {
      id: 'tpm-4',
      prompt: 'Que fait un opérateur de production dans le cadre de la maintenance de Niveau 1 (N1) ?',
      options: [
        "Remplacer les composants électroniques de l'automate",
        "Réaliser la révision complète de l'équipement",
        'Effectuer le nettoyage-inspection, le graissage et les contrôles visuels quotidiens',
        'Contacter le constructeur pour toute intervention',
      ],
      correctIndex: 2,
      explanation: "N1 = maintenance autonome réalisée par l'opérateur de production : nettoyage, contrôle des niveaux, graissage, remplacement de consommables simples. Pas d'outillage spécialisé ni de démontage. Dans l'exemple, N1 représente 61 % de la charge annuelle.",
    },
    {
      id: 'tpm-5',
      prompt: "À quoi sert l'audit ADEPA-CETIM dans une démarche TPM ?",
      options: [
        "À calculer automatiquement l'OEE de tous les équipements",
        'À évaluer la maturité du service maintenance sur 8 thèmes et identifier les axes de progrès prioritaires',
        "À remplacer l'AMDEC pour l'analyse des modes de défaillance",
        "À certifier l'entreprise selon la norme ISO 55001",
      ],
      correctIndex: 1,
      explanation: "L'audit ADEPA-CETIM (93 questions, 8 thèmes) évalue le niveau de maturité du service maintenance. Un score de 0 % indique tout à construire. Il sert de point de départ pour prioriser les actions et mesurer la progression annuellement.",
    },
  ],
}
