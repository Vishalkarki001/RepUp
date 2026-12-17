import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'RepUp Ask Coach: ask an AI about your own meals in Hindi or English';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'AI nutrition coach', title: 'Ask an AI about the food you really ate, in Hindi or English.', accent: 'violet' });
}
