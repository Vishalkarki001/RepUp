import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'RepUp: a calorie counter for women with a target from your own stats, plus protein, iron and calcium from Indian food';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Calorie counter for women', title: 'Your own calorie target, plus protein, iron and calcium.', accent: 'rose' });
}
