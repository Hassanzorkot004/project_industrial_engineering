import type { ToolContent } from '../types'

export const cartesControleContent: ToolContent = {
  toolId: 'cartes-controle',
  textOrigin: 'rédigé',

  simple:
    "Une carte de contrôle trace une statistique mesurée dans le temps (proportion de défectueux, nombre de défauts...) avec trois lignes : la moyenne centrale et les limites de contrôle supérieure (LSC) et inférieure (LIC) à ±3 écarts-types. Tant que les points restent entre les limites et sans motif particulier, le procédé est sous contrôle statistique. Un point hors limites signale une cause assignable qu'il faut rechercher et éliminer. Les cartes aux attributs (p, np, c, u) pilotent des comptages : défectueux (p, np) ou défauts (c, u).",

  keyPoints: [
    'Les limites de contrôle sont à ±3 σ autour de la moyenne : en cours normal, 99,7 % des points tombent à l\u2019intérieur.',
    'Carte p : proportion de pièces défectueuses, taille d\u2019échantillon n variable. LSC = p̄ + 3·√(p̄(1−p̄)/n̄).',
    'Carte np : nombre de pièces défectueuses, n constant. LSC = np̄ + 3·√(np̄(1−p̄)).',
    'Carte c : nombre de DÉFAUTS par échantillon constant. LSC = c̄ + 3·√c̄, LIC = 0 (une pièce peut avoir plusieurs défauts).',
    'Carte u : nombre de défauts par unité, taille d\u2019échantillon variable. LSC = ū + 3·√(ū/n̄).',
    'p/np comptent des pièces défectueuses (binomiale) ; c/u comptent des défauts (Poisson).',
    'Hors contrôle = cause assignable : chercher, éliminer, puis recalculer les limites sans le point aberrant.',
    'Ne pas confondre limites de contrôle (variabilité naturelle du procédé) et limites de spécification (exigence client).',
  ],

  deep: [
    "La carte de contrôle est l'outil central de la phase Control : elle pérennise les gains du projet en surveillant les indicateurs clés après l'amélioration. Inventées par Walter Shewhart dans les années 1920 aux Bell Labs, elles reposent sur une distinction fondamentale : la variation due à des causes communes (le bruit naturel du procédé, inévitable) et la variation due à des causes assignables (un événement identifiable : réglage dérivé, lot matière, opérateur nouveau). Les limites à ±3 σ délimitent le bruit attendu ; ce qui sort n'est pas du hasard.",
    "Le choix de la carte suit la nature du contrôle. Si l'on compte des pièces défectueuses (conforme / non-conforme, loi binomiale) : carte p (proportion, n pouvant varier d'un prélèvement à l'autre) ou carte np (nombre, n constant, lecture plus directe sur le terrain). Si l'on compte des défauts (une pièce peut cumuler plusieurs défauts, loi de Poisson) : carte c (nombre de défauts par échantillon d'unités constant) ou carte u (défauts par unité, adaptée aux échantillons de tailles variables).",
    "Le calcul des limites transcrit la loi en ±3 σ. Carte p : p̄ = Σnp / Σn, écart-type = √(p̄(1−p̄)/n̄), limites p̄ ± 3σ, LIC ramenée à 0 si négative. Carte u : ū = Σc / Σn, σ = √(ū/n̄). Carte c : c̄ = moyenne des comptages, σ = √c̄. Carte np : np̄ = moyenne des défectueux, p̄ = np̄/n̄, σ = √(np̄(1−p̄)). Quand n varie, les limites exactes devraient varier point par point : l'usage courant (celui du classeur Excel) est de les calculer avec n̄ et de les garder constantes, tant que les tailles restent dans ±25 % de n̄.",
    "Un procédé est jugé hors contrôle non seulement si un point dépasse les limites, mais aussi sur des motifs : 9 points consécutifs du même côté de la moyenne, 6 points consécutivement croissants ou décroissants (dérive), 2 points sur 3 au-delà de 2σ, 14 points alternant haut/bas (systématique). Dans le classeur, la carte p sur 20 jours (p̄ = 19,9 %, LSC = 31,3 %) révèle des points à surveiller quand la proportion défectueux dépasse 31 % : chaque point hors limites doit déclencher une recherche de cause (5 Pourquoi, Ishikawa) et non un simple constat.",
    "En phase Control, la carte remplit trois rôles : montrer que le procédé amélioré est stable, détecter immédiatement toute dérive pour réagir avant de produire des non-conformes, et fournir la preuve chiffrée de la tenue dans le temps (avant/après). Elle s'accompagne d'un plan de réaction : qui fait quoi quand un point sort (arrêt, tri, investigation). Sans plan de réaction, une carte de contrôle n'est qu'un tableau de bord passif.",
  ],

  objectives: [
    'Vérifier que le procédé reste stable après les améliorations de la phase Improve.',
    'Détecter immédiatement les causes assignables pour réagir avant les non-conformes.',
    'Choisir la bonne carte (p, np, c, u) selon la nature du comptage et la taille d\u2019échantillon.',
    'Calculer les limites de contrôle et les mettre à jour après élimination d\u2019une cause assignable.',
  ],

  whenToUse: [
    'En phase Control, pour surveiller l\u2019indicateur clé du projet (taux de rebut, défauts/unité).',
    'Quand le contrôle se fait par attribut : conforme / non-conforme, comptage de défauts.',
    'Pour pérenniser les gains : afficher la carte au poste et définir un plan de réaction.',
    'Avant tout calcul de capabilité aux attributs (taux de défaut, DPU) : la stabilité est un pré-requis.',
  ],

  steps: [
    {
      title: 'Choisir le type de carte',
      description: 'Pièces défectueuses ? → p (n variable) ou np (n constant). Défauts par pièce ? → c (échantillon constant) ou u (échantillon variable). Vérifier au préalable la qualité du système de mesure (étude R&R).',
    },
    {
      title: 'Collecter 20 à 25 prélèvements',
      description: 'Prélever à fréquence fixe, noter pour chaque prélèvement la taille n et le résultat (nombre de défectueux np ou de défauts c).',
    },
    {
      title: 'Calculer la moyenne et l\u2019écart-type',
      description: 'p̄ = Σnp/Σn (ou c̄, ū, np̄) puis σ selon la loi : √(p̄(1−p̄)/n̄) pour p, √c̄ pour c, √(ū/n̄) pour u, √(np̄(1−p̄)) pour np.',
    },
    {
      title: 'Tracer les limites',
      description: 'LSC = moyenne + 3σ, LIC = moyenne − 3σ (ramenée à 0 si négative). Tracer la ligne centrale (moyenne).',
    },
    {
      title: 'Analyser les points',
      description: 'Tout point hors limites = cause assignable : identifier (5 Pourquoi, Ishikawa), corriger, et recalculer les limites sans le point.',
    },
    {
      title: 'Détecter les motifs',
      description: '9 points du même côté, 6 croissants/décroissants, 2 sur 3 au-delà de 2σ : le procédé dérive même sans point hors limites.',
    },
    {
      title: 'Mettre en place le plan de réaction',
      description: 'Définir qui réagit, comment (tri, arrêt, investigation) et quand recalculer les limites. Afficher la carte au poste.',
    },
  ],

  examples: [
    {
      title: 'Carte p — proportion de défectueux sur 20 jours (juillet 2017)',
      origin: 'excel',
      sourceSheet: 'carte P',
      tables: [
        {
          caption: 'Prélèvements quotidiens (extrait des 20 jours)',
          headers: ['Jour', 'n (contrôlés)', 'np (défectueux)', 'p'],
          rows: [
            ['01/07', '121', '22', '0,182'],
            ['04/07', '144', '38', '0,264'],
            ['08/07', '41', '12', '0,293'],
            ['10/07', '129', '34', '0,264'],
            ['13/07', '104', '14', '0,135'],
            ['20/07', '116', '19', '0,164'],
          ],
        },
        {
          caption: 'Limites de contrôle de la carte p',
          headers: ['Grandeur', 'Formule', 'Valeur'],
          rows: [
            ['p̄ (moyenne)', 'Σnp / Σn', '0,199'],
            ['n̄ (taille moyenne)', 'Σn / k', '109,35'],
            ['σ (binomiale)', '√(p̄(1−p̄)/n̄)', '0,0382'],
            ['LSC', 'p̄ + 3σ', '0,313'],
            ['LIC', 'p̄ − 3σ', '0,084'],
          ],
        },
      ],
      note: "Toutes les proportions restent sous la LSC de 31,3 % : le procédé est stable autour de 19,9 % de défectueux. Le jour 08 (p = 0,293 sur un petit échantillon de 41) frôle la limite : surveiller les petits prélèvements, l'écart-type est calculé avec n̄.",
    },
    {
      title: 'Cartes c et np — défauts par échantillon constant (n = 50)',
      origin: 'excel',
      sourceSheet: 'carte C',
      tables: [
        {
          caption: 'Carte c : comptage de défauts (20 échantillons de 50 pièces)',
          headers: ['Grandeur', 'Formule', 'Valeur'],
          rows: [
            ['c̄ (défauts moyens)', 'moyenne des c', '4,4'],
            ['σ (Poisson)', '√c̄', '2,098'],
            ['LSC', 'c̄ + 3σ', '10,69'],
            ['LIC', 'c̄ − 3σ (0 si négatif)', '0'],
          ],
        },
        {
          caption: 'Carte np : mêmes données lues en défectueux',
          headers: ['Grandeur', 'Formule', 'Valeur'],
          rows: [
            ['np̄ (défectueux moyens)', 'moyenne des np', '4,4'],
            ['p̄', 'np̄ / n', '0,088'],
            ['σ', '√(np̄(1−p̄))', '2,003'],
            ['LSC', 'np̄ + 3σ', '10,41'],
            ['LIC', '0 (3σ > np̄)', '0'],
          ],
        },
      ],
      note: "Un échantillon atteint 8 défauts (17/03) : encore sous la LSC de 10,69. La carte c lit plus sévèrement que la np (LSC 10,69 vs 10,41) car l'écart-type de Poisson est calculé sur les défauts, pas sur les pièces.",
    },
    {
      title: 'Carte u — défauts par unité avec tailles variables (avril 2004)',
      origin: 'excel',
      sourceSheet: 'carte U',
      tables: [
        {
          caption: 'Prélèvements (extrait des 20 jours)',
          headers: ['Jour', 'n (unités)', 'c (défauts)', 'u = c/n'],
          rows: [
            ['01/04', '366', '11', '0,030'],
            ['04/04', '425', '21', '0,049'],
            ['13/04', '490', '11', '0,022'],
            ['17/04', '312', '18', '0,058'],
            ['20/04', '450', '12', '0,027'],
          ],
        },
        {
          caption: 'Limites de contrôle de la carte u',
          headers: ['Grandeur', 'Formule', 'Valeur'],
          rows: [
            ['ū (défauts/unité)', 'Σc / Σn', '0,0330'],
            ['n̄', 'Σn / k', '401'],
            ['σ', '√(ū/n̄)', '0,0091'],
            ['LSC', 'ū + 3σ', '0,0603'],
            ['LIC', 'ū − 3σ (0 si négatif)', '0,0058'],
          ],
        },
      ],
      note: "Le 17/04, u = 0,058 frôle la LSC de 0,0603 : à investiguer (matière, réglage ?). La carte u est la seule possible ici car le nombre d'unités contrôlées varie chaque jour de 301 à 490.",
    },
  ],

  quiz: [
    {
      id: 'cartes-1',
      prompt: 'Que surveille une carte p ?',
      options: [
        'Le nombre de défauts par unité',
        'La proportion de pièces défectueuses dans des échantillons de taille variable',
        'La moyenne de mesures dimensionnelles',
        'Le nombre de défauts par échantillon de taille constante',
      ],
      correctIndex: 1,
      explanation: 'La carte p suit une proportion (loi binomiale) : défectueux / contrôlés, avec n variable. Sa variante à n constant est la carte np.',
    },
    {
      id: 'cartes-2',
      prompt: 'Quelle différence entre les cartes c et u ?',
      options: [
        'c compte des défauts par unité, u des pièces défectueuses',
        'c est pour les échantillons constants, u pour les tailles d\u2019échantillon variables',
        'c est une carte aux mesures, u une carte aux attributs',
        'Aucune : ce sont deux noms de la même carte',
      ],
      correctIndex: 1,
      explanation: 'Les deux comptent des défauts (Poisson). c exige un échantillon constant (défauts totaux) ; u raisonne en défauts par unité et tolère des tailles variables.',
    },
    {
      id: 'cartes-3',
      prompt: 'Avec p̄ = 0,199 et σ = 0,038, quelle est la LSC de la carte p ?',
      options: [
        '0,237',
        '0,313',
        '0,275',
        '0,084',
      ],
      correctIndex: 1,
      explanation: 'LSC = p̄ + 3σ = 0,199 + 3 × 0,038 = 0,313. La LIC serait p̄ − 3σ = 0,084.',
    },
    {
      id: 'cartes-4',
      prompt: 'Un point sort des limites de contrôle. Que faut-il faire ?',
      options: [
        'Recalculer immédiatement les limites avec ce point',
        'Ignorer le point : statistiquement normal',
        'Rechercher la cause assignable, l\u2019éliminer, puis recalculer les limites sans ce point',
        'Élargir les limites pour englober le point',
      ],
      correctIndex: 2,
      explanation: 'Un point hors ±3 σ est une cause assignable : on l\u2019investigue (5 Pourquoi, Ishikawa), on le corrige, et on recalcule les limites sans lui. L\u2019inclure masquerait la dérive.',
    },
    {
      id: 'cartes-5',
      prompt: 'Pour la carte c, pourquoi la LIC est-elle souvent 0 ?',
      options: [
        'Parce que la moyenne est toujours petite',
        'Parce que c̄ − 3·√c̄ devient négatif et un comptage ne peut pas être négatif',
        'Parce que la loi de Poisson est asymétrique',
        'Par convention industrielle sans raison statistique',
      ],
      correctIndex: 1,
      explanation: 'Avec c̄ = 4,4 et σ = 2,10, c̄ − 3σ = −1,9 : impossible pour un comptage, donc la LIC est ramenée à 0.',
    },
    {
      id: 'cartes-6',
      prompt: 'Quel motif signale une dérive même sans point hors limites ?',
      options: [
        'Un point exactement sur la moyenne',
        '6 points consécutivement croissants ou décroissants',
        'Des points alternant au-dessus et en dessous de la moyenne',
        'Un point entre la moyenne et 1σ',
      ],
      correctIndex: 1,
      explanation: 'Une tendance de 6 points monotones (ou 9 points du même côté de la moyenne) indique que le procédé dérive : cause assignable qui mérite investigation.',
    },
  ],
}
