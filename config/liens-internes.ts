import type { LangueTraduite } from '@/config/i18n';

/**
 * Libellés des liens internes ajoutés le 03/12/2026 (analyse SEO du 02/12) :
 * ils renvoient vers les pages peu citées dans le corps du site. En arabe, le
 * lien vers l'accueil porte les mots « شركة تنظيف المنازل بالدار البيضاء »,
 * que l'accueil arabe vise et que d'autres pages captaient à sa place.
 */
export const libellesLiensInternes: Record<
  LangueTraduite,
  {
    accueil: string;
    tarifs: string;
    femmeDeMenage: string;
    canapeTapis: string;
    services: string;
    aPropos: string;
  }
> = {
  en: {
    accueil: 'Home cleaning in Casablanca',
    tarifs: 'Home cleaning prices',
    femmeDeMenage: 'Maid in Casablanca',
    canapeTapis: 'Sofa and carpet cleaning',
    services: 'All our services',
    aPropos: 'About Najem Clean Service',
  },
  ar: {
    accueil: 'شركة تنظيف المنازل بالدار البيضاء',
    tarifs: 'أسعار تنظيف المنازل',
    femmeDeMenage: 'عاملة نظافة في الدار البيضاء',
    canapeTapis: 'تنظيف الأرائك والزرابي',
    services: 'جميع خدماتنا',
    aPropos: 'من نحن',
  },
};
