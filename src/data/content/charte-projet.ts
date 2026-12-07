import type { ToolContent } from '../types'

export const charteProjetContent: ToolContent = {
  toolId: 'charte-projet',
  textOrigin: 'rédigé',

  simple:
    "La charte de projet est le document de référence qui cadre un projet : son problème, son objectif, son périmètre, son équipe, son planning, ses coûts et ses indicateurs. Elle est rédigée au démarrage et validée par la direction.",

  keyPoints: [
    'Document de cadrage rédigé en phase Define, validé avant de démarrer les actions.',
    "Elle contient : problème et enjeu, finalité, objectifs mesurables, périmètre, planning, ressources, coûts, risques et indicateurs.",
    "Un objectif doit être mesurable : dans l'exemple de l'Excel, -20 % de temps d'arrêt et +10 % de production par heure.",
    'Le périmètre précise aussi ce qui est hors périmètre.',
    "Elle est approuvée par la direction ou le sponsor : c'est un engagement partagé.",
  ],

  deep: [
    "La charte transforme une idée en projet défini : tout le monde sait pourquoi on agit, ce qui est visé, qui s'en occupe, dans quels délais et avec quels moyens. Elle sert ensuite de référence pour garder le cap pendant tout le projet.",
    "La charte de l'Excel s'organise ainsi : informations générales (nom du projet, chef de projet, sponsor, service, dates), vue d'ensemble (problème, finalité, justification économique, objectifs, livrables), périmètre, planning par jalons, ressources, bénéficiaires et clients, risques, contraintes et hypothèses, indicateurs de suivi, coûts prévisionnels, puis validation.",
    "Elle s'appuie sur les autres outils de la phase Define : le SIPOC et le QQOQCCP fournissent la description du problème et du périmètre, et le SWOT alimente les risques. Elle prépare aussi la phase Measure : dans l'exemple, la situation initiale des indicateurs est notée « À mesurer », car la valeur de départ n'est connue qu'après la collecte des données.",
    "Les erreurs fréquentes : des objectifs vagues et non chiffrés, un périmètre trop large ou jamais précisé, l'absence de sponsor, des risques oubliés, et une charte qui n'est jamais validée.",
  ],

  objectives: [
    'Définir clairement le problème, la finalité et les objectifs mesurables du projet.',
    'Délimiter le périmètre : ce qui est inclus et ce qui est hors périmètre.',
    "Identifier l'équipe, les ressources, le planning et le budget prévisionnel.",
    "Obtenir l'accord du sponsor et de la direction avant de démarrer.",
  ],

  whenToUse: [
    'En phase Define, une fois le problème et le contexte compris (SIPOC, QQOQCCP, SWOT).',
    'Avant de mobiliser des ressources ou un budget.',
    'Pour aligner équipe, sponsor et parties prenantes.',
    'Comme référence à relire lors des revues de projet.',
  ],

  steps: [
    {
      title: 'Renseigner les informations générales',
      description: 'Nom du projet, chef de projet, sponsor, service concerné, dates de début et de fin prévues.',
    },
    {
      title: 'Formuler problème, finalité et justification',
      description: "Décrire le problème et son enjeu, le but du projet, et pourquoi il est nécessaire ou rentable.",
    },
    {
      title: 'Fixer des objectifs mesurables et les livrables',
      description: "Chiffrer les objectifs par rapport à la situation initiale et lister ce que le projet livrera.",
    },
    {
      title: 'Délimiter le périmètre',
      description: 'Préciser ce qui est inclus dans le projet et ce qui est hors périmètre.',
    },
    {
      title: 'Planifier jalons et ressources',
      description: "Découper le projet en jalons avec dates et responsables, puis désigner l'équipe, les ressources de soutien et les besoins.",
    },
    {
      title: 'Identifier bénéficiaires, risques et indicateurs',
      description: "Nommer le propriétaire du processus, les parties prenantes et les clients ; lister risques, contraintes et hypothèses ; définir les indicateurs avec situation initiale, cible, fréquence et responsable.",
    },
    {
      title: 'Estimer les coûts puis faire valider',
      description: "Chiffrer les coûts prévisionnels, puis faire approuver la charte par la direction.",
    },
  ],

  examples: [
    {
      title: 'Amélioration d’une ligne de production : cadrage du projet',
      origin: 'excel',
      sourceSheet: 'CHARTE DE PROJET',
      tables: [
        {
          caption: 'Informations générales',
          headers: ['Nom du projet', 'Chef de projet', 'Sponsor', 'Service concerné', 'Date de début', 'Date de fin prévue'],
          rows: [['Réduction des arrêts et amélioration du rendement', 'Ingénieur méthodes', 'Direction usine', 'Production / Maintenance', 'À définir', '6 semaines après lancement']],
        },
        {
          caption: 'Vue d’ensemble du projet',
          headers: ['Rubrique', 'Contenu'],
          rows: [
            ['Problème / enjeu', 'La ligne de production subit des arrêts récurrents qui réduisent sa disponibilité, perturbent le planning et entraînent des pertes de production.'],
            ['Finalité du projet', 'Améliorer la performance de la ligne en réduisant les arrêts non planifiés et en stabilisant le fonctionnement des équipements.'],
            ['Justification économique', 'La diminution des arrêts doit permettre de mieux utiliser les moyens de production, de limiter les pertes et de réduire les interventions correctives.'],
            ['Objectifs / mesures', 'Réduire de 20 % le temps d’arrêt total et augmenter de 10 % la quantité produite par heure, par rapport à la situation initiale mesurée.'],
            ['Livrables attendus', 'Diagnostic de la ligne ; analyse Pareto des arrêts ; analyse des causes ; plan d’actions ; bilan avant/après et recommandations.'],
          ],
        },
        {
          caption: 'Périmètre du projet',
          headers: ['Rubrique', 'Contenu'],
          rows: [
            ['Inclus dans le périmètre', 'Collecte des données de production et de maintenance, observation des arrêts, analyse des causes, définition et suivi des actions d’amélioration.'],
            ['Hors périmètre', 'Remplacement complet de la ligne, modification majeure du procédé ou investissement lourd non validé par la direction.'],
          ],
        },
      ],
      note: "Les objectifs sont chiffrés (-20 %, +10 %) et exprimés par rapport à une situation initiale qui reste à mesurer : c'est le lien avec la phase Measure.",
    },
    {
      title: 'Amélioration d’une ligne de production : planning et organisation',
      origin: 'excel',
      sourceSheet: 'CHARTE DE PROJET',
      tables: [
        {
          caption: 'Planning prévisionnel',
          headers: ['Jalon clé', 'Début', 'Fin', 'Responsable'],
          rows: [
            ['Diagnostic et collecte', 'Semaine 1', 'Semaine 1', 'Ingénieur méthodes'],
            ['Analyse Pareto et causes', 'Semaine 2', 'Semaine 2', 'Méthodes / Production'],
            ['Élaboration du plan d’action', 'Semaine 3', 'Semaine 3', 'Équipe projet'],
            ['Mise en œuvre des actions', 'Semaine 4', 'Semaine 5', 'Production / Maintenance'],
            ['Mesure et clôture', 'Semaine 6', 'Semaine 6', 'Chef de projet'],
          ],
        },
        {
          caption: 'Ressources',
          headers: ['Rubrique', 'Contenu'],
          rows: [
            ['Équipe projet', 'Ingénieur méthodes (chef de projet) ; responsable production ; technicien maintenance ; représentant qualité ; opérateurs de la ligne.'],
            ['Ressources de soutien', 'Direction de l’usine, service QHSE, magasin pièces de rechange et service informatique si nécessaire.'],
            ['Besoins spécifiques', 'Accès aux historiques d’arrêts, fiches de production, disponibilité des opérateurs et créneaux d’intervention planifiés.'],
          ],
        },
        {
          caption: 'Bénéficiaires et clients',
          headers: ['Rubrique', 'Contenu'],
          rows: [
            ['Propriétaire du processus', 'Responsable production'],
            ['Parties prenantes clés', 'Direction usine, production, maintenance, qualité et opérateurs.'],
            ['Client final', 'Clients de l’entreprise, bénéficiaires d’une meilleure régularité de production.'],
            ['Bénéfices attendus', 'Moins d’arrêts non planifiés, meilleure disponibilité des équipements, production plus régulière et meilleure maîtrise des coûts.'],
          ],
        },
      ],
    },
    {
      title: 'Amélioration d’une ligne de production : risques, suivi et coûts',
      origin: 'excel',
      sourceSheet: 'CHARTE DE PROJET',
      tables: [
        {
          caption: 'Risques, contraintes et hypothèses',
          headers: ['Rubrique', 'Contenu'],
          rows: [
            ['Risques', 'Données d’arrêt incomplètes ; disponibilité limitée des opérateurs ; actions correctives nécessitant un arrêt machine.'],
            ['Contraintes', 'Respect des règles de sécurité, du planning de production et du budget validé.'],
            ['Hypothèses', 'Les historiques de production et de maintenance sont accessibles et les services concernés participent au projet.'],
          ],
        },
        {
          caption: 'Indicateurs de suivi',
          headers: ['Indicateur', 'Situation initiale', 'Cible', 'Fréquence', 'Responsable'],
          rows: [
            ['Temps d’arrêt total', 'À mesurer', '-20 %', 'Hebdomadaire', 'Production'],
            ['Production par heure', 'À mesurer', '+10 %', 'Hebdomadaire', 'Production'],
            ['Disponibilité de la ligne', 'À mesurer', 'En hausse', 'Hebdomadaire', 'Maintenance'],
          ],
        },
        {
          caption: 'Bénéfices estimés',
          headers: ['Type de bénéfice', 'Base d’estimation', 'Gain estimé'],
          rows: [
            ['Réduction des pertes', 'Comparaison des rebuts et pertes avant/après', 'À mesurer'],
            ['Production supplémentaire', 'Quantité produite par heure', '+10 % visé'],
            ['Disponibilité accrue', 'Temps de fonctionnement / temps requis', 'À mesurer'],
            ['Maintenance maîtrisée', 'Nombre et durée des interventions correctives', 'À mesurer'],
          ],
        },
        {
          caption: 'Coûts prévisionnels',
          headers: ['Type de coût', 'Fournisseur / ressource', 'Taux (TND)', 'Qté', 'Montant (TND)'],
          rows: [
            ['Main-d’œuvre', 'Temps équipe projet', '35', '40', '1 400'],
            ['Maintenance', 'Petites pièces et consommables', '450', '1', '450'],
            ['Fournitures', 'Supports visuels / impressions', '120', '1', '120'],
            ['Divers', 'Marge pour imprévus', '300', '1', '300'],
            ['Total des coûts', '', '', '', '2 270'],
          ],
        },
      ],
      note: "Attention : dans le fichier Excel, la formule de la colonne Montant se référence elle-même (par exemple =J7*K7). Les montants et le total affichés ici sont calculés comme Taux × Qté ; ils ne sont pas lus tels quels dans l'Excel.",
    },
  ],

  quiz: [
    {
      id: 'charte-1',
      prompt: 'À quoi sert principalement une charte de projet ?',
      options: [
        "À analyser les causes racines d'un problème",
        'À cadrer le projet : problème, objectifs, périmètre, équipe, planning et coûts',
        "À mesurer la capabilité d'un processus",
        'À planifier la maintenance des machines',
      ],
      correctIndex: 1,
      explanation: "La charte est le document de cadrage : elle fixe le problème, les objectifs, le périmètre, l'équipe, le planning et les coûts avant de démarrer.",
    },
    {
      id: 'charte-2',
      prompt: "Dans l'exemple de l'Excel, quel est l'objectif chiffré concernant le temps d'arrêt total ?",
      options: ['Le réduire de 10 %', 'Le réduire de 20 %', "L'augmenter de 20 %", 'Le supprimer totalement'],
      correctIndex: 1,
      explanation: "L'objectif est de réduire de 20 % le temps d'arrêt total, avec en parallèle +10 % de quantité produite par heure.",
    },
    {
      id: 'charte-3',
      prompt: "« Remplacement complet de la ligne » apparaît, dans l'exemple, dans…",
      options: ['Les livrables attendus', 'Les risques', 'Le périmètre inclus', 'Le hors périmètre'],
      correctIndex: 3,
      explanation: "Il figure dans le hors périmètre, avec la modification majeure du procédé et les investissements lourds non validés par la direction.",
    },
    {
      id: 'charte-4',
      prompt: "Pourquoi la situation initiale des indicateurs est-elle notée « À mesurer » dans l'exemple ?",
      options: [
        'Parce que la charte est incomplète et sans valeur',
        'Parce que la valeur de départ sera établie avec la collecte de données de la phase Measure',
        "Parce qu'elle n'est pas utile au projet",
        "Parce qu\'elle dépend du client final",
      ],
      correctIndex: 1,
      explanation: "Les objectifs sont exprimés par rapport à une situation initiale mesurée : la valeur de départ n'est connue qu'après la collecte des données.",
    },
    {
      id: 'charte-5',
      prompt: 'Qui doit approuver la charte avant le démarrage des actions ?',
      options: ['Uniquement le chef de projet', 'Les opérateurs de la ligne', 'La direction ou le sponsor', 'Le service informatique'],
      correctIndex: 2,
      explanation: "La charte est approuvée par la direction (dans l'exemple : direction / responsable production) : c'est un engagement partagé.",
    },
  ],
}