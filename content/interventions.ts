/**
 * Photos et vidéos de vraies interventions Najem, pour la page « Nos interventions ».
 *
 * Règles (CLAUDE.md, règle 2 bis et section 5 ter) :
 * - uniquement de vraies missions, avec l'accord écrit du client ;
 * - aucun visage, aucun papier, aucun objet de valeur dans le cadre ;
 * - jamais d'adresse ni de nom de client dans la légende.
 *
 * Photos (choix de Houssam du 08/12/2026, « mets les nouvelles ») :
 * - studio B après le ménage du 03/12, retouches de Houssam (comme/DECEMBRE-2026/
 *   SHOOTING-PHOTO/photos_houssam_web), accord écrit confirmé par Houssam le 05/12 ;
 * - mission shampouinage (comme/DECEMBRE-2026/SHAMPOUINAGE/photos_web), contrôlée
 *   par le Gardien ; photos d'eau sale exclues.
 * Format 1080 × 1350 (4:5), JPEG de 80 à 180 Ko.
 */

export const CHEMIN_INTERVENTIONS = '/nos-interventions';

export type PhotoIntervention = {
  src: string;
  /** Texte alternatif : ce que montre la photo, pour Google Images et les lecteurs d'écran. */
  alt: string;
  legende: string;
  /** Page du site liée à ce que montre la photo. */
  lien?: { href: string; label: string };
};

export const photosInterventions: PhotoIntervention[] = [
  {
    src: '/images/interventions/salon-apres-menage-studio-casablanca.jpg',
    alt: 'Salon lumineux d’un studio à Casablanca après un ménage Najem : canapé, coussins et table basse rangés',
    legende: 'Studio : le salon après le ménage',
    lien: { href: '/services/nettoyage-ponctuel', label: 'Ménage ponctuel' },
  },
  {
    src: '/images/interventions/cuisine-apres-menage-casablanca.jpg',
    alt: 'Cuisine équipée nettoyée : plans de travail, plaque et façades propres après une intervention Najem',
    legende: 'Cuisine : plans de travail et façades nettoyés',
    lien: { href: '/services/nettoyage-regulier', label: 'Ménage régulier' },
  },
  {
    src: '/images/interventions/sejour-coin-repas-apres-menage.jpg',
    alt: 'Séjour et coin repas d’un studio à Casablanca, propres et rangés après le passage de l’équipe Najem',
    legende: 'Séjour et coin repas, prêts à recevoir',
    lien: { href: '/services/grand-nettoyage', label: 'Grand ménage' },
  },
  {
    src: '/images/interventions/canape-coussins-remis-en-place.jpg',
    alt: 'Canapé d’angle beige avec coussins gonflés et remis en place, finition du standard Najem',
    legende: 'Finitions : coussins gonflés et remis en place',
  },
  {
    src: '/images/interventions/table-basse-decoration-apres-menage.jpg',
    alt: 'Table basse dépoussiérée avec bouquet de fleurs et bougie remis en place après le ménage',
    legende: 'Le souci du détail : la déco remise en place',
  },
  {
    src: '/images/interventions/shampouinage-canape-injecteur-extracteur.jpg',
    alt: 'Shampouinage d’un canapé en tissu gris avec un injecteur-extracteur professionnel à Casablanca',
    legende: 'Shampouinage du canapé à l’injecteur-extracteur',
    lien: { href: '/nettoyage-canape-tapis-casablanca', label: 'Canapé et tapis' },
  },
  {
    src: '/images/interventions/shampouinage-canape-tissu-casablanca.jpg',
    alt: 'Passage lent de la buse de shampouinage sur l’assise d’un canapé en tissu',
    legende: 'Un passage lent, assise par assise',
    lien: { href: '/nettoyage-canape-tapis-casablanca', label: 'Canapé et tapis' },
  },
  {
    src: '/images/interventions/nettoyage-canape-gants-professionnel.jpg',
    alt: 'Main gantée tenant la buse de la shampouineuse sur un canapé, matériel professionnel Najem',
    legende: 'Gants et matériel professionnel',
    lien: { href: '/nettoyage-canape-tapis-casablanca', label: 'Canapé et tapis' },
  },
  {
    src: '/images/interventions/canape-angle-apres-shampouinage.jpg',
    alt: 'Canapé d’angle gris après shampouinage, tissu nettoyé en profondeur',
    legende: 'Canapé d’angle après shampouinage',
    lien: { href: '/nettoyage-canape-tapis-casablanca', label: 'Canapé et tapis' },
  },
  {
    src: '/images/interventions/equipe-najem-shampouinage.jpg',
    alt: 'Membre de l’équipe Najem Clean Service de dos, en tenue avec le logo, pendant un shampouinage',
    legende: 'L’équipe Najem en mission, en tenue',
  },
];

export type VideoIntervention = {
  /** Identifiant YouTube (la partie après « v= »). */
  youtubeId: string;
  titre: string;
  description: string;
  /** Date de mise en ligne sur YouTube, format AAAA-MM-JJ. */
  datePublication: string;
};

/**
 * Vidéos hébergées sur YouTube (jamais sur Vercel : trop lourdes pour l'offre du site).
 * Vide tant que Houssam n'a pas mis en ligne de vidéo avec l'accord écrit du client.
 * La section vidéo de la page n'apparaît que si la liste contient au moins une vidéo.
 */
export const videosInterventions: VideoIntervention[] = [];
