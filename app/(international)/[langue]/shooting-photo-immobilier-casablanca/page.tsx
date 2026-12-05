import type { Metadata } from 'next';
import { ShootingPhotoPage, metadataShooting } from '@/components/pages/ShootingPhoto';
import { lireLangue } from '@/lib/i18n';

/** Shooting photo immobilier en anglais et en arabe : même composant que la page française. */
type Props = { params: Promise<{ langue: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return metadataShooting(await lireLangue(params));
}

export default async function ShootingPhotoTraduit({ params }: Props) {
  const langue = await lireLangue(params);
  return <ShootingPhotoPage langue={langue} />;
}
