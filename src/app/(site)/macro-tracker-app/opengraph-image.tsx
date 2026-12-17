import { SHARE_SIZE, shareImage } from '@/components/site/share-image';

export const alt = 'RepUp macro tracker: set calories and a protein, carbs and fat split, then track each macro in grams';
export const size = SHARE_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareImage({ kicker: 'Macro tracker app', title: 'Protein, carbs and fat in grams, for the food you already eat.', accent: 'teal' });
}
