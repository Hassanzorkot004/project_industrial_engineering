import type { ToolContent } from '../types'

export const eightDContent: ToolContent = {
  toolId: '8d',
  textOrigin: 'rédigé',

  simple:
    "La méthode 8D (Eight Disciplines) est une démarche structurée de résolution de problèmes en huit étapes : constituer l'équipe, décrire le problème, contenir immédiatement, analyser les causes racines, définir et mettre en œuvre les actions correctives, prévenir la récidive et féliciter l'équipe.",

  keyPoints: [
    'D0 : Évaluation initiale — le problème justifie-t-il un 8D ? (récurrence, impact client, sécurité, coût élevé).',
    'D1 : Équipe pluridisciplinaire avec un pilote, un sponsor et des experts techniques.',
    'D2 : Description précise du problème par la méthode QQOQCCP (Quoi, Qui, Où, Quand, Comment, Combien, Pourquoi).',
    "D3 : Actions de sécurisation immédiates pour contenir le problème avant d'en trouver la cause.",
    'D4 : Analyse des causes racines avec Ishikawa + 5 Pourquoi (occurrence et non-détection).',
    "D5 & D6 : Actions correctives permanentes définies et mises en œuvre, avec vérification d'efficacité.",
    'D7 : Prévention de la récidive : mise à jour des standards, AMDEC, plans de surveillance.',
    "D8 : Clôture formelle et reconnaissance de l'équipe.",
  ],

  deep: [
    "La méthode 8D (aussi appelée G8D ou Global 8D) a été formalisée par Ford Motor Company dans les années 1980 comme réponse structurée aux problèmes qualité récurrents. Elle est aujourd'hui exigée par de nombreux donneurs d'ordre automobiles et industriels dans leurs cahiers des charges fournisseurs (norme IATF 16949). Un 8D bien conduit ne se contente pas de corriger le symptôme : il s'attaque aux causes racines et systémiques.",
    "La distinction D3 / D5 est fondamentale. D3 (actions immédiates de sécurisation) vise à protéger le client ou la production le plus vite possible : tri des stocks, blocage des lots, contrôle 100 %. Ces actions sont temporaires et coûteuses. D5 & D6 (actions correctives permanentes) traitent les causes racines identifiées en D4 : modification de gamme, outillage, standard, formation. Lever les actions D3 sans avoir validé l'efficacité de D5 est une erreur fréquente.",
    "D7 est souvent négligé mais c'est l'étape qui transforme une résolution de problème ponctuelle en apprentissage organisationnel. Elle demande de mettre à jour tous les documents impactés : AMDEC processus/produit, plan de surveillance, instructions de travail, gammes de contrôle, formations. Elle impose aussi de déployer les leçons apprises sur les produits et machines similaires ('horizontalisation').",
    "Le suivi d'avancement D5/D6 est clé : l'exemple Excel indique un tableau qui calcule automatiquement le pourcentage d'actions soldées et conditionne la levée des sécurisations D3 à l'atteinte de 100 %. Ce point évite de clôturer prématurément un dossier avant que les corrections soient réellement en place.",
  ],

  objectives: [
    'Résoudre structurellement un problème qualité récurrent ou à fort impact.',
    "Contenir rapidement l'impact sur le client ou la production.",
    "Identifier et traiter les causes racines d'occurrence et de non-détection.",
    'Prévenir la récidive en mettant à jour les standards et en horizontalisant les leçons.',
  ],

  whenToUse: [
    "Lorsqu'un problème est récurrent, impacte le client, touche à la sécurité ou génère un coût élevé (critères D0).",
    'Quand une réclamation client formelle est reçue et nécessite une réponse documentée.',
    'En phase Analyze/Improve du DMAIC pour les problèmes qualité complexes.',
    'Quand plusieurs équipes doivent collaborer sur un problème transversal.',
  ],

  steps: [
    {
      title: 'D0 — Évaluation initiale',
      description: "Évaluer si le problème justifie un 8D : récurrence, impact client, sécurité, coût. Fixer l'urgence (1 à 3).",
    },
    {
      title: "D1 — Constituer l'équipe",
      description: 'Nommer un pilote 8D, un sponsor/décideur, un animateur qualité, des experts techniques et production. Définir les disponibilités.',
    },
    {
      title: 'D2 — Décrire le problème (QQOQCCP)',
      description: "Remplir la grille QQOQCCP avec les colonnes Est / N'est pas pour délimiter précisément le problème. Appuyer sur des données chiffrées.",
    },
    {
      title: 'D3 — Actions immédiates de sécurisation',
      description: 'Déployer les actions de confinement : tri, blocage, contrôle 100 %. Définir le périmètre (stock, en-cours, client) et le responsable.',
    },
    {
      title: 'D4 — Analyse des causes racines',
      description: "Utiliser Ishikawa (5M) pour explorer les causes potentielles, puis les 5 Pourquoi pour confirmer les causes racines d'occurrence et de non-détection.",
    },
    {
      title: 'D5 & D6 — Actions correctives permanentes',
      description: 'Définir les actions qui traitent les causes racines. Les mettre en œuvre et vérifier leur efficacité avant de lever les sécurisations D3.',
    },
    {
      title: 'D7 — Prévention de la récidive',
      description: 'Mettre à jour AMDEC, plan de surveillance, instructions de travail, gammes. Former les équipes. Déployer sur les machines et produits similaires.',
    },
    {
      title: 'D8 — Clôture et reconnaissance',
      description: "Valider la clôture formelle avec le pilote et la qualité. Partager les leçons apprises et reconnaître le travail de l'équipe.",
    },
  ],

  examples: [
    {
      title: 'Rapport 8D — Structure complète (exemple industriel)',
      origin: 'excel',
      sourceSheet: '8D',
      tables: [
        {
          caption: 'D2 — Description du problème par QQOQCCP',
          headers: ['Question', 'Critère', 'Est (constaté)', "N'est pas (exclu)"],
          rows: [
            ['QUOI ?', 'Objet, défaut, produit', 'Défaut de soudure sur benne modèle X', 'Autres modèles de la gamme'],
            ['QUI ?', 'Client, opérateur détecteur', 'Opérateur contrôle final, client Transport', 'Équipe assemblage'],
            ['OÙ ?', 'Lieu, ligne, zone', 'Poste soudure ligne 3, zone cordon latéral', 'Postes soudure lignes 1 et 2'],
            ['QUAND ?', 'Date, fréquence', 'Depuis semaine 42, 3 fois/semaine', 'Avant semaine 42'],
            ['COMMENT ?', 'Mode de détection', 'Contrôle visuel en fin de ligne', 'Autocontrôle opérateur'],
            ['COMBIEN ?', 'Quantité, taux, coût', '12 pièces NC / 150 produites = 8 %', 'Autres références'],
          ],
        },
        {
          caption: 'D4 — Types de causes analysées',
          headers: ['Type de cause', 'Catégorie 5M', 'Description'],
          rows: [
            ["Cause d'occurrence", 'Méthode', 'Paramètres de soudure non mis à jour après changement de tôle'],
            ["Cause d'occurrence", 'Machine/Moyen', 'Usure de la torche de soudage non détectée'],
            ['Cause de non-détection', 'Contrôle/Milieu', 'Éclairage insuffisant au poste de contrôle visuel'],
            ['Cause systémique', 'Management', 'Absence de procédure de validation des paramètres lors de changement de série'],
          ],
        },
        {
          caption: 'D7 — Documents à mettre à jour',
          headers: ['Action', 'Document / Standard'],
          rows: [
            ['D7-1', 'AMDEC Processus / Produit'],
            ['D7-2', 'Plan de surveillance / Contrôle'],
            ['D7-3', 'Instruction de travail / Gamme de soudage'],
            ['D7-4', 'Formation / Sensibilisation des opérateurs'],
          ],
        },
      ],
      note: "L'avancement des actions D5/D6 est suivi automatiquement dans l'Excel : tant que le taux n'atteint pas 100 %, la levée des sécurisations D3 est bloquée. Cette règle évite de clôturer prématurément le dossier.",
    },
  ],

  quiz: [
    {
      id: '8d-1',
      prompt: 'Quelle discipline du 8D concerne les actions immédiates de sécurisation du client ?',
      options: ['D1', 'D2', 'D3', 'D5'],
      correctIndex: 2,
      explanation: 'D3 (actions immédiates de sécurisation / confinement) vise à protéger le client et la production rapidement, avant même que les causes racines soient identifiées. Ces actions sont temporaires.',
    },
    {
      id: '8d-2',
      prompt: 'Quelle est la différence entre D3 et D5 dans la méthode 8D ?',
      options: [
        'D3 et D5 sont deux noms pour les mêmes actions correctives',
        'D3 = actions immédiates temporaires pour contenir ; D5 = actions correctives permanentes pour traiter les causes racines',
        'D3 traite les causes racines ; D5 prévient la récidive',
        'D3 concerne la qualité ; D5 concerne la sécurité',
      ],
      correctIndex: 1,
      explanation: "D3 est un confinement rapide mais coûteux (tri 100 %, blocage de lots). D5 & D6 sont les solutions durables qui traitent les causes racines identifiées en D4. On ne peut lever D3 qu'après validation de D5.",
    },
    {
      id: '8d-3',
      prompt: "Quel outil est utilisé en D4 pour l'analyse des causes racines ?",
      options: [
        'SIPOC et Charte de projet',
        'Ishikawa (5M) + 5 Pourquoi',
        'Diagramme de Gantt et OEE',
        'Carte de contrôle et Pareto',
      ],
      correctIndex: 1,
      explanation: "D4 utilise le diagramme d'Ishikawa (5M) pour explorer les causes potentielles, puis les 5 Pourquoi pour confirmer les causes racines d'occurrence et de non-détection.",
    },
    {
      id: '8d-4',
      prompt: 'Que signifie "horizontaliser" les leçons apprises en D7 ?',
      options: [
        'Afficher le rapport 8D horizontalement sur le tableau de management visuel',
        "Déployer les actions correctives sur les machines, postes et produits similaires dans l'entreprise",
        'Partager le rapport 8D avec tous les opérateurs horizontalement dans la hiérarchie',
        'Mettre à jour uniquement les documents papier et pas les fichiers numériques',
      ],
      correctIndex: 1,
      explanation: "L'horizontalisation consiste à déployer les leçons apprises sur tous les produits, gammes et équipements similaires, pour éviter que le même problème apparaisse ailleurs dans l'entreprise.",
    },
    {
      id: '8d-5',
      prompt: 'Dans quel contexte déclenchement le processus 8D est-il recommandé (critères D0) ?',
      options: [
        'Pour tout problème, même mineur et non récurrent',
        'Uniquement pour les réclamations clients externes',
        'Lorsque le problème est récurrent, impacte le client, touche la sécurité ou génère un coût élevé',
        'Uniquement dans les entreprises certifiées ISO 9001',
      ],
      correctIndex: 2,
      explanation: 'D0 évalue si le problème mérite un 8D complet. Les critères sont : récurrence, impact client, sécurité, coût élevé. Un problème simple et ponctuel ne justifie pas nécessairement les 8 disciplines.',
    },
  ],
}
