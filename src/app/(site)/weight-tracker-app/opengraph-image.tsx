import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'RepUp: a free weight tracker with a body weight chart and a weekly weigh-in reminder';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Weight tracker app', title: 'One weigh-in a week. A chart that shows the real trend.', accent: 'blue' });
}
