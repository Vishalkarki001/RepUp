import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'RepUp: count calories without a food scale using katori, roti, glass and handful servings';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'No food scale needed', title: 'Count calories with a katori, a roti and a glass.', accent: 'green' });
}
