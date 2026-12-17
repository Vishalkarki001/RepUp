import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'RepUp gym diet tracker: log workouts in kg and meals with protein in one free app';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Gym diet tracker', title: 'Your sets and your meals in one app, with a report every Sunday.', accent: 'violet' });
}
