import { CompteurVisites } from '@/components/analytics/CompteurVisites';

/**
 * Pages réservées à la publicité (ajoutées le 07/12/2026) : sans en-tête, menu
 * ni pied de page, pour qu'une seule action reste visible. Le compteur de
 * visites reste actif : c'est lui qui mesure les clics vers les boutiques.
 */
export default function PubLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <main id="contenu">{children}</main>
      <CompteurVisites />
    </>
  );
}
