import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'RepUp food diary: breakfast, lunch, dinner and snacks for each day, with calories and protein for Indian food';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Food diary app', title: 'Every meal, every day. Copy yesterday’s lunch in one tap.', accent: 'rose' });
}
