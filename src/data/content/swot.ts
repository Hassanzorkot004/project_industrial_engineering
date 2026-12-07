import type { ToolContent } from '../types'

export const swotContent: ToolContent = {
  toolId: 'swot',
  textOrigin: 'rédigé',

  simple:
    "Le SWOT est une grille en quatre cases qui fait le point sur une situation : ce qui est favorable ou défavorable à l'intérieur de l'organisation (forces et faiblesses) et autour d'elle (opportunités et menaces).",

  keyPoints: [
    'SWOT = Strengths, Weaknesses, Opportunities, Threats (Forces, Faiblesses, Opportunités, Menaces).',
    "Forces et faiblesses sont internes : on peut agir dessus. Opportunités et menaces sont externes : on les subit ou on en profite.",
    'Outil de la phase Define : il aide à comprendre le contexte du projet et à le justifier.',
    'La valeur vient du croisement des quatre cases (SO, WO, ST, WT), qui débouche sur des actions.',
    'Chaque élément doit reposer sur des faits observables, pas sur des impressions.',
  ],

  deep: [
    "Le SWOT se présente comme une matrice de deux colonnes sur deux lignes. Les colonnes distinguent l'interne (ressources, compétences, organisation, équipements) de l'externe (fournisseurs, marché, réglementation, clients, contexte économique). Les lignes distinguent ce qui aide de ce qui freine. Le point clé est de bien classer chaque élément : une panne récurrente est une faiblesse interne, alors qu'une hausse du prix des pièces chez les fournisseurs est une menace externe.",
    "En phase Define, le SWOT clarifie le contexte avant de fixer les objectifs. Les forces et les opportunités montrent sur quoi s'appuyer ; les faiblesses et les menaces annoncent les obstacles et alimentent la rubrique risques de la charte de projet.",
    "La seconde moitié de l'analyse consiste à croiser les cases. SO (forces et opportunités) : s'appuyer sur ses forces pour saisir une opportunité. WO (faiblesses et opportunités) : profiter d'une opportunité pour corriger une faiblesse. ST (forces et menaces) : utiliser ses forces pour limiter une menace. WT (faiblesses et menaces) : réduire une faiblesse pour éviter qu'une menace ne se réalise. L'exemple de l'Excel suit exactement cette démarche, avec une action et un résultat attendu pour chaque croisement.",
    "Les erreurs fréquentes : confondre interne et externe, remplir les cases avec des généralités, et s'arrêter à la liste sans croiser les cases ni définir d'actions.",
  ],

  objectives: [
    "Dresser un état des lieux honnête de la situation avant le projet.",
    "Distinguer ce qui dépend de l'organisation de ce qui lui est extérieur.",
    "Faire émerger des orientations d'action en croisant les quatre cases.",
    "Alimenter la justification du projet et l'identification des risques.",
  ],

  whenToUse: [
    'Au démarrage du projet, pour comprendre le contexte avant de définir les objectifs.',
    "Avant de lancer une nouvelle pratique ou de choisir entre plusieurs orientations, comme la maintenance préventive de l'exemple.",
    "Pour préparer une présentation à la direction.",
    "En atelier d'équipe, pour mettre en commun les points de vue.",
  ],

  steps: [
    {
      title: "Définir l'objet de l'analyse",
      description: 'Préciser le sujet analysé (projet, service, ligne de production) et le contexte, en quelques phrases.',
    },
    {
      title: 'Lister forces et faiblesses (interne)',
      description: "Recenser ce que l'organisation maîtrise : compétences, équipements, organisation, données. Distinguer ce qui aide de ce qui freine.",
    },
    {
      title: 'Lister opportunités et menaces (externe)',
      description: "Recenser ce qui vient de l'extérieur : fournisseurs, marché, réglementation, clients, contexte.",
    },
    {
      title: 'Vérifier la nature de chaque élément',
      description: 'Chaque élément est-il bien interne ou externe, favorable ou défavorable ? Reformuler ou déplacer au besoin.',
    },
    {
      title: 'Croiser les cases',
      description: 'Associer SO, WO, ST et WT pour proposer des actions concrètes.',
    },
    {
      title: 'Fixer résultats attendus et priorité',
      description: "Pour chaque action, préciser le résultat visé, choisir la priorité d'action et les indicateurs qui permettront de vérifier les résultats.",
    },
  ],

  examples: [
    {
      title: "Mise en place d’une maintenance préventive dans une unité de conditionnement",
      origin: 'excel',
      sourceSheet: 'SWOT',
      text: 'Une entreprise agroalimentaire exploite une ligne de conditionnement composée de convoyeurs, remplisseuses et étiqueteuses. Les pannes non planifiées perturbent la production. L’entreprise envisage de structurer la maintenance préventive afin d’améliorer la disponibilité des équipements et de réduire les arrêts.',
      tables: [
        {
          caption: 'Forces et opportunités',
          headers: ['Facteurs internes · Forces (Strengths)', 'Facteurs externes · Opportunités (Opportunities)'],
          rows: [
            ['Personnel de maintenance connaissant bien les équipements.', 'Disponibilité de formations en maintenance préventive et fiabilité.'],
            ['Existence d’un historique de pannes et d’interventions.', 'Possibilité d’utiliser une GMAO pour planifier et tracer les interventions.'],
            ['Disponibilité d’un atelier et d’outillage de maintenance.', 'Disponibilité de fournisseurs locaux de pièces de rechange.'],
            ['Soutien de la direction pour améliorer la performance de production.', 'Possibilité de réduire les coûts liés aux arrêts de production.'],
          ],
        },
        {
          caption: 'Faiblesses et menaces',
          headers: ['Facteurs internes · Faiblesses (Weaknesses)', 'Facteurs externes · Menaces (Threats)'],
          rows: [
            ['Maintenance principalement corrective, avec peu de planification.', 'Risque de hausse des prix et de délais d’approvisionnement des pièces.'],
            ['Absence de gammes préventives formalisées pour certains équipements.', 'Indisponibilité des machines pendant les créneaux prévus d’intervention.'],
            ['Suivi des interventions et des coûts encore réalisé manuellement.', 'Résistance possible des opérateurs aux nouvelles procédures.'],
            ['Stock de certaines pièces critiques insuffisant ou mal défini.', 'Pannes majeures pouvant provoquer des retards de livraison.'],
          ],
        },
        {
          caption: 'Orientations stratégiques issues de la matrice SWOT',
          headers: ['Type de stratégie', 'Croisement', 'Action proposée', 'Résultat attendu'],
          rows: [
            ['SO – Forces / Opportunités', 'Forces + Opportunités', 'S’appuyer sur l’expérience des techniciens pour définir les gammes préventives et structurer leur suivi dans une GMAO.', 'Meilleure planification et traçabilité des interventions.'],
            ['WO – Faiblesses / Opportunités', 'Faiblesses + Opportunités', 'Former l’équipe et formaliser les plans de maintenance à partir des recommandations des fournisseurs et des données de panne.', 'Réduction de la part de maintenance corrective.'],
            ['ST – Forces / Menaces', 'Forces + Menaces', 'Utiliser l’expertise interne pour identifier les pièces critiques et anticiper les approvisionnements à délais longs.', 'Limitation des arrêts dus au manque de pièces.'],
            ['WT – Faiblesses / Menaces', 'Faiblesses + Menaces', 'Mettre en place un planning partagé avec la production et des procédures simples pour faciliter l’adhésion des opérateurs.', 'Diminution des conflits de planning et des retards.'],
          ],
        },
      ],
      note: "Remarquez que les actions viennent du croisement des cases, pas de la simple liste des facteurs : c'est ce qui transforme le constat en plan d'action.",
    },
    {
      title: "Synthèse et priorité d’action",
      origin: 'excel',
      sourceSheet: 'SWOT',
      text: 'La priorité consiste à passer progressivement d’une maintenance surtout corrective à une maintenance préventive structurée. L’entreprise peut s’appuyer sur les compétences de ses techniciens et les historiques de pannes pour formaliser les plans d’entretien, définir les pièces critiques et organiser les interventions avec la production. Les résultats devront être vérifiés à l’aide d’indicateurs tels que le taux de disponibilité, le nombre d’arrêts non planifiés et le coût de maintenance.',
    },
  ],

  quiz: [
    {
      id: 'swot-1',
      prompt: 'Que signifie SWOT ?',
      options: [
        'Strategy, Work, Organisation, Time',
        'Suppliers, Workflows, Outputs, Targets',
        'Strengths, Weaknesses, Opportunities, Threats',
        'Standards, Waste, Operations, Teams',
      ],
      correctIndex: 2,
      explanation: 'SWOT reprend les initiales de Strengths, Weaknesses, Opportunities, Threats : forces, faiblesses, opportunités, menaces.',
    },
    {
      id: 'swot-2',
      prompt: "Dans l'exemple de l'Excel, « Maintenance principalement corrective, avec peu de planification » est classé comme…",
      options: ['Une force', 'Une faiblesse', 'Une opportunité', 'Une menace'],
      correctIndex: 1,
      explanation: "C'est un facteur interne défavorable : il figure parmi les faiblesses de l'entreprise.",
    },
    {
      id: 'swot-3',
      prompt: "« Possibilité d'utiliser une GMAO pour planifier et tracer les interventions » est classé comme…",
      options: ['Une force', 'Une faiblesse', 'Une opportunité', 'Une menace'],
      correctIndex: 2,
      explanation: "C'est un facteur externe favorable : il figure parmi les opportunités.",
    },
    {
      id: 'swot-4',
      prompt: 'Que produit le croisement Forces + Menaces (ST) ?',
      options: [
        'Des actions qui utilisent les forces pour limiter les menaces',
        'Des actions pour corriger les faiblesses grâce aux opportunités',
        "Une simple liste de risques sans action",
        'Le budget du projet',
      ],
      correctIndex: 0,
      explanation: "ST consiste à s'appuyer sur ses forces pour limiter l'effet des menaces. Dans l'exemple, l'expertise interne sert à identifier les pièces critiques.",
    },
    {
      id: 'swot-5',
      prompt: "Quelle erreur courante affaiblit une analyse SWOT ?",
      options: [
        "S\'appuyer sur des faits observables",
        'Distinguer les facteurs internes des facteurs externes',
        "Associer l'équipe à l'analyse",
        'Lister les éléments sans les croiser pour en tirer des actions',
      ],
      correctIndex: 3,
      explanation: "Sans croisement des cases, le SWOT reste un constat. Ce sont les croisements SO, WO, ST et WT qui donnent des actions.",
    },
  ],
}