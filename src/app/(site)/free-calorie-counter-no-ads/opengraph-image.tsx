import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'RepUp: a free calorie counter with no ads, no premium tier, barcode scan and food photo included';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Free calorie counter · no ads', title: 'Barcode, food photo, every nutrient. No ads, no premium.', accent: 'green' });
}
