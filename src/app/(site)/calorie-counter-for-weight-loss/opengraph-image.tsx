import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'RepUp calorie counter for weight loss: a fat-loss target of about half a kilo a week, with Indian food';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Calorie counter for weight loss', title: 'Lose about ½ kg a week, counting roti, dal and chai.', accent: 'green' });
}
