import type { Langue } from '@/config/i18n';

/**
 * Textes des blocs de téléchargement de la page Application (haut de page,
 * prix, étapes, barre fixe), en français, anglais et arabe.
 *
 * Le français fait foi ; l'anglais et l'arabe le traduisent sans rien ajouter.
 * Arabe ajouté le 08/12/2026 : à faire relire par une personne arabophone.
 * Les prix, durées et noms de formules ne sont pas ici : ils viennent de la
 * grille (config/tarifs.ts, administration, content/i18n/commun.ts).
 */
export type TextesTelechargement = {
  hero: {
    surtitre: string;
    titreDebut: string;
    titreAccent: string;
    introduction: string;
    /** « Ménage à domicile dès » … « , prix affiché avant de réserver. » */
    prixAvant: string;
    prixApres: string;
    /** « Gratuite. Aussi disponible sur » */
    aussiSur: string;
    des: string;
    parMois: string;
    prixCles: { express: string; complet: string; abonnement: string };
    atouts: string[];
    whatsapp: string;
    pastillePrix: string;
    pastilleProduits: string;
    captureAlt: string;
  };
  prix: {
    surtitre: string;
    titre: string;
    introduction: string;
    photoAlt: string;
    photoLegende: string;
  };
  simulateur: {
    typeLogement: string;
    prixFixe: string;
    abonnementTitre: string;
    abonnementDetail: string;
    note: string;
    bouton: string;
  };
  etapes: {
    surtitre: string;
    titre: string;
    liste: { titre: string; texte: string }[];
  };
  barre: { bouton: string; aria: (boutique: string) => string };
};

const francais: TextesTelechargement = {
  hero: {
    surtitre: 'Application Najem Clean Service',
    titreDebut: 'Votre ménage à Casablanca,',
    titreAccent: 'réservé en 3 clics',
    introduction:
      'Choisissez votre ménage, votre créneau, et l’équipe Najem vient chez vous. Tout se réserve dans l’application, sur Android et iPhone.',
    prixAvant: 'Ménage à domicile dès',
    prixApres: ', prix affiché avant de réserver.',
    aussiSur: 'Gratuite. Aussi disponible sur',
    des: 'dès',
    parMois: 'par mois',
    prixCles: { express: 'Express', complet: 'Complet', abonnement: 'Abonnement' },
    atouts: [
      'Produits et matériel inclus',
      'Prestataires sélectionnés et vérifiés',
      'Facture dans l’application',
      'Modifiable gratuitement jusqu’à 24 h avant',
    ],
    whatsapp: 'Une question ? Écrivez-nous sur WhatsApp',
    pastillePrix: 'Ménage dès',
    pastilleProduits: 'Produits inclus',
    captureAlt:
      'Écran « Services » de l’application Najem Clean Service : ménage express appartement à 250 DH, bouton Réserver',
  },
  prix: {
    surtitre: 'Prix fixes',
    titre: 'Voir le prix de mon ménage',
    introduction: 'Choisissez votre logement : le prix est fixe et connu avant de réserver.',
    photoAlt:
      'Salon lumineux d’un studio à Casablanca après un ménage Najem : canapé, coussins et table basse rangés',
    photoLegende: 'Un studio à Casablanca après le passage de l’équipe Najem.',
  },
  simulateur: {
    typeLogement: 'Type de logement',
    prixFixe: 'prix fixe, connu avant de réserver',
    abonnementTitre: 'Abonnement 4 passages',
    abonnementDetail: 'par mois, sans engagement de durée',
    note: 'Produits et matériel inclus. Le prix exact, options comprises, s’affiche dans l’application avant de réserver.',
    bouton: 'Réserver dans l’application',
  },
  etapes: {
    surtitre: 'Comment ça marche',
    titre: 'Trois étapes, et votre ménage est réservé.',
    liste: [
      {
        titre: 'Choisissez',
        texte: 'Votre prestation et votre logement. Le prix s’affiche tout de suite, options comprises.',
      },
      {
        titre: 'Réservez',
        texte: 'La date et le créneau qui vous conviennent. Modifiable gratuitement jusqu’à 24 h avant.',
      },
      {
        titre: 'Profitez',
        texte: 'L’équipe Najem vient chez vous avec produits et matériel. Vous suivez tout dans l’application.',
      },
    ],
  },
  barre: {
    bouton: 'Télécharger l’application gratuite',
    aria: (boutique) => `Télécharger l’application Najem Clean Service sur ${boutique}`,
  },
};

const anglais: TextesTelechargement = {
  hero: {
    surtitre: 'Najem Clean Service app',
    titreDebut: 'Your home cleaning in Casablanca,',
    titreAccent: 'booked in 3 clicks',
    introduction:
      'Choose your cleaning and your time slot, and the Najem team comes to your home. Everything is booked in the app, on Android and iPhone.',
    prixAvant: 'Home cleaning from',
    prixApres: ', price shown before you book.',
    aussiSur: 'Free. Also available on',
    des: 'from',
    parMois: 'per month',
    prixCles: { express: 'Express', complet: 'Full', abonnement: 'Plan' },
    atouts: [
      'Products and equipment included',
      'Selected and verified providers',
      'Invoice in the app',
      'Free changes up to 24 h before',
    ],
    whatsapp: 'A question? Message us on WhatsApp',
    pastillePrix: 'Cleaning from',
    pastilleProduits: 'Products included',
    captureAlt:
      'Services screen of the Najem Clean Service app: express cleaning for an apartment at 250 DH, with a Book button',
  },
  prix: {
    surtitre: 'Fixed prices',
    titre: 'See the price of my cleaning',
    introduction: 'Choose your home: the price is fixed and known before you book.',
    photoAlt:
      'Bright living room of a studio in Casablanca after a Najem cleaning: sofa, cushions and coffee table tidied',
    photoLegende: 'A studio in Casablanca after the Najem team’s visit.',
  },
  simulateur: {
    typeLogement: 'Type of home',
    prixFixe: 'fixed price, known before you book',
    abonnementTitre: 'Plan with 4 visits',
    abonnementDetail: 'per month, no minimum term',
    note: 'Products and equipment included. The exact price, options included, is shown in the app before you book.',
    bouton: 'Book in the app',
  },
  etapes: {
    surtitre: 'How it works',
    titre: 'Three steps, and your cleaning is booked.',
    liste: [
      {
        titre: 'Choose',
        texte: 'Your service and your home. The price is shown right away, options included.',
      },
      {
        titre: 'Book',
        texte: 'The date and time slot that suit you. Free changes up to 24 h before.',
      },
      {
        titre: 'Enjoy',
        texte: 'The Najem team comes to your home with products and equipment. You follow everything in the app.',
      },
    ],
  },
  barre: {
    bouton: 'Download the free app',
    aria: (boutique) => `Download the Najem Clean Service app on ${boutique}`,
  },
};

const arabe: TextesTelechargement = {
  hero: {
    surtitre: 'تطبيق Najem Clean Service',
    titreDebut: 'تنظيف منزلك بالدار البيضاء،',
    titreAccent: 'بحجز في 3 نقرات',
    introduction:
      'اختر خدمة التنظيف والموعد، وفريق Najem يأتي إلى منزلك. الحجز كله يتم داخل التطبيق، على الأندرويد والآيفون.',
    prixAvant: 'تنظيف المنازل ابتداء من',
    prixApres: '، والسعر يظهر قبل الحجز.',
    aussiSur: 'مجاني. متوفر أيضا على',
    des: 'ابتداء من',
    parMois: 'في الشهر',
    prixCles: { express: 'سريع', complet: 'شامل', abonnement: 'اشتراك' },
    atouts: [
      'المواد والمعدات مشمولة',
      'مقدمو خدمات مختارون وتم التحقق منهم',
      'الفاتورة داخل التطبيق',
      'تعديل مجاني حتى 24 ساعة قبل الموعد',
    ],
    whatsapp: 'لديك سؤال؟ راسلنا على واتساب',
    pastillePrix: 'تنظيف ابتداء من',
    pastilleProduits: 'المواد مشمولة',
    captureAlt:
      'شاشة الخدمات في تطبيق Najem Clean Service: تنظيف سريع لشقة بسعر 250 درهم مع زر الحجز',
  },
  prix: {
    surtitre: 'أسعار ثابتة',
    titre: 'اعرف سعر تنظيف منزلك',
    introduction: 'اختر نوع مسكنك: السعر ثابت ومعروف قبل الحجز.',
    photoAlt: 'صالون مضيء في استوديو بالدار البيضاء بعد تنظيف Najem: أريكة ووسائد وطاولة مرتبة',
    photoLegende: 'استوديو بالدار البيضاء بعد مرور فريق Najem.',
  },
  simulateur: {
    typeLogement: 'نوع المسكن',
    prixFixe: 'سعر ثابت ومعروف قبل الحجز',
    abonnementTitre: 'اشتراك 4 زيارات',
    abonnementDetail: 'في الشهر، بدون التزام بمدة',
    note: 'المواد والمعدات مشمولة. السعر النهائي، مع الخيارات، يظهر في التطبيق قبل الحجز.',
    bouton: 'احجز عبر التطبيق',
  },
  etapes: {
    surtitre: 'كيف يعمل',
    titre: 'ثلاث خطوات، وتنظيف منزلك محجوز.',
    liste: [
      { titre: 'اختر', texte: 'الخدمة ونوع المسكن. السعر يظهر مباشرة، مع الخيارات.' },
      { titre: 'احجز', texte: 'التاريخ والموعد المناسبان لك. تعديل مجاني حتى 24 ساعة قبل الموعد.' },
      { titre: 'استمتع', texte: 'فريق Najem يأتي إلى منزلك بالمواد والمعدات. وتتابع كل شيء من التطبيق.' },
    ],
  },
  barre: {
    bouton: 'حمّل التطبيق مجانا',
    aria: (boutique) => `حمّل تطبيق Najem Clean Service من ${boutique}`,
  },
};

export const textesTelechargement: Record<Langue, TextesTelechargement> = {
  fr: francais,
  en: anglais,
  ar: arabe,
};
