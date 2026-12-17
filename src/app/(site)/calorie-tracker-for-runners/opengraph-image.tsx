import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'RepUp calorie tracker for runners: GPS runs with a calorie estimate, and Indian food logged in the same free app';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Calorie tracker for runners', title: 'Track the run and the meal after it, in one free app.', accent: 'teal' });
}
