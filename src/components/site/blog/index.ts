import type { ReactNode } from 'react';
import type { TocItem } from '../article';
import type { Faq } from '../seo';
import * as chai from './chai-calories';
import * as photoTest from './food-photo-calorie-counter-test';
import * as label from './how-to-read-nutrition-label-india';
import * as oil from './oil-ghee-hidden-calories';
import * as protein from './protein-per-100-calories-indian-foods';
import * as rawCooked from './raw-vs-cooked-food-weight-calories';
import * as rotiRice from './roti-vs-rice-calories';
import * as appsDiffer from './why-calorie-apps-show-different-numbers';

/** Each post's body (default export), its "On this page" list and its questions (also in FAQ schema). */
export type PostBody = { default: () => ReactNode; toc: TocItem[]; faqs: Faq[] };

export const POST_BODIES: Record<string, PostBody> = {
  'food-photo-calorie-counter-test': photoTest,
  'how-to-read-nutrition-label-india': label,
  'roti-vs-rice-calories': rotiRice,
  'raw-vs-cooked-food-weight-calories': rawCooked,
  'oil-ghee-hidden-calories': oil,
  'chai-calories': chai,
  'protein-per-100-calories-indian-foods': protein,
  'why-calorie-apps-show-different-numbers': appsDiffer,
};
