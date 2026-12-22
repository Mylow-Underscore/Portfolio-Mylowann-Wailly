// src/data/projects.ts
import { Project, ProjectCategory } from '@/types/index'

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  'web-dev': 'Développement web',
  iot: 'IoT',
  informatique: 'Informatique',
  'montage-pc': 'Montage PC',
}

export const projects: Project[] = [
  {
    id: 'smart-home-iot',
    slug: 'smart-home-iot',
    title: 'Maison Connectée IoT',
    description:
      'Système domotique complet avec serveur Home Assistant : Arduino (ESP32, ESP8266), capteurs Zigbee et modules SonOff.',
    details: {
      context:
        "Un projet de domotique complet pour piloter éclairages, chauffage, capteurs et équipements connectés depuis une interface unique, avec un serveur Home Assistant auto-hébergé.",
      steps: [
        "Installation et configuration d'un serveur Home Assistant sur un mini-PC dédié",
        'Intégration des modules Zigbee, MQTT et des cartes ESP32 / ESP8266',
        'Création des automatisations et des scénarios via Node-RED',
        "Mise en place de tableaux de bord et d'alertes de suivi",
      ],
      result:
        "Une maison connectée centralisée, fiable et fonctionnant en local, sans dépendre d'un service cloud propriétaire.",
    },
    image: '/projects/iot-home.png',
    technologies: ['Home Assistant', 'MQTT', 'Zigbee', 'ESP32', 'ESP8266', 'Node-RED'],
    category: 'iot',
    status: 'terminé',
    featured: false,
    createdAt: new Date('2023-07-01'),
    updatedAt: new Date('2026-12-22'),
  },
  {
    id: 'montage-ordinateur',
    slug: 'montage-pc',
    title: 'Montage PC gaming & serveurs',
    description:
      "Assemblage ou réparation d'ordinateurs de bureautique, gaming ou de serveurs de tout type, avec un choix de composants adapté aux besoins.",
    details: {
      context:
        "Conception et assemblage d'ordinateurs sur mesure pour la bureautique, le gaming, la création de contenu ou les serveurs, avec un choix de composants adapté au budget et aux usages.",
      steps: [
        'Analyse des besoins et sélection de composants compatibles',
        "Montage, câblage et optimisation du flux d'air",
        'Installation du système, des pilotes et configuration RAID si nécessaire',
        'Tests de stabilité, de températures et de performances',
      ],
      result:
        "Un poste ou serveur fiable, silencieux et évolutif, prêt à l'emploi et testé avant livraison.",
    },
    image: '/projects/pc-gaming.webp',
    technologies: ['Processeur', 'Carte graphique', 'RAM', 'Alimentation', 'RAID'],
    category: 'montage-pc',
    status: 'terminé',
    featured: false,
    createdAt: new Date('2023-07-01'),
    updatedAt: new Date('2026-12-22'),
  },
  {
    id: 'recyclage-serveur',
    slug: 'recyclage-serveur',
    title: 'Récupération & recyclage de serveurs',
    description:
      'Récupération de serveurs, reconditionnement et recyclage de pièces informatiques.',
    details: {
      context:
        "Valorisation de serveurs et de matériel informatique destinés au rebut : diagnostic, récupération des composants encore fonctionnels et recyclage des pièces hors service.",
      steps: [
        'Diagnostic et inventaire du matériel récupéré',
        'Nettoyage, test et reconditionnement des composants exploitables',
        'Tri des pièces hors service en vue du recyclage',
        "Réutilisation des serveurs reconditionnés pour des besoins d'hébergement ou de laboratoire",
      ],
      result:
        'Du matériel professionnel remis en service à moindre coût, avec une démarche de réduction des déchets électroniques.',
    },
    image: '/projects/Server_Linux.jpg',
    technologies: ['Serveur', 'Recyclage', 'Reconditionnement', 'Pièces informatiques'],
    category: 'informatique',
    status: 'en-cours',
    featured: false,
    createdAt: new Date('2026-11-05'),
    updatedAt: new Date('2026-11-05'),
  },
  {
    id: 'le-shoto',
    slug: 'le-shoto',
    title: 'Le Shoto',
    description: 'Site web du manga café Le Shoto, situé au centre de Carcassonne.',
    details: {
      context:
        'Création du site web du manga café Le Shoto à Carcassonne : une vitrine en ligne présentant le lieu et ses services.',
      steps: [
        "Conception de l'interface et intégration responsive avec Next.js, React et Tailwind CSS",
        'Développement en TypeScript avec une base de données MySQL gérée via Prisma',
        'Mise en place de l’authentification avec NextAuth',
        'Mise en ligne et accompagnement sur le nom de domaine et l’hébergement',
      ],
      result: 'Un site web en ligne, rapide et facile à faire évoluer pour le commerce.',
    },
    image: '/projects/le-shoto.png',
    link: 'https://leshoto.fr',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React', 'MySQL', 'Prisma', 'NextAuth'],
    category: 'web-dev',
    status: 'livré',
    featured: true,
    createdAt: new Date('2026-09-10'),
    updatedAt: new Date('2026-09-10'),
  },
]
