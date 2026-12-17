import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'RepUp calorie counter in Hinglish: search roti, chawal, dal, dahi, anda and kela to see their calories';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Calorie counter · Hinglish', title: 'Roti, dahi, anda: Hinglish mein likho, calorie dekho.', accent: 'rose' });
}
