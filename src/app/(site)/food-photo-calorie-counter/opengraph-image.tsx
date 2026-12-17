import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'RepUp: take a photo of your plate and get the calories, protein, carbs and fat';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Food photo calorie counter', title: 'Take a photo of your plate. Get the calories in about 5 seconds.', accent: 'orange' });
}
