import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'RepUp nutrition tracker: iron, calcium, fibre, vitamins and more for each day, with % Daily Value';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Nutrition tracker app', title: 'Iron, calcium, fibre and vitamins, not just calories.', accent: 'blue' });
}
