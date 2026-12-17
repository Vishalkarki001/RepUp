import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'RepUp protein tracker: protein per food and per day in Indian food, against a target from your body weight';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Protein tracker app', title: 'Dal, paneer, eggs, chicken: your protein for the day, added up.', accent: 'violet' });
}
