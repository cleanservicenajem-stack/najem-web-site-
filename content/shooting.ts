import type { Langue } from '@/config/i18n';

/**
 * Shooting photo immobilier : prestation de l'application depuis le 04/12/2026
 * (décisions de Houssam, PILOTAGE/DECISIONS-HOUSSAM.md, lignes du 04/12).
 *
 * Seule source des prix du site pour cette prestation : la page dédiée, la
 * page Tarifs et les données structurées les lisent ici. À mettre à jour en
 * même temps que l'application.
 *
 * Volontairement absents : horaires conseillés (non tranchés), assurance,
 * avis, plateformes nommées, chiffres non fournis par Najem.
 */

export const CHEMIN_SHOOTING = '/shooting-photo-immobilier-casablanca';

export type FormuleShooting = {
  id: 'studio' | 'appartement' | 'villa';
  prix: number;
  photos: number;
  /** Supplément de l'option « Visite virtuelle 360° ». */
  option360: number;
};

export const formuleStudio: FormuleShooting = { id: 'studio', prix: 490, photos: 15, option360: 490 };
export const formuleAppartement: FormuleShooting = { id: 'appartement', prix: 690, photos: 25, option360: 490 };
export const formuleVilla: FormuleShooting = { id: 'villa', prix: 990, photos: 40, option360: 790 };

export const formulesShooting: FormuleShooting[] = [formuleStudio, formuleAppartement, formuleVilla];

/** Durée sur place de chaque shooting, et durée ajoutée par l'option 360°. */
export const dureeShootingMinutes = 60;
export const duree360Minutes = 30;
/** Délai de livraison des photos retouchées. */
export const livraisonHeures = 48;

/**
 * Portfolio : vraies photos d'un shooting Najem (studio B, Casablanca,
 * 03/12/2026), retouchées par Houssam (comme/DECEMBRE-2026/SHOOTING-PHOTO/
 * photos_houssam_web). Sans personne ni métadonnées. Accord du client : oral
 * (04/12) ; l'accord écrit est à obtenir avant la mise en production.
 */
export const PHOTO_PRINCIPALE = '/images/shooting/shooting-photo-studio-casablanca-1.jpg';

export const photosPortfolio: string[] = [1, 2, 3, 4, 5, 6, 7].map(
  (n) => `/images/shooting/shooting-photo-studio-casablanca-${n}.jpg`,
);

export const prixMinShooting = Math.min(...formulesShooting.map((f) => f.prix));

type Prix = (montant: number) => string;

export type TextesShooting = {
  meta: { titre: (min: string) => string; description: (min: string) => string };
  fil: { accueil: string; page: string; libelle: string };
  hero: { surtitre: string; titre: string; chapo: (min: string) => string };
  fonctionnement: { titre: string; paragraphes: string[] };
  prix: {
    titre: string;
    texte: string;
    legende: string;
    colonnes: { logement: string; photos: string; prix: string; option: string };
    logements: Record<FormuleShooting['id'], string>;
    photos: (nombre: number) => string;
    note: string;
    lien: string;
  };
  portfolio: { titre: string; texte: string; alts: string[] };
  visite: { titre: string; texte: (petit: string, grand: string) => string };
  inclus: { titre: string; liste: string[] };
  pourQui: { titre: string; liste: string[] };
  bonASavoir: { titre: string; liste: string[] };
  liens: {
    titre: string;
    menage: string;
    professionnels: string;
    devisPro?: string;
    tarifs: string;
    application: string;
  };
  questions: {
    titre: string;
    items: { id: string; question: string; reponse: (p: Prix) => string }[];
  };
  schema: {
    nomPage: string;
    descriptionPage: string;
    nomService: string;
    typeService: string;
    offre: (logement: string, photos: number) => string;
    option: string;
  };
  /** Encart de la page Services. */
  encart: { surtitre: string; titre: string; texte: (min: string) => string; lien: string };
  /** Bloc de la page Tarifs. */
  tarifs: { titre: string; ligne: (logement: string, prix: string, photos: number) => string; option: (petit: string, grand: string) => string; lien: string };
};

const studio = formuleStudio;
const appartement = formuleAppartement;
const villa = formuleVilla;

const fr: TextesShooting = {
  meta: {
    titre: (min) => `Shooting photo immobilier à Casablanca dès ${min} | Najem`,
    description: (min) =>
      `Photographe immobilier à Casablanca : 15 à 40 photos retouchées pour vos annonces, livrées sous ${livraisonHeures} h. Dès ${min}, visite virtuelle 360° en option.`,
  },
  fil: { accueil: 'Accueil', page: 'Shooting photo immobilier', libelle: 'Fil d’Ariane' },
  hero: {
    surtitre: 'Photographe immobilier à Casablanca',
    titre: 'Shooting photo immobilier à Casablanca',
    chapo: (min) =>
      `Votre bien mérite d’être vu sous son meilleur jour. Un photographe se déplace chez vous, puis chaque photo est retouchée et livrée sous ${livraisonHeures} h, prête pour vos annonces. Dès ${min}, réservation dans l’application.`,
  },
  fonctionnement: {
    titre: 'Comment se passe le shooting',
    paragraphes: [
      'Notre photographe se déplace chez vous avec un équipement professionnel. Chaque pièce est cadrée en lumière naturelle, puis chaque photo est retouchée une à une : lumière, couleurs, lignes droites.',
      'Le résultat : des photos nettes et fidèles, prêtes pour vos annonces de location courte durée, de location longue ou de vente. Le shooting dure 1 h sur place, quelle que soit la taille du logement.',
    ],
  },
  prix: {
    titre: 'Prix du shooting photo',
    texte: 'Le prix dépend de la taille du logement. Il s’affiche dans l’application avant que vous confirmiez.',
    legende: 'Prix du shooting photo immobilier selon le logement',
    colonnes: { logement: 'Logement', photos: 'Photos retouchées', prix: 'Prix', option: 'Visite 360°' },
    logements: {
      studio: 'Studio',
      appartement: 'Appartement jusqu’à 3 chambres',
      villa: 'Grand appartement / villa',
    },
    photos: (n) => `${n} photos`,
    note: `Shooting de 1 h sur place ; l’option 360° ajoute ${duree360Minutes} min. Même prix pour les particuliers et les professionnels.`,
    lien: 'Voir tous les tarifs',
  },
  portfolio: {
    titre: 'Un shooting Najem, en images',
    texte: 'Photos d’un studio à Casablanca, prises en lumière naturelle et retouchées une à une.',
    alts: [
      'Salon d’un studio à Casablanca, canapé d’angle et baie vitrée',
      'Coin repas avec table ronde et miroir doré',
      'Séjour vu depuis la table, lumière naturelle',
      'Pouf orange dans le séjour',
      'Miroir soleil doré et tableau fleuri au mur',
      'Bouquet de fleurs séchées dans un angle lumineux',
      'Coussins colorés sur un canapé beige',
    ],
  },
  visite: {
    titre: 'Option visite virtuelle 360°',
    texte: (petit, grand) =>
      `Une visite complète du logement, pièce par pièce, pour les visiteurs qui découvrent le bien à distance. En option du shooting : +${petit} pour un studio ou un appartement jusqu’à 3 chambres, +${grand} pour un grand appartement ou une villa, avec ${duree360Minutes} min de plus sur place.`,
  },
  inclus: {
    titre: 'Ce qui est inclus',
    liste: [
      'Le déplacement du photographe et la prise de vue sur place.',
      'La retouche de chaque photo : lumière, couleurs, lignes droites.',
      'Des photos en haute définition, au format des annonces en ligne.',
      'L’utilisation libre des photos pour vos annonces.',
      'Un prix fixe, affiché avant de réserver.',
    ],
  },
  pourQui: {
    titre: 'Pour qui ?',
    liste: [
      'Propriétaires en location courte durée',
      'Conciergeries et gestionnaires de biens',
      'Location longue durée',
      'Vente d’un appartement ou d’une villa',
      'Agences immobilières',
    ],
  },
  bonASavoir: {
    titre: 'Bon à savoir',
    liste: [
      'Le logement doit être propre et rangé à l’arrivée du photographe. Le ménage se réserve à part, dans l’application.',
      'Aucune personne n’apparaît sur les photos : rangez vos papiers et vos objets personnels.',
      'Najem ne publie jamais vos photos sans votre accord écrit.',
      'Déplacement ou annulation gratuits jusqu’à 24 h avant.',
    ],
  },
  liens: {
    titre: 'Aller plus loin',
    menage: 'Un ménage avant le shooting',
    professionnels: 'Ménage pour la location courte durée',
    devisPro: 'Conciergeries et multi-biens',
    tarifs: 'Tous les tarifs',
    application: 'L’application Najem',
  },
  questions: {
    titre: 'Questions fréquentes',
    items: [
      {
        id: 'shooting-prix',
        question: 'Combien coûte un shooting photo immobilier à Casablanca ?',
        reponse: (p) =>
          `Chez Najem Clean Service, le shooting photo coûte ${p(studio.prix)} pour un studio, ${p(appartement.prix)} pour un appartement jusqu’à 3 chambres et ${p(villa.prix)} pour un grand appartement ou une villa. Le prix s’affiche dans l’application avant la confirmation.`,
      },
      {
        id: 'shooting-photos',
        question: 'Combien de photos sont livrées, et dans quel délai ?',
        reponse: () =>
          `${studio.photos} photos pour un studio, ${appartement.photos} pour un appartement jusqu’à 3 chambres et ${villa.photos} pour un grand appartement ou une villa. Chaque photo est retouchée, et l’ensemble est livré sous ${livraisonHeures} h.`,
      },
      {
        id: 'shooting-360',
        question: 'Qu’est-ce que la visite virtuelle 360° ?',
        reponse: (p) =>
          `C’est une visite complète du logement, pièce par pièce. Elle s’ajoute en option au shooting : +${p(studio.option360)} pour un studio ou un appartement jusqu’à 3 chambres, +${p(villa.option360)} pour un grand appartement ou une villa, avec ${duree360Minutes} min de plus sur place.`,
      },
      {
        id: 'shooting-menage',
        question: 'Faut-il faire le ménage avant le shooting ?',
        reponse: () =>
          'Oui : le logement doit être propre et rangé à l’arrivée du photographe. Si besoin, réservez un ménage à part dans l’application, avant le shooting.',
      },
      {
        id: 'shooting-pro',
        question: 'Les professionnels paient-ils le même prix ?',
        reponse: () =>
          'Oui. Le shooting photo est proposé au même prix aux particuliers et aux professionnels : propriétaires, conciergeries et agences.',
      },
      {
        id: 'shooting-reserver',
        question: 'Comment réserver un shooting photo ?',
        reponse: () =>
          'Dans l’application Najem Clean Service : choisissez le shooting photo qui correspond à votre logement, ajoutez si vous le souhaitez la visite virtuelle 360°, puis confirmez. Le déplacement ou l’annulation sont gratuits jusqu’à 24 h avant.',
      },
    ],
  },
  schema: {
    nomPage: 'Shooting photo immobilier à Casablanca — Najem Clean Service',
    descriptionPage:
      'Shooting photo immobilier à Casablanca : photos retouchées pour les annonces de location ou de vente, livrées sous 48 h, avec visite virtuelle 360° en option. Prix et réservation.',
    nomService: 'Shooting photo immobilier à Casablanca',
    typeService: 'Photographie immobilière',
    offre: (logement, photos) => `Shooting photo - ${logement} (${photos} photos retouchées)`,
    option: 'Option visite virtuelle 360°',
  },
  encart: {
    surtitre: 'Nouveau',
    titre: 'Shooting photo immobilier',
    texte: (min) =>
      `Des photos retouchées de votre logement pour vos annonces de location ou de vente, livrées sous ${livraisonHeures} h. Dès ${min}, visite virtuelle 360° en option.`,
    lien: 'Découvrir le shooting photo',
  },
  tarifs: {
    titre: 'Shooting photo immobilier',
    ligne: (logement, prix, photos) => `${logement} : ${prix}, ${photos} photos retouchées (1 h).`,
    option: (petit, grand) => `Visite virtuelle 360° : +${petit}, ou +${grand} pour un grand appartement ou une villa (${duree360Minutes} min).`,
    lien: 'Shooting photo immobilier',
  },
};

const en: TextesShooting = {
  meta: {
    titre: (min) => `Real Estate Photography in Casablanca from ${min} | Najem`,
    description: (min) =>
      `Property photographer in Casablanca: 15 to 40 edited photos for your listings, delivered within ${livraisonHeures} hours. From ${min}, 360° virtual tour as an option.`,
  },
  fil: { accueil: 'Home', page: 'Real estate photo shoot', libelle: 'Breadcrumb' },
  hero: {
    surtitre: 'Property photographer in Casablanca',
    titre: 'Real estate photo shoot in Casablanca',
    chapo: (min) =>
      `Your property deserves to be seen at its best. A photographer comes to you, then every photo is edited and delivered within ${livraisonHeures} hours, ready for your listings. From ${min}, booked in the app.`,
  },
  fonctionnement: {
    titre: 'How the photo shoot works',
    paragraphes: [
      'Our photographer comes to your home with professional equipment. Each room is framed in natural light, then every photo is edited one by one: light, colours, straight lines.',
      'The result: sharp, faithful photos, ready for your short-term rental, long-term rental or sale listings. The shoot lasts 1 hour on site, whatever the size of the property.',
    ],
  },
  prix: {
    titre: 'Photo shoot prices',
    texte: 'The price depends on the size of the property. It is shown in the app before you confirm.',
    legende: 'Real estate photo shoot prices by property',
    colonnes: { logement: 'Property', photos: 'Edited photos', prix: 'Price', option: '360° tour' },
    logements: {
      studio: 'Studio',
      appartement: 'Apartment up to 3 bedrooms',
      villa: 'Large apartment / villa',
    },
    photos: (n) => `${n} photos`,
    note: `1-hour shoot on site; the 360° option adds ${duree360Minutes} minutes. Same price for individuals and professionals.`,
    lien: 'See all prices',
  },
  portfolio: {
    titre: 'A Najem photo shoot, in pictures',
    texte: 'Photos of a studio in Casablanca, taken in natural light and edited one by one.',
    alts: [
      'Living room of a studio in Casablanca, corner sofa and glass door',
      'Dining corner with a round table and a gold mirror',
      'Living area seen from the table, natural light',
      'Orange pouf in the living area',
      'Gold sunburst mirror and floral painting on the wall',
      'Dried flower arrangement in a bright corner',
      'Colourful cushions on a beige sofa',
    ],
  },
  visite: {
    titre: '360° virtual tour option',
    texte: (petit, grand) =>
      `A complete tour of the property, room by room, for visitors who discover it remotely. As an option to the shoot: +${petit} for a studio or an apartment up to 3 bedrooms, +${grand} for a large apartment or a villa, with ${duree360Minutes} more minutes on site.`,
  },
  inclus: {
    titre: 'What is included',
    liste: [
      'The photographer’s travel and the shoot on site.',
      'Editing of every photo: light, colours, straight lines.',
      'High-definition photos in the format used by online listings.',
      'Free use of the photos for your listings.',
      'A fixed price, shown before you book.',
    ],
  },
  pourQui: {
    titre: 'Who is it for?',
    liste: [
      'Short-term rental owners',
      'Concierge companies and property managers',
      'Long-term rentals',
      'Selling an apartment or a villa',
      'Real estate agencies',
    ],
  },
  bonASavoir: {
    titre: 'Good to know',
    liste: [
      'The property must be clean and tidy when the photographer arrives. Cleaning is booked separately, in the app.',
      'No one appears in the photos: put away your papers and personal items.',
      'Najem never publishes your photos without your written consent.',
      'Free rescheduling or cancellation up to 24 hours before.',
    ],
  },
  liens: {
    titre: 'Learn more',
    menage: 'Cleaning before the shoot',
    professionnels: 'Short-term rental cleaning',
    tarifs: 'All prices',
    application: 'The Najem app',
  },
  questions: {
    titre: 'Frequently asked questions',
    items: [
      {
        id: 'shooting-prix',
        question: 'How much does a real estate photo shoot cost in Casablanca?',
        reponse: (p) =>
          `At Najem Clean Service, a photo shoot costs ${p(studio.prix)} for a studio, ${p(appartement.prix)} for an apartment up to 3 bedrooms and ${p(villa.prix)} for a large apartment or a villa. The price is shown in the app before you confirm.`,
      },
      {
        id: 'shooting-photos',
        question: 'How many photos are delivered, and how quickly?',
        reponse: () =>
          `${studio.photos} photos for a studio, ${appartement.photos} for an apartment up to 3 bedrooms and ${villa.photos} for a large apartment or a villa. Every photo is edited, and the set is delivered within ${livraisonHeures} hours.`,
      },
      {
        id: 'shooting-360',
        question: 'What is the 360° virtual tour?',
        reponse: (p) =>
          `It is a complete tour of the property, room by room. It is added as an option to the shoot: +${p(studio.option360)} for a studio or an apartment up to 3 bedrooms, +${p(villa.option360)} for a large apartment or a villa, with ${duree360Minutes} more minutes on site.`,
      },
      {
        id: 'shooting-menage',
        question: 'Does the property need to be cleaned before the shoot?',
        reponse: () =>
          'Yes: the property must be clean and tidy when the photographer arrives. If needed, book a cleaning separately in the app, before the shoot.',
      },
      {
        id: 'shooting-pro',
        question: 'Do professionals pay the same price?',
        reponse: () =>
          'Yes. The photo shoot is offered at the same price to individuals and professionals: owners, concierge companies and agencies.',
      },
      {
        id: 'shooting-reserver',
        question: 'How do I book a photo shoot?',
        reponse: () =>
          'In the Najem Clean Service app: choose the photo shoot that matches your property, add the 360° virtual tour if you wish, then confirm. Rescheduling or cancellation is free up to 24 hours before.',
      },
    ],
  },
  schema: {
    nomPage: 'Real estate photo shoot in Casablanca — Najem Clean Service',
    descriptionPage:
      'Real estate photo shoot in Casablanca: edited photos for rental or sale listings, delivered within 48 hours, with an optional 360° virtual tour. Prices and booking.',
    nomService: 'Real estate photo shoot in Casablanca',
    typeService: 'Real estate photography',
    offre: (logement, photos) => `Photo shoot - ${logement} (${photos} edited photos)`,
    option: '360° virtual tour option',
  },
  encart: {
    surtitre: 'New',
    titre: 'Real estate photo shoot',
    texte: (min) =>
      `Edited photos of your property for rental or sale listings, delivered within ${livraisonHeures} hours. From ${min}, 360° virtual tour as an option.`,
    lien: 'Discover the photo shoot',
  },
  tarifs: {
    titre: 'Real estate photo shoot',
    ligne: (logement, prix, photos) => `${logement}: ${prix}, ${photos} edited photos (1 hour).`,
    option: (petit, grand) => `360° virtual tour: +${petit}, or +${grand} for a large apartment or a villa (${duree360Minutes} min).`,
    lien: 'Real estate photo shoot',
  },
};

const ar: TextesShooting = {
  meta: {
    titre: (min) => `تصوير عقاري بالدار البيضاء ابتداءً من ${min} | Najem`,
    description: (min) =>
      `مصور عقاري بالدار البيضاء: من 15 إلى 40 صورة معدّلة لإعلاناتك، تُسلَّم خلال ${livraisonHeures} ساعة. ابتداءً من ${min}، مع جولة افتراضية 360° كخيار إضافي.`,
  },
  fil: { accueil: 'الرئيسية', page: 'التصوير العقاري', libelle: 'مسار التنقل' },
  hero: {
    surtitre: 'مصور عقاري بالدار البيضاء',
    titre: 'التصوير العقاري بالدار البيضاء',
    chapo: (min) =>
      `عقارك يستحق أن يُرى في أفضل حالاته. ينتقل المصور إلى منزلك، ثم تُعدَّل كل صورة وتُسلَّم خلال ${livraisonHeures} ساعة، جاهزة لإعلاناتك. ابتداءً من ${min}، والحجز من التطبيق.`,
  },
  fonctionnement: {
    titre: 'كيف تجري جلسة التصوير',
    paragraphes: [
      'ينتقل مصورنا إلى منزلك بمعدات احترافية. تُصوَّر كل غرفة في الضوء الطبيعي، ثم تُعدَّل كل صورة على حدة: الإضاءة والألوان واستقامة الخطوط.',
      'النتيجة: صور واضحة ووفية للواقع، جاهزة لإعلانات الكراء القصير أو الكراء الطويل أو البيع. تدوم جلسة التصوير ساعة واحدة في عين المكان، مهما كانت مساحة المسكن.',
    ],
  },
  prix: {
    titre: 'أسعار التصوير العقاري',
    texte: 'يختلف السعر حسب حجم المسكن، ويظهر في التطبيق قبل التأكيد.',
    legende: 'أسعار التصوير العقاري حسب المسكن',
    colonnes: { logement: 'المسكن', photos: 'الصور المعدّلة', prix: 'السعر', option: 'جولة 360°' },
    logements: {
      studio: 'استوديو',
      appartement: 'شقة حتى 3 غرف نوم',
      villa: 'شقة كبيرة / فيلا',
    },
    photos: (n) => `${n} صورة`,
    note: `جلسة تصوير لمدة ساعة في عين المكان؛ ويضيف خيار 360° مدة ${duree360Minutes} دقيقة. السعر نفسه للأفراد والمهنيين.`,
    lien: 'جميع الأسعار',
  },
  portfolio: {
    titre: 'جلسة تصوير من Najem بالصور',
    texte: 'صور استوديو بالدار البيضاء، التُقطت في الضوء الطبيعي وعُدِّلت كل صورة على حدة.',
    alts: [
      'صالون استوديو بالدار البيضاء، أريكة زاوية وباب زجاجي',
      'ركن الطعام مع طاولة مستديرة ومرآة ذهبية',
      'غرفة المعيشة من جهة الطاولة، في الضوء الطبيعي',
      'مقعد برتقالي في غرفة المعيشة',
      'مرآة ذهبية على شكل شمس ولوحة زهور على الجدار',
      'باقة زهور مجففة في ركن مضيء',
      'وسائد ملونة على أريكة بيج',
    ],
  },
  visite: {
    titre: 'خيار الجولة الافتراضية 360°',
    texte: (petit, grand) =>
      `جولة كاملة في المسكن، غرفة بغرفة، للزوار الذين يكتشفونه عن بُعد. خيار إضافي لجلسة التصوير: +${petit} للاستوديو أو الشقة حتى 3 غرف نوم، و+${grand} للشقة الكبيرة أو الفيلا، مع ${duree360Minutes} دقيقة إضافية في عين المكان.`,
  },
  inclus: {
    titre: 'ما تشمله الخدمة',
    liste: [
      'تنقل المصور والتصوير في عين المكان.',
      'تعديل كل صورة: الإضاءة والألوان واستقامة الخطوط.',
      'صور عالية الدقة بمقاس الإعلانات على الإنترنت.',
      'حرية استعمال الصور في إعلاناتك.',
      'سعر ثابت يظهر قبل الحجز.',
    ],
  },
  pourQui: {
    titre: 'لمن هذه الخدمة؟',
    liste: [
      'ملاك الكراء القصير',
      'شركات الكونسيرج ومسيرو العقارات',
      'الكراء الطويل',
      'بيع شقة أو فيلا',
      'الوكالات العقارية',
    ],
  },
  bonASavoir: {
    titre: 'معلومات مفيدة',
    liste: [
      'يجب أن يكون المسكن نظيفا ومرتبا عند وصول المصور. يُحجز التنظيف بشكل منفصل من التطبيق.',
      'لا يظهر أي شخص في الصور: احرص على ترتيب أوراقك وأغراضك الشخصية.',
      'لا تنشر Najem صورك أبدا دون موافقتك الكتابية.',
      'تغيير الموعد أو الإلغاء مجانا حتى 24 ساعة قبل الموعد.',
    ],
  },
  liens: {
    titre: 'للمزيد',
    menage: 'تنظيف قبل جلسة التصوير',
    professionnels: 'تنظيف شقق الكراء القصير',
    tarifs: 'جميع الأسعار',
    application: 'تطبيق Najem',
  },
  questions: {
    titre: 'أسئلة شائعة',
    items: [
      {
        id: 'shooting-prix',
        question: 'كم تكلف جلسة تصوير عقاري بالدار البيضاء؟',
        reponse: (p) =>
          `لدى Najem Clean Service، تكلف جلسة التصوير ${p(studio.prix)} للاستوديو، و${p(appartement.prix)} للشقة حتى 3 غرف نوم، و${p(villa.prix)} للشقة الكبيرة أو الفيلا. ويظهر السعر في التطبيق قبل التأكيد.`,
      },
      {
        id: 'shooting-photos',
        question: 'كم عدد الصور المسلَّمة، وفي أي أجل؟',
        reponse: () =>
          `${studio.photos} صورة للاستوديو، و${appartement.photos} صورة للشقة حتى 3 غرف نوم، و${villa.photos} صورة للشقة الكبيرة أو الفيلا. تُعدَّل كل صورة، وتُسلَّم كلها خلال ${livraisonHeures} ساعة.`,
      },
      {
        id: 'shooting-360',
        question: 'ما هي الجولة الافتراضية 360°؟',
        reponse: (p) =>
          `هي جولة كاملة في المسكن، غرفة بغرفة. تُضاف كخيار إلى جلسة التصوير: +${p(studio.option360)} للاستوديو أو الشقة حتى 3 غرف نوم، و+${p(villa.option360)} للشقة الكبيرة أو الفيلا، مع ${duree360Minutes} دقيقة إضافية في عين المكان.`,
      },
      {
        id: 'shooting-menage',
        question: 'هل يجب تنظيف المسكن قبل جلسة التصوير؟',
        reponse: () =>
          'نعم: يجب أن يكون المسكن نظيفا ومرتبا عند وصول المصور. وإن لزم الأمر، احجز تنظيفا بشكل منفصل من التطبيق قبل جلسة التصوير.',
      },
      {
        id: 'shooting-pro',
        question: 'هل يدفع المهنيون السعر نفسه؟',
        reponse: () =>
          'نعم. تُقدَّم جلسة التصوير بالسعر نفسه للأفراد والمهنيين: الملاك وشركات الكونسيرج والوكالات.',
      },
      {
        id: 'shooting-reserver',
        question: 'كيف أحجز جلسة تصوير؟',
        reponse: () =>
          'من تطبيق Najem Clean Service: اختر جلسة التصوير المناسبة لمسكنك، وأضف الجولة الافتراضية 360° إن شئت، ثم أكّد. تغيير الموعد أو الإلغاء مجاني حتى 24 ساعة قبل الموعد.',
      },
    ],
  },
  schema: {
    nomPage: 'التصوير العقاري بالدار البيضاء — Najem Clean Service',
    descriptionPage:
      'التصوير العقاري بالدار البيضاء: صور معدّلة لإعلانات الكراء أو البيع، تُسلَّم خلال 48 ساعة، مع جولة افتراضية 360° كخيار. الأسعار والحجز.',
    nomService: 'التصوير العقاري بالدار البيضاء',
    typeService: 'التصوير العقاري',
    offre: (logement, photos) => `جلسة تصوير - ${logement} (${photos} صورة معدّلة)`,
    option: 'خيار الجولة الافتراضية 360°',
  },
  encart: {
    surtitre: 'جديد',
    titre: 'التصوير العقاري',
    texte: (min) =>
      `صور معدّلة لمسكنك لإعلانات الكراء أو البيع، تُسلَّم خلال ${livraisonHeures} ساعة. ابتداءً من ${min}، مع جولة افتراضية 360° كخيار.`,
    lien: 'اكتشف التصوير العقاري',
  },
  tarifs: {
    titre: 'التصوير العقاري',
    ligne: (logement, prix, photos) => `${logement}: ${prix}، ${photos} صورة معدّلة (ساعة واحدة).`,
    option: (petit, grand) => `الجولة الافتراضية 360°: +${petit}، أو +${grand} للشقة الكبيرة أو الفيلا (${duree360Minutes} دقيقة).`,
    lien: 'التصوير العقاري',
  },
};

export const textesShooting: Record<Langue, TextesShooting> = { fr, en, ar };

/** Bloc « Shooting photo » de la page Tarifs, dans la langue voulue. */
export const blocTarifShooting = (
  langue: Langue,
  prix: (montant: number) => string,
): { titre: string; lignes: string[] } => {
  const t = textesShooting[langue];
  return {
    titre: t.tarifs.titre,
    lignes: [
      ...formulesShooting.map((formule) =>
        t.tarifs.ligne(t.prix.logements[formule.id], prix(formule.prix), formule.photos),
      ),
      t.tarifs.option(prix(studio.option360), prix(villa.option360)),
    ],
  };
};
