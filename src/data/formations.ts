/**
 * Données des formations PNFF.
 *
 * Chaque formation contient l'ensemble des informations obligatoires
 * au titre de la certification Qualiopi (indicateur 1 du RNQ) :
 * objectifs, compétences visées, public / prérequis, durée, modalités et
 * délais d'accès, tarif & financement, méthodes pédagogiques, modalités
 * d'évaluation, accessibilité handicap, débouchés et indicateurs de résultats.
 *
 * Les champs marqués « À COMPLÉTER » doivent être renseignés par PNFF avec
 * les données réelles (taux, coordonnées du référent, etc.).
 */

export interface Bloc {
  code: string;
  titre: string;
  competences: string[];
}

export interface Resultat {
  label: string;
  valeur: string;
}

export interface Formation {
  slug: string;
  intitule: string;
  metier: string;
  rncp: string;
  rncpUrl: string;
  certificateur: string;
  niveau: string; // ex: "Niveau 3 (CAP)"
  dateEcheance: string;
  rome: string;
  resume: string;
  description: string;
  image: string;
  imageCarte: string;
  duree: string;
  rythme: string;
  objectifs: string[];
  blocs: Bloc[];
  publicVise: string[];
  prerequis: string[];
  modalitesAcces: string;
  delaiAcces: string;
  tarif: string;
  financement: string;
  methodes: string[];
  evaluation: string[];
  accessibilite: string;
  debouches: string[];
  suiteParcours: string[];
  resultats: Resultat[];
  programmePdf: string;
}

export const CONTACT = {
  nomCFA: "Paris Nord Food Formation (PNFF)",
  adresse: "À COMPLÉTER — Adresse du campus, code postal, ville",
  telephone: "À COMPLÉTER — 01 XX XX XX XX",
  email: "contact@pnff.fr",
  emailCandidature: "candidature@pnff.fr",
  emailRecrutement: "recrutement@pnff.fr",
  referentHandicap: {
    nom: "À COMPLÉTER — Nom du référent handicap",
    email: "handicap@pnff.fr",
    telephone: "À COMPLÉTER",
  },
  horaires: "Du lundi au vendredi, 9h00 – 17h30",
  siteWeb: "https://pnff.fr",
};

// Indicateurs de résultats communs (à actualiser chaque année par PNFF)
const resultatsCommuns: Resultat[] = [
  { label: "Taux de réussite à la certification", valeur: "À COMPLÉTER %" },
  { label: "Taux de satisfaction des apprenants", valeur: "À COMPLÉTER %" },
  { label: "Taux d'insertion professionnelle", valeur: "À COMPLÉTER %" },
  { label: "Taux de poursuite d'études", valeur: "À COMPLÉTER %" },
  { label: "Taux de rupture des contrats", valeur: "À COMPLÉTER %" },
  { label: "Valeur ajoutée de l'établissement", valeur: "À COMPLÉTER" },
];

export const formations: Formation[] = [
  {
    slug: "employe-polyvalent-en-restauration",
    intitule: "Titre Professionnel Employé polyvalent en restauration",
    metier: "Employé polyvalent en restauration",
    rncp: "RNCP38663",
    rncpUrl: "https://www.francecompetences.fr/recherche/rncp/38663/",
    certificateur: "Ministère du Travail, du Plein Emploi et de l'Insertion",
    niveau: "Niveau 3 (équivalent CAP)",
    dateEcheance: "04/06/2029",
    rome: "G1603 — Personnel polyvalent en restauration",
    resume:
      "Maîtrisez les bases de la restauration : préparation des aliments, service, hygiène et travail en équipe.",
    description:
      "L'employé polyvalent en restauration prépare et dresse des entrées, des desserts, des plats chauds et des produits snacking. Il accueille, conseille et sert la clientèle, encaisse les prestations, et assure la plonge ainsi que le nettoyage des locaux et des matériels. Il travaille aussi bien en restauration commerciale qu'en restauration collective, dans le respect des règles d'hygiène, de sécurité alimentaire et de développement durable.",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1600&q=80",
    imageCarte:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
    duree: "1 an — environ 455 heures de formation en centre",
    rythme: "Alternance : 1 jour en centre de formation / 4 jours en entreprise (rythme indicatif)",
    objectifs: [
      "Préparer et dresser des entrées et des desserts dans le respect des règles d'hygiène.",
      "Préparer et dresser des plats chauds et des produits snacking.",
      "Accueillir, conseiller et servir la clientèle, et encaisser les prestations.",
      "Réaliser la plonge et assurer le nettoyage des locaux et des matériels.",
      "Travailler en équipe en appliquant les règles d'hygiène, de sécurité et de développement durable.",
    ],
    blocs: [
      {
        code: "BC01",
        titre: "Préparer et dresser des entrées et des desserts",
        competences: [
          "Réaliser la mise en place des entrées et des desserts",
          "Assembler et dresser les entrées et les desserts",
        ],
      },
      {
        code: "BC02",
        titre: "Préparer et dresser des plats chauds et des produits snacking",
        competences: [
          "Réaliser la mise en place des plats chauds et des produits snacking",
          "Assembler et dresser les plats chauds et les produits snacking",
        ],
      },
      {
        code: "BC03",
        titre: "Accueillir, conseiller et servir la clientèle",
        competences: [
          "Réaliser la mise en place des espaces de distribution et de restauration",
          "Accueillir et conseiller la clientèle",
          "Servir la clientèle et encaisser les prestations",
        ],
      },
      {
        code: "BC04",
        titre: "Réaliser la plonge et le nettoyage des locaux et des matériels",
        competences: [
          "Assurer la conduite du poste laverie vaisselle",
          "Réaliser la plonge batterie",
          "Effectuer le nettoyage des locaux et des matériels",
        ],
      },
    ],
    publicVise: [
      "Demandeurs d'emploi et jeunes de 16 à 29 ans souhaitant se former en alternance",
      "Personnes en reconversion professionnelle vers les métiers de la restauration",
      "Toute personne motivée par les métiers de la restauration, sans diplôme requis",
    ],
    prerequis: [
      "Aucun diplôme requis",
      "Savoir lire, écrire et compter (niveau permettant le suivi de la formation)",
      "Maîtrise du français suffisante pour les échanges en cuisine et en salle",
      "Aptitude médicale au travail en restauration",
    ],
    modalitesAcces:
      "Candidature en ligne ou par e-mail, suivie d'un entretien de positionnement et de motivation. La formation se déroulant en alternance, l'entrée est conditionnée à la signature d'un contrat d'apprentissage ou de professionnalisation avec une entreprise. PNFF accompagne chaque candidat dans sa recherche d'entreprise (jobdatings, mise en relation avec nos partenaires).",
    delaiAcces:
      "Entrées régulières tout au long de l'année. Délai d'accès moyen entre la candidature et l'entrée en formation : 2 à 8 semaines, selon la date de signature du contrat en alternance.",
    tarif:
      "Formation 100 % gratuite pour l'apprenant et financée dans le cadre de l'alternance (aucun frais de scolarité à la charge de l'alternant).",
    financement:
      "Coût de la formation pris en charge par l'OPCO de l'entreprise selon le niveau de prise en charge défini par France Compétences. En contrat d'apprentissage, l'alternant est rémunéré (de 27 % à 100 % du SMIC selon l'âge et l'année d'exécution du contrat). Tarif inter-entreprises / financement individuel : nous consulter.",
    methodes: [
      "Pédagogie active alternant apports théoriques et mises en situation professionnelles",
      "Ateliers pratiques en cuisine et en salle pédagogiques équipées",
      "Suivi individualisé par un formateur référent et un maître d'apprentissage en entreprise",
      "Supports de cours numériques et plateaux techniques professionnels",
    ],
    evaluation: [
      "Évaluations en cours de formation (ECF) tout au long du parcours",
      "Mise en situation professionnelle d'environ 4 heures devant un jury de professionnels",
      "Entretien technique et présentation du dossier professionnel (DP)",
      "Possibilité de valider un ou plusieurs blocs de compétences (CCP) de façon indépendante",
    ],
    accessibilite:
      "Nos formations sont accessibles aux personnes en situation de handicap. Un référent handicap vous accompagne pour étudier les adaptations possibles (matérielles, pédagogiques, organisationnelles) et mobiliser les acteurs spécialisés. Contactez notre référent handicap avant l'entrée en formation pour construire ensemble un parcours adapté.",
    debouches: [
      "Employé polyvalent de restauration",
      "Agent de restauration",
      "Employé de restauration collective",
      "Employé de cafétéria / snack",
      "Équipier polyvalent en restauration rapide",
      "Préparateur-vendeur en point chaud",
    ],
    suiteParcours: [
      "TP Commis de cuisine (RNCP38722)",
      "CAP Cuisine / CAP Production et service en restauration",
      "Évolution vers chef d'équipe ou responsable de salle après expérience",
    ],
    resultats: resultatsCommuns,
    programmePdf: "/programmes/pnff-programme-employe-polyvalent-restauration.pdf",
  },
  {
    slug: "commis-de-cuisine",
    intitule: "Titre Professionnel Commis de cuisine",
    metier: "Commis de cuisine",
    rncp: "RNCP38722",
    rncpUrl: "https://www.francecompetences.fr/recherche/rncp/38722/",
    certificateur: "Ministère du Travail, du Plein Emploi et de l'Insertion",
    niveau: "Niveau 3 (équivalent CAP)",
    dateEcheance: "05/06/2029",
    rome: "G1602 — Personnel de cuisine",
    resume:
      "Apprenez les techniques culinaires professionnelles et devenez un professionnel de la cuisine.",
    description:
      "Le commis de cuisine réceptionne, stocke et inventorie les produits, puis prépare, dresse et envoie des entrées, des desserts et des plats chauds en appliquant les techniques culinaires de base. Il participe au bon fonctionnement de la cuisine, nettoie et remet en état les matériels, les postes de travail et les locaux, dans le strict respect des règles d'hygiène, de sécurité et d'ergonomie. Il exerce en restauration commerciale, en restauration collective ou dans la restauration de transport (aérienne, ferroviaire).",
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1600&q=80",
    imageCarte:
      "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1200&q=80",
    duree: "1 an — environ 525 heures de formation en centre",
    rythme: "Alternance : 1 jour en centre de formation / 4 jours en entreprise (rythme indicatif)",
    objectifs: [
      "Réceptionner, contrôler, stocker et inventorier les produits.",
      "Préparer, dresser et envoyer des entrées et des desserts.",
      "Préparer, dresser et participer à l'envoi des plats chauds.",
      "Nettoyer et remettre en état les matériels, les postes de travail et les locaux.",
      "Appliquer en permanence les règles d'hygiène, de sécurité et de développement durable (lutte anti-gaspillage).",
    ],
    blocs: [
      {
        code: "BC01",
        titre: "Réceptionner, stocker et inventorier les produits",
        competences: [
          "Réceptionner les produits et contrôler leur qualité et leur quantité",
          "Stocker les produits dans le respect des règles d'hygiène (chaîne du froid)",
          "Réaliser et tenir à jour les inventaires",
        ],
      },
      {
        code: "BC02",
        titre: "Préparer, dresser et envoyer des entrées et des desserts",
        competences: [
          "Réaliser la mise en place du poste entrées et desserts",
          "Préparer et dresser les entrées et les desserts",
          "Participer à l'envoi selon les consignes de la hiérarchie",
        ],
      },
      {
        code: "BC03",
        titre: "Préparer, dresser et participer à l'envoi des plats chauds",
        competences: [
          "Réaliser la mise en place du poste chaud",
          "Préparer les éléments du plat chaud (protéines, garnitures, sauces)",
          "Dresser et participer à l'envoi des plats chauds",
        ],
      },
      {
        code: "BC04",
        titre: "Nettoyer et remettre en état les matériels, les postes de travail et les locaux",
        competences: [
          "Nettoyer et désinfecter les matériels et équipements",
          "Remettre en état les postes de travail",
          "Assurer l'entretien des locaux de la cuisine",
        ],
      },
    ],
    publicVise: [
      "Jeunes de 16 à 29 ans souhaitant apprendre le métier de cuisinier en alternance",
      "Demandeurs d'emploi et personnes en reconversion vers la cuisine",
      "Personnes passionnées par la cuisine, sans diplôme préalable requis",
    ],
    prerequis: [
      "Aucun diplôme requis",
      "Savoir lire, écrire et compter (niveau permettant le suivi de la formation)",
      "Maîtrise du français suffisante pour la lecture des fiches techniques et les échanges en brigade",
      "Aptitude médicale au travail en cuisine (station debout, port de charges)",
    ],
    modalitesAcces:
      "Candidature en ligne ou par e-mail, suivie d'un entretien de positionnement et de motivation. La formation se déroulant en alternance, l'entrée est conditionnée à la signature d'un contrat d'apprentissage ou de professionnalisation avec une entreprise. PNFF accompagne chaque candidat dans sa recherche d'entreprise (jobdatings, mise en relation avec nos partenaires).",
    delaiAcces:
      "Entrées régulières tout au long de l'année. Délai d'accès moyen entre la candidature et l'entrée en formation : 2 à 8 semaines, selon la date de signature du contrat en alternance.",
    tarif:
      "Formation 100 % gratuite pour l'apprenant et financée dans le cadre de l'alternance (aucun frais de scolarité à la charge de l'alternant).",
    financement:
      "Coût de la formation pris en charge par l'OPCO de l'entreprise selon le niveau de prise en charge défini par France Compétences. En contrat d'apprentissage, l'alternant est rémunéré (de 27 % à 100 % du SMIC selon l'âge et l'année d'exécution du contrat). Tarif inter-entreprises / financement individuel : nous consulter.",
    methodes: [
      "Pédagogie active centrée sur la pratique en cuisine pédagogique professionnelle",
      "Apprentissage des techniques culinaires de base et des fiches techniques",
      "Mises en situation reproduisant les conditions réelles du service",
      "Suivi individualisé par un formateur référent et un maître d'apprentissage en entreprise",
    ],
    evaluation: [
      "Évaluations en cours de formation (ECF) tout au long du parcours",
      "Mises en situation professionnelle par bloc (réception, production froide, production chaude, nettoyage)",
      "Entretiens techniques et présentation du dossier professionnel (DP)",
      "Possibilité de valider un ou plusieurs blocs de compétences (CCP) de façon indépendante",
    ],
    accessibilite:
      "Nos formations sont accessibles aux personnes en situation de handicap. Un référent handicap vous accompagne pour étudier les adaptations possibles (matérielles, pédagogiques, organisationnelles) et mobiliser les acteurs spécialisés. Contactez notre référent handicap avant l'entrée en formation pour construire ensemble un parcours adapté.",
    debouches: [
      "Commis de cuisine",
      "Commis de cuisine en collectivité",
      "Premier commis",
      "Commis tournant",
      "Employé de cuisine en restauration de transport (aérienne, ferroviaire)",
    ],
    suiteParcours: [
      "CAP Cuisine",
      "TP Cuisinier / BP Arts de la cuisine",
      "Évolution vers chef de partie puis second de cuisine après expérience",
    ],
    resultats: resultatsCommuns,
    programmePdf: "/programmes/pnff-programme-commis-de-cuisine.pdf",
  },
];

export function getFormation(slug: string): Formation | undefined {
  return formations.find((f) => f.slug === slug);
}
