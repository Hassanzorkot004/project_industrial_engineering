import type { ToolContent } from '../types'

export const kanbanContent: ToolContent = {
  toolId: 'kanban',
  textOrigin: 'rédigé',

  simple:
    "Le Kanban est un système de gestion des flux en mode tiré : on ne produit ou ne réapprovisionne que ce qui a été consommé, déclenchée par une carte (ou signal) Kanban. Il régule les stocks, évite la surproduction et visualise l'état des encours en temps réel.",

  keyPoints: [
    'Flux tiré : la production est déclenchée par la consommation réelle, pas par une prévision.',
    'Formule standard : N = [ D × (Td + Ta) × (1 + α) ] / C (nombre de cartes = demande × délai × sécurité / taille lot).',
    'Trois types de Kanban : Production (fabriquer), Approvisionnement (commander au fournisseur), Transfert (déplacer entre postes).',
    "Le supermarché Kanban visualise l'état des stocks en trois zones : Verte (OK), Jaune (lancer OF), Rouge (urgence).",
    'Une carte Kanban identifie la référence, le fournisseur/poste amont, le client/poste aval, la quantité par bac et le numéro de boucle.',
    "Réduire N (nombre de cartes) est la démarche d'amélioration continue : moins de cartes = moins de stocks = plus d'exigence sur les délais et la fiabilité.",
  ],

  deep: [
    "Le Kanban (かんばん, « étiquette » en japonais) est l'un des piliers du Toyota Production System. Il opérationnalise le principe Juste-à-Temps : ne produire que ce que le client demande, quand il le demande, en quantité exacte. Contrairement à un système MRP/ERP qui pousse la production selon des prévisions, le Kanban tire la production depuis la demande réelle.",
    "La formule de dimensionnement N = [ D × (Td + Ta) × (1 + α) ] / C traduit les paramètres du flux en un nombre entier de cartes. D est la demande journalière (pièces/jour), Td le délai de réapprovisionnement ou de fabrication (jours), Ta le délai d'attente ou de transfert de la carte (jours), α le coefficient de stock de sécurité (en % pour absorber les aléas), et C la taille du lot ou du bac. Plus les délais Td et Ta sont courts, plus N est faible et plus le stock est réduit.",
    "Dans l'exemple Excel, cinq boucles Kanban sont dimensionnées. KB-001 (Axe de transmission acier, production) : D = 120 pcs/j, Td = 1,5 j, Ta = 0,5 j, α = 15 %, C = 40 → N = 7 cartes. KB-004 (Capteur inductif M12, approvisionnement fournisseur) : D = 45 pcs/j, Td = 5 j, Ta = 1 j, α = 25 %, C = 30 → N = 12 cartes. Le délai fournisseur long (5 j) et le stock de sécurité élevé (25 %) expliquent le nombre élevé de cartes pour KB-004.",
    "Le suivi du supermarché est la partie opérationnelle quotidienne. Pour chaque boucle, on compte les bacs pleins en stock. L'outil calcule les cartes en circulation (N – bacs en stock) et détermine la zone d'alerte. Une zone Jaune déclenche le lancement d'un OF ou d'une commande. Une zone Rouge signale une urgence. Dans l'exemple, KB-002, KB-004 et KB-005 sont en zone Jaune : il faut lancer les ordres de réapprovisionnement.",
  ],

  objectives: [
    "Réguler les flux de production et d'approvisionnement en mode tiré.",
    'Dimensionner le nombre optimal de cartes pour chaque boucle.',
    "Visualiser l'état des stocks et déclencher automatiquement les réapprovisionnements.",
    'Réduire progressivement les encours et les stocks par amélioration des délais.',
  ],

  whenToUse: [
    'En phase Improve, pour remplacer un système de production poussée par un flux tiré.',
    'Sur des références à forte rotation et demande relativement stable.',
    "Entre un poste amont et un poste aval avec un délai de fabrication ou d'approvisionnement mesurable.",
    "En complément d'un supermarché (zone de stockage régulée) entre deux processus découplés.",
  ],

  steps: [
    {
      title: 'Identifier les boucles Kanban',
      description: 'Pour chaque flux entre fournisseur/poste amont et client/poste aval, vérifier si un Kanban est pertinent (demande stable, lot standard).',
    },
    {
      title: 'Mesurer les paramètres',
      description: 'Collecter : demande D (pcs/jour), délai de réapprovisionnement Td (jours), délai de transfert Ta (jours), coefficient de sécurité α (%), taille de lot C (pcs/bac).',
    },
    {
      title: 'Calculer le nombre de cartes N',
      description: "Appliquer : N = [ D × (Td + Ta) × (1 + α) ] / C. Arrondir à l'entier supérieur.",
    },
    {
      title: 'Créer et imprimer les cartes',
      description: 'Pour chaque boucle, imprimer N cartes identiques avec : type, référence, désignation, poste amont, poste aval, quantité/bac, numéro de boucle (Carte x/N), emplacement stock.',
    },
    {
      title: 'Mettre en place le supermarché',
      description: 'Organiser les emplacements de stock (rack, allée, niveau). Définir les zones Verte, Jaune et Rouge en fonction du stock de sécurité.',
    },
    {
      title: 'Former et lancer',
      description: "Former les opérateurs aux règles : détacher la carte à l'ouverture du bac, la déposer dans le lanceur Kanban. Lancer la boucle et observer le fonctionnement pendant 2 à 4 semaines.",
    },
    {
      title: 'Améliorer en continu',
      description: 'Réduire progressivement N en travaillant sur Td (réduire les délais) et α (améliorer la fiabilité). Chaque réduction de N est un progrès mesuré.',
    },
  ],

  examples: [
    {
      title: 'Dimensionnement et suivi de 5 boucles Kanban',
      origin: 'excel',
      sourceSheet: '1. Dimensionnement Kanban',
      tables: [
        {
          caption: 'Dimensionnement des boucles Kanban',
          headers: ['Code', 'Référence', 'Type', 'D (pcs/j)', 'Td (j)', 'Ta (j)', 'α (%)', 'C (pcs/bac)', 'N (cartes)'],
          rows: [
            ['KB-001', 'REF-1042 — Axe de transmission acier', 'Production', '120', '1,5', '0,5', '15 %', '40', '7'],
            ['KB-002', 'REF-2085 — Carter aluminium moulé', 'Approv.', '80', '3,0', '0,5', '20 %', '50', '7'],
            ['KB-003', 'REF-3019 — Joint torique EPDM Ø45', 'Transfert', '300', '0,5', '0,25', '10 %', '100', '3'],
            ['KB-004', 'REF-4110 — Capteur inductif M12', 'Approv.', '45', '5,0', '1,0', '25 %', '30', '12'],
            ['KB-005', 'REF-5022 — Platine support peinte', 'Production', '90', '2,0', '0,5', '15 %', '30', '9'],
          ],
        },
        {
          caption: 'État du supermarché Kanban (suivi en temps réel)',
          headers: ['Code', 'Référence', 'N cartes', 'Bacs en stock', 'Cartes en circulation', 'Statut / Zone'],
          rows: [
            ['KB-001', 'Axe de transmission acier', '7', '5', '2', '✅ ZONE VERTE — OK'],
            ['KB-002', 'Carter aluminium moulé', '7', '3', '4', '⚠️ ZONE JAUNE — Lancer OF'],
            ['KB-003', 'Joint torique EPDM Ø45', '3', '2', '1', '✅ ZONE VERTE — OK'],
            ['KB-004', 'Capteur inductif M12', '12', '7', '5', '⚠️ ZONE JAUNE — Lancer OF'],
            ['KB-005', 'Platine support peinte', '9', '4', '5', '⚠️ ZONE JAUNE — Lancer OF'],
          ],
        },
      ],
      note: "KB-004 a 12 cartes car son délai fournisseur est de 5 jours et son stock de sécurité est de 25 %. L'objectif à terme est de réduire le délai fournisseur pour diminuer N. KB-003 (joint torique) n'a que 3 cartes grâce à un délai très court (0,75 j total) et un grand lot de 100 pièces.",
    },
  ],

  quiz: [
    {
      id: 'kanban-1',
      prompt: 'Que signifie produire en "flux tiré" avec le Kanban ?',
      options: [
        'Produire le maximum possible pour anticiper la demande future',
        'Ne produire ou ne réapprovisionner que ce qui a été réellement consommé, déclenché par une carte Kanban',
        'Pousser les ordres de fabrication depuis le planning ERP',
        'Produire en continu sans arrêt entre les postes',
      ],
      correctIndex: 1,
      explanation: 'Le flux tiré signifie que la production est déclenchée par la consommation réelle (une carte Kanban libérée quand un bac est ouvert), pas par une prévision. Cela évite la surproduction.',
    },
    {
      id: 'kanban-2',
      prompt: 'Dans la formule N = [D × (Td + Ta) × (1 + α)] / C, que représente α ?',
      options: [
        'La cadence idéale de la machine',
        'Le coefficient de stock de sécurité pour absorber les aléas',
        'Le délai de transfert de la carte Kanban',
        'La taille du lot par bac',
      ],
      correctIndex: 1,
      explanation: 'α est le coefficient de stock de sécurité (exprimé en %). Il compense les aléas : variabilité de la demande, pannes, retards fournisseur. Plus la fiabilité du système est bonne, plus on peut réduire α.',
    },
    {
      id: 'kanban-3',
      prompt: "Dans l'exemple Excel, pourquoi KB-004 a-t-il 12 cartes alors que KB-003 n'en a que 3 ?",
      options: [
        'KB-004 a une demande plus élevée',
        'KB-004 a un délai fournisseur de 5 jours et un stock de sécurité de 25 %, contre 0,5 j et 10 % pour KB-003',
        'KB-004 a un lot par bac plus petit que KB-003',
        'KB-003 est en flux tiré et KB-004 en flux poussé',
      ],
      correctIndex: 1,
      explanation: 'KB-004 : Td = 5 j, α = 25 % → N = 12. KB-003 : Td = 0,5 j, α = 10 % → N = 3. Le délai fournisseur long et le stock de sécurité élevé de KB-004 expliquent le nombre de cartes plus important.',
    },
    {
      id: 'kanban-4',
      prompt: 'Que signifie une boucle Kanban en "Zone Jaune" dans le supermarché ?',
      options: [
        'Le stock est suffisant, aucune action requise',
        'Il faut lancer immédiatement un ordre de fabrication ou de commande',
        "Le stock est épuisé, situation d'urgence",
        'La boucle Kanban doit être redessinée',
      ],
      correctIndex: 1,
      explanation: "Zone Jaune = signal d'alerte : le stock atteint le niveau de réapprovisionnement. Il faut lancer un OF (ordre de fabrication) ou une commande fournisseur avant d'atteindre la Zone Rouge (rupture).",
    },
    {
      id: 'kanban-5',
      prompt: 'Comment améliore-t-on en continu un système Kanban ?',
      options: [
        'En augmentant le nombre de cartes N pour avoir plus de stock tampon',
        'En réduisant progressivement N en travaillant sur les délais Td/Ta et la fiabilité α',
        'En remplaçant les cartes physiques par des fichiers Excel',
        'En augmentant la taille des lots C pour réduire les manutentions',
      ],
      correctIndex: 1,
      explanation: "Réduire N est le signe de progrès : moins de cartes = moins de stocks = système plus réactif et fiable. Cela exige de réduire les délais (Td, Ta) et d'améliorer la fiabilité pour diminuer α.",
    },
  ],
}
