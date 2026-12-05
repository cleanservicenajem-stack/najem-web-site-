import type { Metadata } from 'next';
import { ShootingPhotoPage, metadataShooting } from '@/components/pages/ShootingPhoto';

/** « Shooting photo immobilier à Casablanca » (05/12/2026). Contenu : content/shooting.ts. */
export function generateMetadata(): Metadata {
  return metadataShooting('fr');
}

export default function ShootingPhoto() {
  return <ShootingPhotoPage langue="fr" />;
}
