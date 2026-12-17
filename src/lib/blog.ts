/**
 * The RepUp blog (/blog/<slug>). One entry per post: its words live in
 * src/components/site/blog/<slug>.tsx. Numbers in posts come from RepUp's own
 * food list (src/lib/food/foods.ts) or from tests we really ran, never made up.
 */
import type { Accent } from '@/components/site/accents';

export type BlogCategory = 'Food' | 'Gym' | 'Running';

export type BlogPost = {
  slug: string;
  /** The H1. */
  title: string;
  /** <title>: 50–65 characters, main keyword first. */
  metaTitle: string;
  /** Meta description: 140–160 characters. */
  description: string;
  category: BlogCategory;
  /** YYYY-MM-DD */
  published: string;
  updated: string;
  readMins: number;
  accent: Accent;
  keywords: string[];
  /** The RepUp page most related to the post (shown as "Try it" at the end). */
  product: { path: string; label: string };
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'food-photo-calorie-counter-test',
    title: 'I photographed 4 Indian plates to test AI calorie counting. Here’s what it got right and wrong',
    metaTitle: 'AI Food Photo Calorie Counter: 4 Indian Plates Tested',
    description:
      'Dosa, chole bhature, naan with paneer and oats, run through RepUp’s photo calorie check. Real numbers, what it missed, and how to get a better estimate.',
    category: 'Food',
    published: '2026-12-17',
    updated: '2026-12-17',
    readMins: 7,
    accent: 'orange',
    keywords: [
      'AI food photo calorie counter',
      'food photo calorie test',
      'calorie counter by photo accuracy',
      'AI calorie counter Indian food',
      'snap a photo calories',
      'how accurate is AI calorie counting',
    ],
    product: { path: '/food-photo-calorie-counter', label: 'Calories from a food photo' },
  },
  {
    slug: 'how-to-read-nutrition-label-india',
    title: 'How to read a nutrition label on an Indian packet (per 100 g vs per serving)',
    metaTitle: 'How to Read a Nutrition Label in India: Per 100 g vs Serving',
    description:
      'The back of a biscuit or namkeen packet, explained: per 100 g vs per serving, energy in kcal vs kJ, added sugar and the one check that catches wrong labels.',
    category: 'Food',
    published: '2026-12-17',
    updated: '2026-12-17',
    readMins: 6,
    accent: 'blue',
    keywords: [
      'how to read nutrition label India',
      'nutrition facts label explained',
      'per 100 g vs per serving',
      'packaged food calories India',
      'food label kcal kJ',
      'FSSAI nutrition label',
    ],
    product: { path: '/barcode-calorie-scanner', label: 'Barcode calorie scanner' },
  },
  {
    slug: 'roti-vs-rice-calories',
    title: 'Roti vs rice: calories, protein and which one fills you up more',
    metaTitle: 'Roti vs Rice Calories: Which Is Better for Weight Loss?',
    description:
      '1 roti has 106 kcal, 1 katori of rice 195 kcal. A fair side-by-side of roti and rice by serving and per 100 g, plus brown rice, jeera rice and paratha.',
    category: 'Food',
    published: '2026-12-17',
    updated: '2026-12-17',
    readMins: 6,
    accent: 'green',
    keywords: [
      'roti vs rice calories',
      'roti or rice for weight loss',
      'chapati vs rice',
      'calories in 1 roti',
      'calories in 1 katori rice',
      'brown rice vs white rice calories',
    ],
    product: { path: '/calorie-counter-for-weight-loss', label: 'Calorie counter for weight loss' },
  },
  {
    slug: 'raw-vs-cooked-food-weight-calories',
    title: 'Raw vs cooked weight: why 100 g of rice can be 130 or 360 calories',
    metaTitle: 'Raw vs Cooked Weight: Rice, Dal & Chicken Calories Explained',
    description:
      'Raw rice is 360 kcal per 100 g, cooked rice 130. Why weighing raw or cooked changes everything for rice, dal, poha and chicken, and which number to log.',
    category: 'Food',
    published: '2026-12-17',
    updated: '2026-12-17',
    readMins: 6,
    accent: 'teal',
    keywords: [
      'raw vs cooked weight calories',
      'cooked rice calories per 100g',
      'raw rice vs cooked rice',
      'dal raw vs cooked calories',
      'should I weigh food raw or cooked',
      'chicken raw vs cooked protein',
    ],
    product: { path: '/track-calories-without-weighing', label: 'Count calories without a scale' },
  },
  {
    slug: 'oil-ghee-hidden-calories',
    title: 'The tadka tax: how much oil and ghee really add to Indian home food',
    metaTitle: 'Oil & Ghee Calories in Indian Food: The Hidden Tadka Calories',
    description:
      '1 tsp of oil is 44 kcal and 1 tsp of ghee 45 kcal. How much a tadka, a ghee roti or a sabzi really adds, and an easy way to log it without measuring.',
    category: 'Food',
    published: '2026-12-17',
    updated: '2026-12-17',
    readMins: 5,
    accent: 'rose',
    keywords: [
      'oil calories Indian cooking',
      'ghee calories 1 tsp',
      'hidden calories Indian food',
      'tadka calories',
      'roti with ghee calories',
      'how much oil in sabzi',
    ],
    product: { path: '/home-cooked-food-calorie-counter', label: 'Home-cooked food calories' },
  },
  {
    slug: 'chai-calories',
    title: 'How many calories are in your chai? (and what 3 cups a day add up to)',
    metaTitle: 'Chai Calories: 1 Cup of Tea With Milk & Sugar = 75 kcal',
    description:
      'One cup of chai with milk and sugar is about 75 kcal, without sugar 45. What 3 cups a day add up to in a week and a month, and easy ways to cut it.',
    category: 'Food',
    published: '2026-12-17',
    updated: '2026-12-17',
    readMins: 4,
    accent: 'violet',
    keywords: [
      'chai calories',
      'calories in tea with milk and sugar',
      'tea without sugar calories',
      'chai for weight loss',
      'how many calories in 1 cup tea',
      'coffee with milk calories',
    ],
    product: { path: '/food-diary-app', label: 'Food diary' },
  },
  {
    slug: 'protein-per-100-calories-indian-foods',
    title: 'Protein per 100 calories: the Indian foods that give you the most protein',
    metaTitle: 'High Protein Indian Foods Ranked by Protein per 100 Calories',
    description:
      'Soya chunks, egg whites, chicken, low-fat paneer, dal and more, ranked by grams of protein per 100 kcal from RepUp’s food list. Veg and non-veg.',
    category: 'Food',
    published: '2026-12-17',
    updated: '2026-12-17',
    readMins: 6,
    accent: 'blue',
    keywords: [
      'protein per 100 calories',
      'high protein low calorie Indian food',
      'best protein sources India',
      'protein density foods',
      'soya chunks protein',
      'paneer vs chicken protein',
    ],
    product: { path: '/protein-tracker-app', label: 'Protein tracker' },
  },
  {
    slug: 'why-calorie-apps-show-different-numbers',
    title: 'Why two calorie apps show different numbers for the same dal',
    metaTitle: 'Why Calorie Apps Show Different Numbers (and Which to Trust)',
    description:
      'Same dal, three different calorie counts. Recipes, raw vs cooked, serving sizes and wrong labels explained, plus the 4-4-9 check that spots bad data.',
    category: 'Food',
    published: '2026-12-17',
    updated: '2026-12-17',
    readMins: 6,
    accent: 'teal',
    keywords: [
      'why calorie apps are different',
      'calorie app accuracy',
      'most accurate calorie counter',
      'calorie counting mistakes',
      '4 4 9 rule calories',
      'how calories are calculated',
    ],
    product: { path: '/macro-tracker-app', label: 'Macro tracker' },
  },
];

export const blogPost = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);
export const blogPath = (p: Pick<BlogPost, 'slug'>) => `/blog/${p.slug}`;

/** Other posts to read next: same category first, newest first. */
export function relatedPosts(p: BlogPost, n = 3): BlogPost[] {
  return BLOG_POSTS.filter((x) => x.slug !== p.slug)
    .sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category) || b.published.localeCompare(a.published))
    .slice(0, n);
}

/** "17 December 2026" */
export function longDate(iso: string) {
  return new Date(`${iso}T00:00:00+05:30`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
}
