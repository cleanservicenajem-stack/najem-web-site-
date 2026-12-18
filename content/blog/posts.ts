import type { BlogCategory, BlogPost } from './types';

export const blogCategories: BlogCategory[] = [
  {
    slug: 'organisation',
    name: 'Organisation',
    description: "Méthodes simples pour tenir un logement sans y passer ses soirées.",
  },
  {
    slug: 'entretien-maison',
    name: 'Entretien maison',
    description: 'Gestes d’entretien pièce par pièce et bonnes pratiques.',
  },
  {
    slug: 'conseils-pratiques',
    name: 'Conseils pratiques',
    description: 'Ce qu’il faut savoir avant, pendant et après une intervention.',
  },
];

/**
 * ARTICLES D'EXEMPLE.
 *
 * Les trois articles ci-dessous sont marqués `brouillon` : ils servent à
 * valider la structure éditoriale du blog. Ils ne sont pas indexables, sont
 * exclus du sitemap et affichent un bandeau explicite.
 *
 * Pour publier : relire le contenu, le valider côté entreprise, puis passer
 * `status` à `publie` et mettre `datePublished` à jour.
 */
export const blogPosts: BlogPost[] = [
  {
    // Article publié : chaque prix vient de la grille de l'application
    // (config/tarifs.ts, grille unifiée du 20 novembre 2026). Le mettre à jour, avec
    // `dateModified`, à chaque changement de tarif.
    slug: 'prix-femme-de-menage-casablanca',
    title: 'Combien coûte une femme de ménage à Casablanca en 2026 ?',
    // 56 caractères : sans le suffixe « | Najem Clean Service », que Google couperait.
    metaTitle: 'Combien coûte une femme de ménage à Casablanca en 2026 ?',
    description:
      'Combien coûte une femme de ménage à Casablanca en 2026 ? Prix selon la taille du logement, formules, abonnement et options : les tarifs Najem expliqués.',
    keyAnswer:
      'À Casablanca, un ménage à domicile chez Najem Clean Service coûte à partir de 200 DH : c’est le prix d’un ménage express d’une heure dans un studio ou un petit appartement. Selon la taille du logement, comptez de 300 à 600 DH pour un ménage complet (de 2 h 30 à 4 h 30) et 700 DH pour un ménage prestige de 7 h. L’abonnement mensuel démarre à 810 DH.',
    category: 'conseils-pratiques',
    datePublished: '2026-10-30',
    dateModified: '2026-12-18',
    author: 'Najem Clean Service',
    readingMinutes: 4,
    cover: {
      src: '/images/blog/cover-pratique.png',
      alt: 'Illustration abstraite aux couleurs de Najem Clean Service',
    },
    status: 'publie',
    blocks: [
      {
        type: 'p',
        text: 'Avant de réserver une femme de ménage, la première question est presque toujours la même : combien ça coûte ? À Casablanca, la réponse dépend surtout de trois choses, et elle peut se connaître à l’avance, sans devis.',
      },
      { type: 'h2', text: 'Ce qui fait varier le prix d’un ménage' },
      {
        type: 'ul',
        items: [
          'La taille du logement, comptée en chambres : un studio, un appartement jusqu’à 3 chambres, un grand appartement ou une villa jusqu’à 5 chambres, ou un logement de plus de 5 chambres.',
          'La formule : un ménage express pour l’entretien courant, ou une formule plus complète qui va plus en profondeur et dure plus longtemps.',
          'Les options : repassage, terrasse ou balcon, four et frigo très sales, canapé ou tapis, lavage de linge, heure supplémentaire.',
        ],
      },
      { type: 'h2', text: 'Les tarifs Najem Clean Service en 2026' },
      { type: 'h3', text: 'Studio' },
      {
        type: 'ul',
        items: [
          'Ménage express : 200 DH pour 1 h.',
          'Ménage complet : 300 DH pour 2 h 30.',
          'Abonnement mensuel : 810 DH pour 3 ménages express et 1 ménage complet (1 590 DH pour 8 passages).',
        ],
      },
      { type: 'h3', text: 'Appartement (jusqu’à 3 chambres)' },
      {
        type: 'ul',
        items: [
          'Ménage express : 250 DH pour 1 h 15.',
          'Ménage complet : 380 DH pour 3 h.',
          'Abonnement mensuel : 990 DH pour 3 ménages express et 1 ménage complet (1 990 DH pour 8 passages).',
        ],
      },
      { type: 'h3', text: 'Grand appartement et villa (jusqu’à 5 chambres)' },
      {
        type: 'ul',
        items: [
          'Ménage express : 300 DH pour 1 h 30.',
          'Ménage complet : 450 DH pour 3 h 30.',
          'Abonnement mensuel : 1 190 DH pour 3 ménages express et 1 ménage complet (2 390 DH pour 8 passages).',
        ],
      },
      { type: 'h3', text: 'Plus de 5 chambres (grandes villas et haut standing)' },
      {
        type: 'ul',
        items: [
          'Ménage express : 350 DH pour 2 h.',
          'Ménage complet : 600 DH pour 4 h 30.',
          'Ménage prestige : 700 DH pour 7 h.',
          'Abonnement mensuel : 1 590 DH pour 3 ménages express et 1 ménage prestige.',
        ],
      },
      {
        type: 'note',
        title: 'Prix à jour',
        text: 'Ces prix sont ceux de l’application au 22 novembre 2026. La page Tarifs du site et l’application font foi : le prix de votre ménage s’y affiche avant que vous confirmiez.',
      },
      { type: 'h2', text: 'À l’unité ou en abonnement : lequel revient le moins cher ?' },
      {
        type: 'p',
        text: 'L’abonnement mensuel regroupe 3 ménages express et une formule plus complète. Pour un studio, les mêmes ménages réservés un par un coûtent 900 DH (3 × 200 DH + 300 DH), contre 810 DH en abonnement : 90 DH d’économie par mois. Pour un appartement jusqu’à 3 chambres, 1 130 DH à l’unité contre 990 DH, soit 140 DH d’économie. Pour un grand appartement ou une villa, 1 350 DH contre 1 190 DH, soit 160 DH. Pour plus de 5 chambres, 1 750 DH contre 1 590 DH, soit 160 DH.',
      },
      {
        type: 'p',
        text: 'Si vous avez besoin d’un ménage chaque semaine, l’abonnement est donc la solution la plus avantageuse. Pour un besoin ponctuel, avant de recevoir ou au retour de vacances, le ménage à l’unité reste plus souple.',
      },
      { type: 'h2', text: 'Les options qui s’ajoutent au prix' },
      {
        type: 'ul',
        items: [
          'Repassage : 80 DH (express, 30 min) ou 150 DH (complet, 1 h).',
          'Shampouineuse canapé ou tapis : 190 DH pour 1 élément (1 h).',
          'Terrasse ou balcon : 80 DH dans un studio ; petite terrasse (moins de 10 m²) 80 DH et grande terrasse 150 DH à partir de l’appartement jusqu’à 3 chambres.',
          'Four et frigo très sales : 80 DH.',
          'Lavage de linge : 80 DH (studio), 150 DH (jusqu’à 3 chambres), 200 DH (jusqu’à 5 chambres et plus).',
          'Heure supplémentaire : 150 DH.',
        ],
      },
      { type: 'h2', text: 'Comment connaître le prix exact de votre ménage' },
      {
        type: 'p',
        text: 'Dans l’application Najem Clean Service, sur iPhone et Android, vous choisissez la taille de votre logement, la formule et les options : le prix total s’affiche avant la confirmation. Vous réservez et réglez votre ménage au même endroit, dans tout Casablanca.',
      },
    ],
    faq: [
      {
        question: 'Quel est le prix d’un ménage d’une heure à Casablanca ?',
        answer:
          'Chez Najem Clean Service, le ménage express d’une heure coûte 200 DH dans un studio. Pour un appartement jusqu’à 3 chambres, il dure 1 h 15 et coûte 250 DH ; pour un grand appartement ou une villa, 1 h 30 et 300 DH.',
      },
      {
        question: 'Combien coûte une femme de ménage chaque semaine ?',
        answer:
          'Avec l’abonnement mensuel, qui regroupe 4 ménages par mois : 810 DH pour un studio, 990 DH pour un appartement jusqu’à 3 chambres, 1 190 DH pour un grand appartement ou une villa, 1 590 DH pour plus de 5 chambres.',
      },
    ],
    pagesLiees: [
      { href: '/tarifs', label: 'Tous les tarifs du ménage à domicile' },
      { href: '/femme-de-menage-casablanca', label: 'Femme de ménage à Casablanca' },
    ],
    related: ['grand-menage-casablanca'],
  },
  {
    // Article publié : chaque prix vient de la grille de l'application
    // (config/tarifs.ts, grille du 20 novembre 2026). Le mettre à jour, avec
    // `dateModified`, à chaque changement de tarif.
    slug: 'grand-menage-casablanca',
    // Recentré le 03/12/2026 sur la préparation et la méthode : la page de
    // service /services/grand-nettoyage reste la page de référence sur
    // « grand ménage casablanca » (prix, contenu, réservation).
    title: 'Préparer un grand ménage à Casablanca : la méthode pas à pas',
    metaTitle: 'Préparer un grand ménage à Casablanca : la méthode',
    description:
      'Comment préparer un grand ménage : quand le prévoir, comment préparer le logement, dans quel ordre nettoyer et les zones que l’on oublie.',
    keyAnswer:
      'Pour réussir un grand ménage, préparez d’abord le logement : surfaces dégagées, papiers et objets de valeur à l’abri, priorités et surfaces fragiles notées. Ensuite, débarrassez, rangez, puis nettoyez du haut vers le bas, du sec vers l’humide, en gardant les toilettes pour la fin.',
    lienEnTete: {
      avant: 'Pour le prix, la durée et le contenu de la prestation, voyez la page',
      href: '/services/grand-nettoyage',
      label: 'Grand ménage à Casablanca',
    },
    category: 'entretien-maison',
    datePublished: '2026-11-26',
    dateModified: '2026-12-18',
    author: 'Najem Clean Service',
    readingMinutes: 4,
    cover: {
      src: '/images/blog/cover-entretien.png',
      alt: 'Illustration abstraite aux couleurs de Najem Clean Service',
    },
    status: 'publie',
    blocks: [
      {
        type: 'p',
        text: 'Un grand ménage va plus loin que l’entretien de la semaine : il reprend le logement pièce par pièce, avec les zones que l’on repousse souvent. Bien préparé, il prend moins de temps et donne un meilleur résultat. Voici quand le prévoir, comment préparer le logement et dans quel ordre s’y prendre.',
      },
      { type: 'h2', text: 'Quand prévoir un grand ménage' },
      {
        type: 'ul',
        items: [
          'Au changement de saison.',
          'Avant le ramadan ou avant une fête.',
          'Avant de recevoir de la famille ou des invités.',
          'Au retour d’une longue absence.',
          'Avant de passer à un entretien régulier, pour partir sur une base propre.',
        ],
      },
      { type: 'h2', text: 'Comment préparer votre logement' },
      {
        type: 'ul',
        items: [
          'Dégagez les surfaces et le sol des objets qui gênent.',
          'Mettez à l’abri les papiers et les objets de valeur.',
          'Notez vos priorités : les pièces ou les zones qui comptent le plus pour vous.',
          'Repérez les surfaces fragiles : parquet, marbre, tadelakt, cuir.',
          'Si une équipe intervient, précisez l’accès : adresse exacte, étage, ascenseur, animaux.',
        ],
      },
      { type: 'h2', text: 'Dans quel ordre nettoyer' },
      {
        type: 'p',
        text: 'L’ordre évite de refaire deux fois le même travail. Ce sont les règles de la méthode Najem, que vous pouvez aussi appliquer chez vous :',
      },
      {
        type: 'ol',
        items: [
          'Débarrasser, puis ranger, puis nettoyer.',
          'Aller du haut vers le bas.',
          'Commencer à sec, finir à l’humide.',
          'Aller du plus propre au plus sale : les toilettes en dernier.',
          'Avancer du fond de la pièce vers la sortie.',
          'Laisser le produit agir environ 10 minutes avant de frotter.',
        ],
      },
      { type: 'h2', text: 'Les zones à ne pas oublier' },
      { type: 'h3', text: 'Cuisine' },
      {
        type: 'ul',
        items: [
          'Dessus des meubles hauts et hotte.',
          'Crédence, plan de travail, évier et robinetterie.',
          'Extérieur des appareils et poignées.',
        ],
      },
      { type: 'h3', text: 'Salle de bain' },
      {
        type: 'ul',
        items: [
          'Parois de douche et joints.',
          'Lavabo, robinetterie et miroir.',
          'Toilettes, avec des gants et une microfibre réservés à cet usage.',
        ],
      },
      { type: 'h3', text: 'Chambres et pièces de vie' },
      {
        type: 'ul',
        items: [
          'Plinthes et angles.',
          'Sous les lits et derrière les meubles accessibles.',
          'Poignées de portes et interrupteurs.',
        ],
      },
      {
        type: 'note',
        title: 'Deux précautions',
        text: 'Ne mélangez jamais l’eau de Javel avec un produit acide (vinaigre, anticalcaire) ou contenant de l’ammoniaque : le mélange dégage des gaz dangereux. Évitez la vapeur sur le parquet, le marbre, le tadelakt, le cuir, le stratifié et le vinyle.',
      },
      { type: 'h2', text: 'Confier le grand ménage à l’équipe Najem' },
      {
        type: 'p',
        text: 'Dans l’application, le grand ménage correspond au ménage complet : de 300 DH pour un studio (2 h 30) à 600 DH au-delà de 5 chambres (4 h 30), et 700 DH pour le ménage prestige (7 h). Les produits et le matériel sont inclus. Les options utiles, comme le four et le frigo très sales, l’heure supplémentaire ou le shampouinage d’un canapé, s’ajoutent avec leur prix affiché avant de confirmer.',
      },
      {
        type: 'p',
        text: 'La réservation se fait dans l’application Najem Clean Service, sur iPhone et Android, au moins 3 heures à l’avance, pour une intervention entre 8 h et 18 h. Elle est confirmée après validation par l’équipe. Vous pouvez la déplacer ou l’annuler gratuitement jusqu’à 24 heures avant. Najem intervient à Casablanca et dans ses alentours ; pour la périphérie, les conditions sont confirmées à partir de votre adresse.',
      },
    ],
    faq: [
      {
        question: 'Comment préparer son logement avant un grand ménage ?',
        answer:
          'Dégagez les surfaces et le sol, mettez à l’abri les papiers et les objets de valeur, et notez vos priorités ainsi que les surfaces fragiles. Si une équipe intervient, précisez l’adresse exacte, l’étage, l’ascenseur et la présence d’animaux.',
      },
      {
        question: 'Par où commencer un grand ménage ?',
        answer:
          'Débarrassez et rangez d’abord, puis nettoyez du haut vers le bas et du sec vers l’humide, pièce par pièce, du fond vers la sortie. Les toilettes se font en dernier.',
      },
      {
        question: 'Faut-il fournir les produits si l’on confie le grand ménage à Najem ?',
        answer: 'Non : les produits et le matériel sont inclus dans la prestation.',
      },
    ],
    pagesLiees: [
      { href: '/services/grand-nettoyage', label: 'Grand ménage à Casablanca' },
      { href: '/nettoyage-canape-tapis-casablanca', label: 'Nettoyage de canapé et de tapis' },
      { href: '/tarifs', label: 'Tous les tarifs' },
    ],
    related: ['prix-femme-de-menage-casablanca'],
  },
  {
    slug: 'garder-une-maison-propre-avec-peu-de-temps',
    title: 'Garder une maison propre quand on manque de temps',
    description:
      "Une méthode réaliste pour entretenir son logement en semaine : des routines courtes, un ordre de passage logique et les tâches à ne pas laisser s'accumuler.",
    keyAnswer:
      "Pour tenir un logement avec peu de temps, mieux vaut plusieurs passages courts qu'une grande session hebdomadaire. Traitez chaque jour une zone à fort usage — cuisine, salle de bain, sols de passage — et gardez les tâches lourdes pour un créneau unique dans le mois.",
    category: 'organisation',
    datePublished: '2026-01-15',
    author: 'Najem Clean Service',
    readingMinutes: 5,
    cover: {
      src: '/images/blog/cover-organisation.png',
      alt: 'Illustration abstraite aux couleurs de Najem Clean Service',
    },
    status: 'brouillon',
    blocks: [
      {
        type: 'p',
        text: "Le problème n'est presque jamais le ménage en lui-même : c'est le moment où on peut le faire. Une semaine chargée suffit à transformer un entretien courant en gros chantier du week-end. La méthode qui suit part de cette contrainte plutôt que de l'ignorer.",
      },
      { type: 'h2', text: 'Découper au lieu de tout regrouper' },
      {
        type: 'p',
        text: "Une session de trois heures le samedi demande un créneau de trois heures. Quatre passages de vingt minutes en semaine demandent quatre fois vingt minutes, ce qui se trouve beaucoup plus facilement. Le résultat visible est comparable, la charge mentale est nettement plus faible.",
      },
      {
        type: 'ul',
        items: [
          'Lundi : cuisine, plans de travail et évier',
          'Mardi : salle de bain et sanitaires',
          'Jeudi : sols des zones de passage',
          'Vendredi : rangement et surfaces des pièces de vie',
        ],
      },
      { type: 'h2', text: 'Identifier les zones à fort usage' },
      {
        type: 'p',
        text: "Dans la plupart des logements, moins d'un quart de la surface concentre l'essentiel de la saleté visible : l'entrée, le plan de travail, l'évier, le lavabo, les sols entre les pièces. Traiter ces zones régulièrement donne une impression de propreté générale, même si le reste attend quelques jours.",
      },
      { type: 'h3', text: 'Les trois gestes qui changent le plus' },
      {
        type: 'ol',
        items: [
          'Vider l’évier avant de se coucher : la cuisine repart propre le lendemain.',
          'Passer un coup sur le lavabo après la toilette du matin, tant que la surface est encore humide.',
          'Ramasser ce qui traîne dans le salon en une passe, avant de s’installer le soir.',
        ],
      },
      { type: 'h2', text: 'Ce qu’il ne faut pas laisser s’accumuler' },
      {
        type: 'p',
        text: "Certaines tâches deviennent disproportionnées si on les repousse. Le calcaire dans la salle de bain, la graisse sur la crédence et la poussière derrière les meubles demandent dix fois plus d'effort après trois mois qu'après trois semaines.",
      },
      {
        type: 'note',
        title: 'À garder en tête',
        text: "Un entretien régulier n'est pas plus rapide sur une semaine, il est plus rapide sur un trimestre. C'est ce qui rend le rythme fixe intéressant.",
      },
      { type: 'h2', text: 'Quand déléguer devient plus simple' },
      {
        type: 'p',
        text: "À partir du moment où l'entretien courant est systématiquement reporté, le passage régulier d'un professionnel règle le problème à la racine : le créneau est posé, il n'a plus besoin d'être arbitré chaque semaine. C'est le principe du nettoyage régulier réservable depuis l'application Najem Clean Service.",
      },
    ],
    faq: [
      {
        question: 'Combien de temps faut-il par jour pour tenir un logement ?',
        answer:
          "Cela dépend de la surface et du nombre d'occupants. Pour un appartement occupé par deux personnes, des passages de quinze à vingt minutes sur les zones à fort usage suffisent généralement à éviter l'accumulation.",
      },
      {
        question: 'Vaut-il mieux nettoyer le matin ou le soir ?',
        answer:
          "Le moment importe moins que la régularité. Le soir a un avantage pratique : la cuisine et la salle de bain viennent d'être utilisées, ce qui rend le nettoyage plus rapide.",
      },
    ],
    related: ['grand-nettoyage-par-ou-commencer', 'preparer-son-logement-avant-une-intervention'],
  },
  {
    slug: 'grand-nettoyage-par-ou-commencer',
    title: 'Grand nettoyage : par où commencer, pièce par pièce',
    description:
      'Un ordre de passage logique pour un nettoyage en profondeur : du haut vers le bas, du sec vers l’humide, et les zones que l’on oublie systématiquement.',
    keyAnswer:
      "Un grand nettoyage se fait du haut vers le bas et du sec vers l'humide : on dépoussière d'abord les hauteurs, on nettoie ensuite les surfaces, et on termine par les sols. Cet ordre évite de refaire deux fois le même travail.",
    category: 'entretien-maison',
    datePublished: '2026-02-04',
    author: 'Najem Clean Service',
    readingMinutes: 6,
    cover: {
      src: '/images/blog/cover-entretien.png',
      alt: 'Illustration abstraite aux couleurs de Najem Clean Service',
    },
    status: 'brouillon',
    blocks: [
      {
        type: 'p',
        text: "Un grand nettoyage raté se reconnaît à un détail : on a lavé les sols avant de dépoussiérer les étagères. L'ordre de passage compte autant que le produit utilisé.",
      },
      { type: 'h2', text: 'La règle de base : du haut vers le bas' },
      {
        type: 'p',
        text: "La poussière tombe. Tout ce qui est en hauteur — dessus d'armoires, luminaires, étagères hautes, cadres de portes — doit donc être traité avant les surfaces basses, et les sols en dernier.",
      },
      { type: 'h2', text: 'Cuisine' },
      {
        type: 'ul',
        items: [
          'Dessus des meubles hauts et hotte',
          'Crédence et plan de travail',
          'Extérieur des appareils, poignées et interrupteurs',
          'Évier et robinetterie',
          'Plinthes puis sol',
        ],
      },
      {
        type: 'p',
        text: "La graisse se décolle mieux sur une surface tiède : nettoyer la crédence peu après avoir cuisiné demande moins d'effort qu'à froid.",
      },
      { type: 'h2', text: 'Salle de bain' },
      {
        type: 'ul',
        items: [
          'Aération : ouvrir avant de commencer',
          'Douche, parois et joints',
          'Lavabo, robinetterie et miroir',
          'Sanitaires',
          'Sol en dernier',
        ],
      },
      {
        type: 'note',
        title: 'Temps de pose',
        text: "La plupart des produits d'entretien ont besoin de quelques minutes pour agir. Appliquer, passer à une autre zone, puis revenir : c'est plus efficace que de frotter immédiatement.",
      },
      { type: 'h2', text: 'Chambres et pièces de vie' },
      {
        type: 'p',
        text: "Ce sont les pièces où l'on oublie le plus de zones : sous le lit, derrière les têtes de lit, les plinthes, les rebords de fenêtres et les interrupteurs. Un grand nettoyage se distingue justement par ces détails.",
      },
      { type: 'h3', text: 'Les oublis les plus fréquents' },
      {
        type: 'ul',
        items: [
          'Poignées de portes et interrupteurs',
          'Plinthes et angles de sol',
          'Rebords intérieurs des fenêtres',
          'Dessus des portes et des cadres',
        ],
      },
      { type: 'h2', text: 'Répartir sur deux jours plutôt qu’un' },
      {
        type: 'p',
        text: "Un grand nettoyage complet fatigue, et la qualité baisse sur la fin. Traiter les pièces d'eau un jour et les pièces de vie le lendemain donne un résultat plus homogène. Si le créneau n'existe pas, c'est typiquement le type d'intervention qui se délègue bien.",
      },
    ],
    related: [
      'garder-une-maison-propre-avec-peu-de-temps',
      'preparer-son-logement-avant-une-intervention',
    ],
  },
  {
    slug: 'preparer-son-logement-avant-une-intervention',
    title: 'Préparer son logement avant l’arrivée d’un professionnel',
    description:
      'Quelques minutes de préparation permettent à une intervention de nettoyage d’être réellement utile. Voici ce qui compte, et ce qui ne sert à rien.',
    keyAnswer:
      "Avant une intervention, l'essentiel est de dégager les surfaces, de signaler les zones prioritaires et de préciser les consignes d'accès. Il n'est pas nécessaire de nettoyer à l'avance : il suffit de rendre les surfaces accessibles.",
    category: 'conseils-pratiques',
    datePublished: '2026-02-26',
    author: 'Najem Clean Service',
    readingMinutes: 4,
    cover: {
      src: '/images/blog/cover-pratique.png',
      alt: 'Illustration abstraite aux couleurs de Najem Clean Service',
    },
    status: 'brouillon',
    blocks: [
      {
        type: 'p',
        text: "Beaucoup de personnes rangent — voire nettoient — avant l'arrivée d'un professionnel. Une partie de cet effort est utile, l'autre non. La distinction tient à un point simple : ce qui fait gagner du temps sur place est utile, le reste ne l'est pas.",
      },
      { type: 'h2', text: 'Ce qui aide réellement' },
      {
        type: 'ol',
        items: [
          'Dégager les plans de travail, les tables et le sol des objets qui gênent le passage.',
          'Indiquer les deux ou trois zones qui comptent le plus pour vous.',
          'Signaler les surfaces fragiles ou les produits à éviter.',
          'Préciser les consignes d’accès : étage, code, présence ou non sur place.',
        ],
      },
      { type: 'h2', text: 'Ce qui n’est pas nécessaire' },
      {
        type: 'p',
        text: "Nettoyer avant l'intervention n'a pas d'intérêt : c'est exactement ce qui est pris en charge. De même, il n'est pas utile de sortir tout le matériel à l'avance sans savoir ce qui sera utilisé.",
      },
      { type: 'h2', text: 'Pendant l’intervention' },
      {
        type: 'p',
        text: "Vous n'êtes pas obligé de rester présent, à condition que les modalités d'accès aient été convenues. Si vous restez, laissez les pièces en cours de traitement libres : cela évite de repasser deux fois au même endroit.",
      },
      {
        type: 'note',
        title: 'Bon réflexe',
        text: "Notez vos consignes au moment de la réservation dans l'application plutôt que de les transmettre à l'arrivée : elles sont enregistrées et restent disponibles pour les interventions suivantes.",
      },
      { type: 'h2', text: 'Après le passage' },
      {
        type: 'p',
        text: "Faites un tour rapide des pièces traitées pendant que l'intervention est encore fraîche. Un retour précis — une zone oubliée, une préférence particulière — est plus utile qu'un avis général, et il améliore les prestations suivantes.",
      },
    ],
    faq: [
      {
        question: 'Faut-il être présent pendant l’intervention ?',
        answer:
          "Ce n'est pas obligatoire, à condition que les modalités d'accès au logement aient été précisées lors de la réservation.",
      },
      {
        question: 'Faut-il fournir les produits d’entretien ?',
        answer:
          "Précisez ce point au moment de la réservation dans l'application : si vous souhaitez que des produits spécifiques soient utilisés, indiquez-le dans votre demande.",
      },
    ],
    related: ['garder-une-maison-propre-avec-peu-de-temps', 'grand-nettoyage-par-ou-commencer'],
  },
];
