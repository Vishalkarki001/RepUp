import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'RepUp eating out calorie counter: calories in biryani, butter chicken, naan and other restaurant food in India';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Eating out calorie counter', title: 'Biryani, butter chicken, naan: what restaurant food really costs.', accent: 'violet' });
}
