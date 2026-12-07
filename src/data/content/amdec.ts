import type { ToolContent } from '../types'

export const amdecContent: ToolContent = {
  toolId: 'amdec',
  textOrigin: 'rédigé',

  simple:
    "L'AMDEC (Analyse des Modes de Défaillance, de leurs Effets et de leur Criticité) — FMEA en anglais — est une méthode préventive qui analyse, pour chaque composant d'un système, les modes de défaillance possibles, leurs effets et leurs causes, puis calcule un Indice de Priorité du Risque (IPR = Gravité × Fréquence × Détectabilité) pour prioriser les actions.",

  keyPoints: [
    "IPR = G × F × D : Gravité (impact sur le système/client), Fréquence (probabilité d'occurrence), Détectabilité (facilité à détecter avant impact).",
    "Seuils d'action : IPR < 12 → RAS ; 12 ≤ IPR ≤ 18 → Limite acceptable ; IPR > 18 → Action requise.",
    "Trois types d'AMDEC : Produit (conception), Processus (gamme de fabrication), Machine (équipements).",
    "Pour chaque mode de défaillance retenu, une action est définie, puis on recalcule l'IPR après action.",
    "L'AMDEC Machine est liée à la maintenance préventive : elle identifie les défaillances à inclure dans les gammes TPM.",
    "L'AMDEC se construit en équipe pluridisciplinaire (méthodes, production, maintenance, qualité).",
  ],

  deep: [
    "L'AMDEC a été développée par l'armée américaine dans les années 1950 (procédure MIL-P-1629) puis adoptée massivement par l'industrie automobile (norme AIAG). Elle est aujourd'hui exigée dans les plans de contrôle des équipementiers automobiles et dans toutes les démarches de conception robuste. Son principe est de prévoir les défaillances avant qu'elles surviennent, plutôt que de les subir.",
    "L'IPR combine trois cotations. La Gravité (G) évalue l'impact de la défaillance sur le client ou la sécurité (1 = négligeable, 10 = catastrophique). La Fréquence (F) évalue la probabilité d'occurrence (1 = très rare, 10 = très fréquent). La Détectabilité (D) évalue la facilité à détecter la défaillance avant qu'elle produise son effet (1 = détection quasi certaine, 10 = pratiquement indétectable). Un IPR élevé vient souvent d'une mauvaise détectabilité plus que d'une forte fréquence.",
    "Dans l'exemple Excel (AMDEC Machine sur une presse à coulée sous pression, système de graissage centralisé), les IPR calculés sont modérés (3 à 9), inférieurs au seuil d'action de 18. Cela indique un système bien maintenu mais dont les actions préventives (MPT = Maintenance Préventive Technique, MPH = Maintenance Préventive Hydraulique) doivent être maintenues. Les actions définies concernent le contrôle fonctionnel du moteur, la vérification des flexibles et l'état des colonnes de guidage.",
    "L'AMDEC est un document vivant : il doit être mis à jour après chaque modification de conception ou de gamme, et systématiquement révisé lors d'un événement 8D (D7). Dans le cadre DMAIC, l'AMDEC intervient à la fois en phase Analyze (pour comprendre les modes de défaillance actuels) et en phase Control (pour s'assurer que les nouvelles solutions n'introduisent pas de nouveaux risques).",
  ],

  objectives: [
    "Identifier de façon exhaustive les modes de défaillance potentiels d'un système.",
    "Évaluer et prioriser les risques par l'Indice de Priorité du Risque (IPR).",
    'Définir des actions préventives pour les défaillances à IPR élevé.',
    'Fournir la base des plans de surveillance et des gammes de maintenance préventive.',
  ],

  whenToUse: [
    "En phase de conception pour l'AMDEC Produit.",
    "Lors de la création ou modification d'une gamme de fabrication pour l'AMDEC Processus.",
    "En phase Analyze/Control du DMAIC pour l'AMDEC Machine.",
    "Lors d'un 8D en D7, pour mettre à jour les risques connus après une action corrective.",
  ],

  steps: [
    {
      title: "Définir le périmètre et constituer l'équipe",
      description: 'Choisir le système, sous-système ou processus à analyser. Réunir les experts concernés (méthodes, maintenance, qualité, production).',
    },
    {
      title: 'Décomposer le système en éléments',
      description: "Lister tous les composants ou étapes du processus. Chaque ligne de l'AMDEC correspond à un élément.",
    },
    {
      title: 'Identifier les modes de défaillance',
      description: 'Pour chaque élément, lister tous les modes de défaillance possibles (ce qui peut cesser de fonctionner).',
    },
    {
      title: 'Analyser les effets et les causes',
      description: "Pour chaque mode de défaillance, identifier l'effet sur le système/client et la ou les causes possibles.",
    },
    {
      title: 'Coter G, F et D',
      description: "Attribuer une note de 1 à 10 pour la Gravité, la Fréquence et la Détectabilité. Calculer l'IPR = G × F × D.",
    },
    {
      title: 'Définir les actions pour IPR > 18',
      description: 'Pour chaque défaillance à IPR élevé, définir une action préventive ou corrective avec un responsable et un délai.',
    },
    {
      title: "Recalculer l'IPR après action et mettre à jour",
      description: "Après mise en œuvre des actions, réévaluer G, F et D pour calculer l'IPR résiduel. Mettre à jour le document régulièrement.",
    },
  ],

  examples: [
    {
      title: 'AMDEC Machine — Presse à coulée sous pression (système de graissage centralisé)',
      origin: 'excel',
      sourceSheet: 'AMDEC',
      tables: [
        {
          caption: 'Extrait des modes de défaillance analysés',
          headers: ['Élément', 'Fonction', 'Mode de défaillance', 'Cause', 'Effet', 'G', 'F', 'D', 'IPR', 'Action préventive'],
          rows: [
            ['Moteur électrique', 'Transformer énergie', 'Pas de rotation', "Pas d'alimentation", 'Graissage arrêté', '2', '2', '2', '8', 'MPT : contrôle moteur + armoire électrique'],
            ['Moteur électrique', 'Transformer énergie', 'Surchauffe moteur', 'Détérioration fusibles', 'Déclenchement disjoncteur', '3', '1', '3', '9', '(inclus dans MPT)'],
            ['Pompe de graissage', 'Assurer débit huile OG 220', 'Baisse de débit', 'Détérioration flexibles', 'Usure colonnes, vérins', '3', '1', '2', '6', 'MPH : contrôle lubrification centralisée'],
            ['Pompe de graissage', 'Assurer débit huile OG 220', 'Arrêt de débit', 'Blocage/détérioration pompe', 'Grippage coussinets', '3', '1', '1', '3', 'MPH : contrôle lubrification'],
            ['Manomètre de pression', 'Mesurer pression graissage', 'Ne réagit pas', 'Usure', 'Problème de suivi préventif', '2', '2', '2', '8', 'MPT : contrôle manomètres et connecteurs'],
            ['Flexibles hydrauliques', 'Déplacer huile OG 220', 'Déchirure flexible', 'Usure et fatigue', 'Alarme machine 48', '2', '2', '2', '8', 'MPT : contrôle état tuyaux et flexibles'],
          ],
        },
        {
          caption: "Règle d'interprétation des IPR",
          headers: ['Plage IPR', 'Interprétation', 'Action'],
          rows: [
            ['IPR < 12', 'Risque faible', 'RAS — maintenir la surveillance existante'],
            ['12 ≤ IPR ≤ 18', "À la limite de l'acceptable", 'Surveiller et envisager une amélioration'],
            ['IPR > 18', 'Risque inacceptable', "Action requise : améliorer le moyen ou l'installation"],
          ],
        },
      ],
      note: "Tous les IPR calculés sont inférieurs à 12, ce qui indique que le système de graissage est bien maintenu. La détectabilité (D) reste la cotation la plus actionnable : améliorer les moyens de détection (capteurs, surveillance en ligne) est souvent plus rapide qu'agir sur la fréquence ou la gravité.",
    },
  ],

  quiz: [
    {
      id: 'amdec-1',
      prompt: "Quelle est la formule de l'Indice de Priorité du Risque (IPR) ?",
      options: [
        'IPR = Gravité + Fréquence + Détectabilité',
        'IPR = Gravité × Fréquence × Détectabilité',
        'IPR = Gravité × Fréquence / Détectabilité',
        'IPR = (Gravité + Fréquence) × Détectabilité',
      ],
      correctIndex: 1,
      explanation: "IPR = G × F × D. C'est un produit, pas une somme : une note très élevée sur un seul facteur fait exploser l'IPR. Une Détectabilité de 10 (défaillance indétectable) multiplie l'IPR par 10.",
    },
    {
      id: 'amdec-2',
      prompt: 'Que signifie une cotation D = 10 pour la Détectabilité ?',
      options: [
        'La défaillance est très facile à détecter',
        'La défaillance est pratiquement indétectable avant de produire son effet',
        'La défaillance survient 10 fois par an',
        'La gravité de la défaillance est maximale',
      ],
      correctIndex: 1,
      explanation: "D = 10 signifie que la défaillance est pratiquement indétectable. C'est la cotation la plus défavorable. D = 1 signifie qu'on la détecte quasi certainement avant tout impact.",
    },
    {
      id: 'amdec-3',
      prompt: "Dans l'exemple Excel, quel seuil d'IPR déclenche une action obligatoire ?",
      options: ['IPR > 5', 'IPR > 12', 'IPR > 18', 'IPR > 50'],
      correctIndex: 2,
      explanation: "Dans l'AMDEC Machine de l'Excel : IPR < 12 → RAS ; 12 ≤ IPR ≤ 18 → Limite acceptable ; IPR > 18 → Action requise. Tous les IPR de l'exemple sont < 12.",
    },
    {
      id: 'amdec-4',
      prompt: "Quels sont les trois types d'AMDEC ?",
      options: [
        'AMDEC Qualité, AMDEC Sécurité, AMDEC Coût',
        'AMDEC Produit, AMDEC Processus, AMDEC Machine',
        'AMDEC Define, AMDEC Measure, AMDEC Analyze',
        'AMDEC Court terme, AMDEC Moyen terme, AMDEC Long terme',
      ],
      correctIndex: 1,
      explanation: "On distingue l'AMDEC Produit (risques de conception), l'AMDEC Processus (risques liés à la gamme de fabrication) et l'AMDEC Machine (risques de défaillance des équipements, liée à la maintenance préventive).",
    },
    {
      id: 'amdec-5',
      prompt: 'Quand doit-on mettre à jour un document AMDEC ?',
      options: [
        'Une seule fois lors de sa création initiale',
        "Après chaque modification de conception ou de gamme, et en D7 d'un 8D",
        'Uniquement lors des audits qualité annuels',
        'Après chaque arrêt machine, même mineur',
      ],
      correctIndex: 1,
      explanation: "L'AMDEC est un document vivant : il doit être révisé après chaque modification du système analysé et systématiquement mis à jour en D7 d'un 8D pour intégrer les nouvelles connaissances sur les modes de défaillance.",
    },
  ],
}
