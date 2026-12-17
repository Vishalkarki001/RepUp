import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'RepUp bulking calorie tracker: a build-muscle calorie target, protein and gym lifts in one free app';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Bulking calorie tracker', title: 'Eat 300 kcal over maintenance. Watch your lifts go up.', accent: 'orange' });
}
