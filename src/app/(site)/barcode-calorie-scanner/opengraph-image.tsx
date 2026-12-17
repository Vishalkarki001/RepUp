import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'RepUp barcode scanner: scan a packet’s barcode to log its calories, protein, carbs and fat';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Barcode calorie scanner', title: 'Scan the packet. Log the calories, protein, carbs and fat.', accent: 'blue' });
}
