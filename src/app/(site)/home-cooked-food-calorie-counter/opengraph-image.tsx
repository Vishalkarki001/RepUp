import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'RepUp: calories for home-cooked Indian food by the katori, with less, normal or extra oil';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Home cooked food calories', title: 'Ghar ka khana, counted by the katori. Oil included.', accent: 'orange' });
}
