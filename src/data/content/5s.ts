import type { ToolContent } from '../types'

export const fiveSContent: ToolContent = {
  toolId: '5s',
  textOrigin: 'rédigé',

  simple:
    "Les 5S sont une méthode d'organisation et de maintien du lieu de travail en cinq étapes : Supprimer l'inutile, Situer les choses utiles, Scintiller (nettoyer), Standardiser les pratiques, Suivre et pérenniser. C'est le socle de toute démarche Lean : sans 5S, aucun autre outil ne peut fonctionner durablement.",

  keyPoints: [
    'S1 — Seiri (Supprimer) : éliminer tout ce qui est inutile au poste de travail.',
    'S2 — Seiton (Situer) : une place pour chaque chose, chaque chose à sa place, identifiée.',
    'S3 — Seiso (Scintiller) : nettoyer pour détecter les anomalies (une machine propre révèle ses fuites).',
    "S4 — Seiketsu (Standardiser) : formaliser les règles des 3 premiers S pour qu'ils soient maintenus.",
    'S5 — Shitsuke (Suivre) : auditer régulièrement, maintenir la discipline et améliorer en continu.',
    'Un audit 5S note chaque S de 0 à 10 : score global < 35/50 = refusé ; 35–44 = accepté avec améliorations ; 45–50 = accepté.',
  ],

  deep: [
    "Les 5S ont été développés au Japon dans le cadre du Toyota Production System. Ils constituent le fondement de tout atelier Lean car ils créent les conditions nécessaires à l'application des autres outils : un atelier en désordre rend impossible la standardisation, le management visuel, le Kanban ou le TPM. Introduire le Kanban avant les 5S revient à construire une maison sans fondations.",
    "S1 (Supprimer) est l'étape de rupture : on retire physiquement tout ce qui est inutile, en utilisant souvent les 'étiquettes rouges' (red tags). Chaque objet questionné reçoit une étiquette rouge et est placé en zone de quarantaine. Après un délai défini, si personne ne l'a réclamé, il est jeté, vendu ou recyclé. Cette étape libère de l'espace et révèle souvent des machines ou équipements non répertoriés.",
    "S3 (Nettoyer) va plus loin que le simple ménage. Dans l'esprit 5S, nettoyer est une inspection : en nettoyant une machine, l'opérateur touche, voit et entend des anomalies qu'il ne percevrait pas autrement (fuite d'huile, bruit anormal, vis desserrée, usure). C'est pourquoi S3 est lié à la maintenance autonome (TPM niveau 1). Dans l'exemple Excel, S3 est le S le plus faible (5/10) car les machines ne sont pas nettoyées régulièrement et aucun responsable n'est désigné pour superviser les opérations de nettoyage.",
    "Le score S4 (Standardiser) à 9/10 dans l'exemple est le plus élevé : les règles sont clairement définies, les procédures existent, les plans de progrès intègrent les 5S. Mais le S3 faible révèle un écart entre les standards écrits et la pratique réelle. C'est précisément ce qu'un audit 5S doit révéler : l'écart entre la documentation et la réalité terrain. La règle d'acceptation est stricte : si un seul S est refusé (< 5/10 dans les versions strictes), l'audit entier est refusé.",
  ],

  objectives: [
    'Créer un environnement de travail organisé, propre et sécurisé.',
    "Réduire les pertes de temps liées à la recherche d'outils, de pièces ou de documents.",
    'Rendre les anomalies visibles (management visuel).',
    'Poser le socle organisationnel nécessaire aux autres outils Lean.',
  ],

  whenToUse: [
    'En phase Improve, comme première action avant tout autre chantier Lean.',
    "Lors de la création ou du réaménagement d'un atelier ou d'un poste.",
    "Quand les temps de recherche d'outils ou de documents sont significatifs (identifiés par l'analyse MUDA).",
    'En suivi continu, avec des audits périodiques (mensuels ou trimestriels).',
  ],

  steps: [
    {
      title: "S1 — Supprimer l'inutile",
      description: 'Identifier tout ce qui est inutile au poste (objets, machines, documents obsolètes). Utiliser les étiquettes rouges. Éliminer ou déplacer ce qui ne sert pas.',
    },
    {
      title: "S2 — Situer (mettre de l'ordre)",
      description: "Définir un emplacement pour chaque objet utile. Identifier visuellement chaque emplacement (étiquettes, marquages au sol, silhouettes d'outils). Fixer les quantités min/max.",
    },
    {
      title: 'S3 — Scintiller (nettoyer)',
      description: 'Nettoyer en profondeur le poste et les équipements. Identifier et traiter les sources de salissure. Établir des routines de nettoyage avec responsables désignés.',
    },
    {
      title: 'S4 — Standardiser',
      description: 'Formaliser les règles des 3 premiers S dans des procédures, checklists et standards visuels. Définir les fréquences (quotidien, hebdomadaire, mensuel).',
    },
    {
      title: 'S5 — Suivre (pérenniser)',
      description: 'Mettre en place des audits réguliers avec grille de cotation. Afficher les résultats. Identifier les écarts et lancer des actions correctives. Impliquer tous les niveaux hiérarchiques.',
    },
  ],

  examples: [
    {
      title: "Grille d'audit 5S — Résultats par S",
      origin: 'excel',
      sourceSheet: '5S',
      tables: [
        {
          caption: "Résultats de l'audit 5S (extrait des scores par S)",
          headers: ['S', 'Désignation', 'Score actuel', 'Score max', 'Statut', 'Point faible identifié'],
          rows: [
            ['S1', "Supprimer — Éliminer l'inutile", '7', '10', '✅ OK', 'Objets rarement utilisés encore présents au poste'],
            ['S2', "Situer — Maintenir l'accès aux choses utiles", '8', '10', '✅ OK', 'Câbles et tuyauteries pas toujours identifiables'],
            ['S3', 'Scintiller — Nettoyer et détecter', '5', '10', '❌ PAS OK', 'Machines sales, aucun responsable de nettoyage désigné'],
            ['S4', 'Standardiser — Mettre les NC en lumière', '9', '10', '✅ OK', 'Maintenance des 3 premiers S non formalisée'],
            ['S5', 'Suivre — Rendre habituelles les règles', '8', '10', '✅ OK', 'Réunions du groupe non tenues selon le planning'],
            ['TOTAL', '', '37', '50', '⚠️ Accepté avec améliorations', 'S3 est le point critique'],
          ],
        },
        {
          caption: "Règle d'acceptation de l'audit 5S",
          headers: ['Score total', 'Résultat', 'Action'],
          rows: [
            ['< 35 / 50', '❌ Refusé', 'Lancer un chantier 5S complet'],
            ['35 – 44 / 50', '⚠️ Accepté avec améliorations', "Plan d'action ciblé sur les S faibles"],
            ['45 – 50 / 50', '✅ Accepté', 'Maintenir et progresser'],
            ['1 S refusé', '❌ Refusé (quelle que soit la note globale)', 'Corriger le S défaillant en priorité'],
          ],
        },
      ],
      note: "L'audit obtient 37/50 (accepté avec améliorations). Le S3 (5/10) est le point critique : c'est lui qui tire l'ensemble vers le bas. La priorité d'action est d'instaurer une routine de nettoyage quotidien avec un responsable désigné par zone, et d'intégrer l'inspection machine dans le nettoyage (lien TPM).",
    },
  ],

  quiz: [
    {
      id: '5s-1',
      prompt: 'Dans quel ordre applique-t-on les 5S ?',
      options: [
        'Standardiser → Situer → Supprimer → Scintiller → Suivre',
        'Supprimer → Situer → Scintiller → Standardiser → Suivre',
        'Suivre → Standardiser → Scintiller → Situer → Supprimer',
        "L'ordre n'a pas d'importance",
      ],
      correctIndex: 1,
      explanation: "L'ordre est impératif : S1 (Supprimer) avant S2 (Situer), car on ne range que ce qui est utile. S3 (Nettoyer) révèle de nouveaux inutiles. S4 (Standardiser) formalise ce qui est en place. S5 (Suivre) pérennise.",
    },
    {
      id: '5s-2',
      prompt: 'Pourquoi S3 (Nettoyer) va-t-il au-delà du simple ménage dans la philosophie 5S ?',
      options: [
        "Parce qu'il inclut le tri des déchets recyclables",
        "Parce que nettoyer est une forme d'inspection : on touche et on voit les anomalies (fuites, usure, vis desserrées)",
        "Parce qu'il remplace la maintenance préventive",
        "Parce qu'il améliore directement l'OEE",
      ],
      correctIndex: 1,
      explanation: "Dans l'esprit 5S, nettoyer = inspecter. En nettoyant, l'opérateur détecte des anomalies invisibles autrement : fuite d'huile, corrosion, vibration. C'est le lien entre 5S et TPM (maintenance autonome niveau 1).",
    },
    {
      id: '5s-3',
      prompt: "Dans l'exemple Excel, quel S est le plus faible et quel est son score ?",
      options: [
        'S1 (Supprimer) avec 7/10',
        'S4 (Standardiser) avec 9/10',
        'S3 (Scintiller) avec 5/10',
        'S5 (Suivre) avec 8/10',
      ],
      correctIndex: 2,
      explanation: "S3 (Scintiller) obtient 5/10. Les machines ne sont pas nettoyées régulièrement et aucun responsable de nettoyage n'est désigné. Avec un seul S refusé, l'audit entier est refusé selon la règle d'acceptation stricte.",
    },
    {
      id: '5s-4',
      prompt: "Quelle est la règle d'acceptation stricte d'un audit 5S ?",
      options: [
        'Le score total doit être supérieur à 25/50',
        "Si un seul S est refusé, l'audit entier est refusé, même si le score global est > 35",
        'Tous les S doivent être à 10/10',
        "L'audit est toujours accepté si le score global est > 30",
      ],
      correctIndex: 1,
      explanation: "La règle est stricte : si un seul S est refusé (< seuil), l'audit est refusé quelle que soit la note globale. Cela force à ne pas négliger un S au profit des autres.",
    },
    {
      id: '5s-5',
      prompt: 'Pourquoi les 5S sont-ils considérés comme le "socle" du Lean Manufacturing ?',
      options: [
        "Parce qu'ils permettent directement d'augmenter l'OEE",
        "Parce qu'un environnement organisé et propre est la condition nécessaire pour que tous les autres outils Lean fonctionnent",
        "Parce qu'ils sont le seul outil qui implique tous les opérateurs",
        "Parce qu'ils remplacent l'AMDEC et le QRQC",
      ],
      correctIndex: 1,
      explanation: 'Sans 5S, le management visuel ne fonctionne pas (trop de bruit visuel), le Kanban est mal géré (mauvaise identification des emplacements), le SMED est difficile (outils non rangés). Les 5S créent les conditions de base pour tout le reste.',
    },
  ],
}
