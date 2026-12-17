import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'RepUp water tracker: tap a glass of 250 ml and get a nudge to drink water';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Water tracker', title: '8 glasses a day, one tap each, with a nudge at 11, 3 and 7.', accent: 'blue' });
}
