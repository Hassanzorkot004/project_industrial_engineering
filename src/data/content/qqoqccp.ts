import type { ToolContent } from '../types'

export const qqoqccpContent: ToolContent = {
  toolId: 'qqoqccp',
  textOrigin: 'rédigé',

  simple:
    "Le QQOQCCP est une méthode de questionnement en sept questions (Qui ? Quoi ? Où ? Quand ? Comment ? Combien ? Pourquoi ?) qui permet de décrire complètement un problème ou une situation, sans rien oublier.",

  keyPoints: [
    'QQOQCCP = Qui, Quoi, Où, Quand, Comment, Combien, Pourquoi : sept questions.',
    'Il sert à décrire un problème de façon complète et factuelle, avant de chercher des solutions.',
    'Outil de la phase Define : il aide à formuler la problématique du projet.',
    'Chaque réponse doit être précise et vérifiable (lieu, période, quantités).',
    "Il décrit le problème sans en donner les causes : c'est le rôle d'outils de la phase Analyze comme Ishikawa et les 5 Why.",
  ],

  deep: [
    "Chaque question apporte une dimension de la description. Qui désigne les acteurs concernés ou responsables. Quoi précise la nature du problème ou de l'objectif. Où localise la situation (ligne, poste, atelier). Quand indique le moment, la période ou la fréquence. Comment décrit la manière dont la situation se manifeste ou sera étudiée. Combien la chiffre : quantités, taux, coûts. Pourquoi expose les raisons et les enjeux.",
    "En phase Define, le QQOQCCP donne à toute l'équipe la même description du problème. Ses réponses nourrissent directement la charte de projet (problème et enjeu, périmètre, objectifs). La question Combien prépare aussi la phase Measure, puisqu'elle indique ce qu'il faudra mesurer.",
    "Quelques bonnes pratiques : répondre par des phrases courtes et factuelles, accepter plusieurs réponses par question, ne pas mélanger description et solution, et faire valider les réponses par les personnes concernées. Les erreurs fréquentes sont les réponses vagues (« souvent », « beaucoup ») et la confusion entre Quoi (le problème) et Pourquoi (l'enjeu).",
  ],

  objectives: [
    'Décrire un problème de façon structurée et complète.',
    "S'assurer que toute l'équipe comprend la même situation.",
    "Identifier ce qu\'il faudra mesurer, grâce à la question « Combien ? ».",
    'Préparer la rédaction de la charte de projet.',
  ],

  whenToUse: [
    'Au début de la phase Define, pour formuler la problématique du projet.',
    'Quand le problème est décrit de façon vague ou différemment selon les personnes.',
    'Avant de collecter des données, pour savoir quoi observer et où.',
    'Pour préparer un compte rendu ou une présentation du problème.',
  ],

  steps: [
    {
      title: 'Formuler la problématique',
      description: 'Écrire en une phrase le problème ou la situation à décrire.',
    },
    {
      title: 'Répondre à « Qui ? »',
      description: 'Identifier les personnes, services ou clients concernés ou responsables.',
    },
    {
      title: 'Répondre à « Quoi ? »',
      description: "Préciser la nature du problème ou l'objectif poursuivi.",
    },
    {
      title: 'Répondre à « Où ? » et « Quand ? »',
      description: 'Localiser le problème (ligne, poste, atelier) et préciser le moment, la période ou la fréquence.',
    },
    {
      title: 'Répondre à « Comment ? » et « Combien ? »',
      description: "Décrire la manière dont le problème se manifeste ou sera étudié, puis le chiffrer : quantités, taux, coûts.",
    },
    {
      title: 'Répondre à « Pourquoi ? »',
      description: "Expliquer les enjeux : pourquoi traiter ce problème maintenant.",
    },
    {
      title: 'Relire et valider',
      description: "Vérifier que chaque réponse est précise, factuelle et validée par l'équipe.",
    },
  ],

  examples: [
    {
      title: 'Gaspillage dans la chaîne et les flux de production',
      origin: 'excel',
      sourceSheet: 'QQOQCPC',
      text: 'Problématique : gaspillage dans la chaîne et les flux de production.',
      tables: [
        {
          headers: ['Question', 'Réponse'],
          rows: [
            ['Qui ?', 'Direction d’usine / service qualité et industrialisation'],
            ['Quoi ?', 'Eliminer les sources de gaspillage ; Augmenter l’efficacité et l’efficience de production'],
            ['Où ?', 'la ligne débitage'],
            ['Quand ?', 'Pendant les opérations de débitage et tout au long de la période d’étude.'],
            ['Comment ?', 'Evaluation du processus ; Suivi des indicateurs décrivant la situation actuelle'],
            ['Combien ?', 'Mesure des quantités gaspillées, du taux de perte et des coûts associés.'],
            ['Pourquoi ?', 'Satisfaction de besoin client ; Minimiser les couts et les gaspillages inutiles'],
          ],
        },
      ],
      note: "Les réponses sont courtes et factuelles. Remarquez que « Combien ? » annonce déjà ce qu'il faudra mesurer : les quantités gaspillées, le taux de perte et les coûts.",
    },
  ],

  quiz: [
    {
      id: 'qqoqccp-1',
      prompt: 'Quelles sont les sept questions du QQOQCCP ?',
      options: [
        'Qui, Quoi, Où, Quand, Combien, Combien de temps, Pour qui',
        'Quoi, Quand, Qui, Quel coût, Quelle qualité, Quel délai, Pourquoi',
        'Qui, Quoi, Où, Quand, Comment, Combien, Pourquoi',
        'Qui, Quel problème, Où, Quand, Quel gain, Quelle cause, Pour quand',
      ],
      correctIndex: 2,
      explanation: 'QQOQCCP : Qui, Quoi, Où, Quand, Comment, Combien, Pourquoi.',
    },
    {
      id: 'qqoqccp-2',
      prompt: "Dans l'exemple de l'Excel, que répond-on à la question « Où ? »",
      options: ["La direction d\'usine", 'La ligne débitage', 'Pendant les opérations de débitage', 'Le taux de perte'],
      correctIndex: 1,
      explanation: "« Où ? » localise le problème : ici, la ligne débitage. La direction d'usine répond à « Qui ? », et la période à « Quand ? ».",
    },
    {
      id: 'qqoqccp-3',
      prompt: 'Quelle question prépare directement les mesures à réaliser ?',
      options: ['Qui ?', 'Où ?', 'Combien ?', 'Pourquoi ?'],
      correctIndex: 2,
      explanation: "« Combien ? » demande de chiffrer le problème (quantités, taux, coûts) : elle indique donc ce qu'il faudra mesurer.",
    },
    {
      id: 'qqoqccp-4',
      prompt: 'Le QQOQCCP permet surtout de…',
      options: [
        'Identifier la cause racine du problème',
        'Choisir la solution à mettre en œuvre',
        'Calculer le gain financier du projet',
        'Décrire le problème de façon complète avant de chercher ses causes',
      ],
      correctIndex: 3,
      explanation: "C'est un outil de description : il cadre le problème. La recherche des causes vient ensuite, avec d'autres outils.",
    },
    {
      id: 'qqoqccp-5',
      prompt: 'Quelle réponse à « Combien ? » est la plus utile ?',
      options: [
        'Beaucoup de pertes',
        'Des coûts importants',
        'Un taux de perte chiffré et les coûts associés',
        'Cela dépend des jours',
      ],
      correctIndex: 2,
      explanation: "Une réponse chiffrée et vérifiable est utile. L'exemple de l'Excel mentionne la mesure des quantités gaspillées, du taux de perte et des coûts associés.",
    },
  ],
}