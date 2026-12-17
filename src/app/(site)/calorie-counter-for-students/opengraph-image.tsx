import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'RepUp calorie counter for students: count hostel mess food by roti and katori for free';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Calorie counter for students', title: 'Count your mess thali by roti and katori. Free, no ads.', accent: 'teal' });
}
