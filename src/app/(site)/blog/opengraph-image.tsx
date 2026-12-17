import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'The RepUp blog: food, calories, gym and running, with real numbers';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  return shareImage({ kicker: 'The RepUp blog', title: 'Food, calories, gym and running, with real numbers from Indian kitchens' });
}
