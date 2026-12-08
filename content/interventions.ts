/**
 * Photos et vidéos de vraies interventions Najem, pour la page « Nos interventions ».
 *
 * Règles (CLAUDE.md, règle 2 bis et section 5 ter) :
 * - uniquement de vraies missions, avec l'accord écrit du client ;
 * - aucun visage, aucun papier, aucun objet de valeur dans le cadre ;
 * - jamais d'adresse ni de nom de client dans la légende.
 *
 * Photos : recadrées depuis les visuels « photo terrain » de la campagne
 * (bandeau texte retiré), 1080 × 810, JPEG d'environ 60 Ko.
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
    src: '/images/interventions/salon-canape-coussins-casablanca.jpg',
    alt: 'Salon avec canapé blanc et coussins remis en place après un ménage Najem à Casablanca',
    legende: 'Salon : canapé et coussins remis en place',
    lien: { href: '/services/nettoyage-ponctuel', label: 'Ménage ponctuel' },
  },
  {
    src: '/images/interventions/cuisine-plans-de-travail-casablanca.jpg',
    alt: 'Cuisine aux plans de travail nets et dégagés après un ménage à domicile à Casablanca',
    legende: 'Cuisine : plans de travail nets et dégagés',
    lien: { href: '/services/nettoyage-regulier', label: 'Ménage régulier' },
  },
  {
    src: '/images/interventions/aspiration-tapis-casablanca.jpg',
    alt: 'Aspirateur balai passé en profondeur sur un tapis clair pendant une intervention Najem',
    legende: 'Tapis aspiré en profondeur',
    lien: { href: '/nettoyage-canape-tapis-casablanca', label: 'Canapé et tapis' },
  },
  {
    src: '/images/interventions/sejour-escalier-casablanca.jpg',
    alt: 'Séjour avec escalier en marbre et meuble TV après le passage de l’équipe Najem',
    legende: 'Séjour et escalier, du sol au plafond',
    lien: { href: '/services/grand-nettoyage', label: 'Grand ménage' },
  },
  {
    src: '/images/interventions/cuisine-ouverte-casablanca.jpg',
    alt: 'Cuisine ouverte avec suspensions et placards en bois, prête à recevoir',
    legende: 'Cuisine ouverte, prête à recevoir',
    lien: { href: '/services/grand-nettoyage', label: 'Grand ménage' },
  },
  {
    src: '/images/interventions/logement-pret-location-courte-duree.jpg',
    alt: 'Logement de location courte durée rangé et propre, prêt pour l’arrivée des voyageurs',
    legende: 'Prêt pour les prochains voyageurs',
    lien: { href: '/services/professionnels', label: 'Location courte durée' },
  },
  {
    src: '/images/interventions/coussin-finitions.jpg',
    alt: 'Coussin noir et blanc gonflé et remis en place, finition du standard Najem',
    legende: 'Le souci du détail : coussins gonflés',
  },
  {
    src: '/images/interventions/tenue-equipe-najem.jpg',
    alt: 'Dos de la tenue de l’équipe Najem Clean Service avec le logo',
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
