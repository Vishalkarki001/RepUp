/** Public website facts shared by the landing pages, sitemap, robots and JSON-LD. */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://getrepup.vercel.app').replace(/\/$/, '');
export const SITE_NAME = 'RepUp';
export const SITE_TAGLINE = 'Free gym workout, running and calorie tracker: log sets, reps and kg, track your runs, count calories in Indian food.';

export type PageGroup = 'gym' | 'running' | 'both' | 'food';

/** Footer headings for the groups of guides. */
export const PAGE_GROUPS: { id: PageGroup; label: string }[] = [
  { id: 'gym', label: 'Gym' },
  { id: 'running', label: 'Running' },
  { id: 'both', label: 'Gym + running' },
  { id: 'food', label: 'Food & calories' },
];

/**
 * Every landing page, in footer order. `path` is the URL; `label` is the
 * short link text used in the shared footer (internal links help SEO).
 */
export const LANDING_PAGES = [
  { path: '/', label: 'Gym workout tracker', group: 'gym' },
  { path: '/workout-log', label: 'Workout log book', group: 'gym' },
  { path: '/progressive-overload-tracker', label: 'Progressive overload tracker', group: 'gym' },
  { path: '/push-pull-legs-workout-planner', label: 'Push pull legs planner', group: 'gym' },
  { path: '/beginner-gym-workout-plan', label: 'Beginner gym plan', group: 'gym' },
  { path: '/weight-loss-workout-tracker', label: 'Weight loss workout tracker', group: 'gym' },
  { path: '/muscle-gain-workout-log', label: 'Muscle gain & protein', group: 'gym' },
  { path: '/gym-workout-tracker-hindi', label: 'Gym diary app (Hindi)', group: 'gym' },
  { path: '/strength-training-for-women', label: 'Strength training for women', group: 'gym' },
  { path: '/offline-workout-tracker', label: 'Offline workout app', group: 'gym' },
  { path: '/one-rep-max-calculator', label: '1 rep max calculator', group: 'gym' },
  { path: '/muscle-ups-for-runners', label: 'Muscle-ups for runners', group: 'gym' },
  { path: '/how-to-track-workout-progress', label: 'Track workout progress', group: 'gym' },
  { path: '/full-body-workout-plan', label: 'Full body plan', group: 'gym' },
  { path: '/upper-lower-split', label: 'Upper lower split', group: 'gym' },
  { path: '/how-many-sets-per-week', label: 'Sets per week', group: 'gym' },
  { path: '/how-to-increase-bench-press', label: 'Increase bench press', group: 'gym' },
  { path: '/gym-leaderboard-app', label: 'Weekly gym leaderboard', group: 'gym' },
  { path: '/ai-gym-coach-app', label: 'AI gym coach (Hindi & English)', group: 'gym' },
  { path: '/workout-reminder-app', label: 'Workout reminder app', group: 'gym' },
  { path: '/barbell-plate-calculator', label: 'Barbell plate calculator', group: 'gym' },
  { path: '/free-gym-app-no-ads', label: 'Free gym app (no ads)', group: 'gym' },

  { path: '/running-tracker-app', label: 'Running tracker app', group: 'running' },
  { path: '/couch-to-5k-plan', label: 'Couch to 5K plan', group: 'running' },
  { path: '/running-pace-calculator', label: 'Running pace calculator', group: 'running' },
  { path: '/walking-tracker-app', label: 'Walking tracker', group: 'running' },
  { path: '/10k-training-plan', label: '10K training plan', group: 'running' },
  { path: '/half-marathon-training-plan', label: 'Half marathon plan', group: 'running' },
  { path: '/running-for-weight-loss', label: 'Running for weight loss', group: 'running' },
  { path: '/running-in-hot-weather', label: 'Running in the heat', group: 'running' },
  { path: '/treadmill-workout-log', label: 'Treadmill log', group: 'running' },
  { path: '/improve-5k-time', label: 'Run a faster 5K', group: 'running' },
  { path: '/how-to-start-running', label: 'How to start running', group: 'running' },
  { path: '/how-to-increase-running-stamina', label: 'Build running stamina', group: 'running' },
  { path: '/marathon-training-plan', label: 'Marathon training plan', group: 'running' },
  { path: '/interval-running-workouts', label: 'Interval running workouts', group: 'running' },
  { path: '/10000-steps-a-day', label: '10,000 steps a day', group: 'running' },
  { path: '/walking-for-weight-loss', label: 'Walking for weight loss', group: 'running' },
  { path: '/steps-to-km-calculator', label: 'Steps to km calculator', group: 'running' },
  { path: '/calories-burned-walking-calculator', label: 'Walking calories calculator', group: 'running' },
  { path: '/track-steps-without-smartwatch', label: 'Track steps without a watch', group: 'running' },

  { path: '/gym-and-running-tracker', label: 'Gym + running tracker', group: 'both' },
  { path: '/hybrid-training-plan', label: 'Hybrid training plan', group: 'both' },
  { path: '/running-and-lifting-schedule', label: 'Running + lifting schedule', group: 'both' },
  { path: '/run-after-leg-day', label: 'Running after leg day', group: 'both' },
  { path: '/strength-training-for-runners', label: 'Strength training for runners', group: 'both' },
  { path: '/cardio-vs-weights-for-fat-loss', label: 'Cardio vs weights', group: 'both' },
  { path: '/fitness-tracker-app-india', label: 'Fitness tracker app (India)', group: 'both' },
  { path: '/weekly-fitness-planner', label: 'Weekly fitness planner', group: 'both' },
  { path: '/cardio-tracker-app', label: 'Cardio tracker', group: 'both' },
  { path: '/home-workout-and-walking-plan', label: 'Home workout + walking', group: 'both' },

  { path: '/calorie-counter-app', label: 'Calorie counter app', group: 'food' },
  { path: '/calorie-calculator', label: 'Calorie calculator', group: 'food' },
  { path: '/protein-calculator', label: 'Protein calculator', group: 'food' },
  { path: '/calories', label: 'Indian food calorie chart', group: 'food' },
  { path: '/how-to-count-calories-indian-food', label: 'Counting calories (Indian)', group: 'food' },
  { path: '/high-protein-vegetarian-indian-diet', label: 'Veg protein diet', group: 'food' },
  { path: '/indian-diet-plan-for-weight-loss', label: 'Weight loss diet plan', group: 'food' },
  { path: '/healthy-indian-snacks-for-weight-loss', label: 'Healthy Indian snacks', group: 'food' },
  { path: '/weight-gain-diet-indian', label: 'Weight gain diet', group: 'food' },
  { path: '/protein-rich-indian-breakfast', label: 'Protein breakfast', group: 'food' },
  { path: '/bmi-calculator', label: 'BMI calculator', group: 'food' },
  { path: '/water-intake-calculator', label: 'Water intake calculator', group: 'food' },
] as const satisfies readonly { path: string; label: string; group: PageGroup }[];

export type LandingPath = (typeof LANDING_PAGES)[number]['path'];

/**
 * Food / product landing pages added on 2026-12-17. Kept out of LANDING_PAGES on purpose so
 * the shared footer (and so every older page) stays exactly the same: these are reached from
 * the sitemap, /blog, llms.txt and links between the new pages. `accent` is the page colour.
 */
export const PRODUCT_PAGES = [
  { path: '/food-photo-calorie-counter', label: 'Calories from a food photo', accent: 'orange' },
  { path: '/barcode-calorie-scanner', label: 'Barcode calorie scanner', accent: 'blue' },
  { path: '/protein-tracker-app', label: 'Protein tracker', accent: 'violet' },
  { path: '/macro-tracker-app', label: 'Macro tracker', accent: 'teal' },
  { path: '/food-diary-app', label: 'Food diary', accent: 'rose' },
  { path: '/calorie-counter-for-weight-loss', label: 'Calorie counter for weight loss', accent: 'green' },
  { path: '/bulking-calorie-tracker', label: 'Bulking calorie tracker', accent: 'orange' },
  { path: '/calorie-counter-hindi', label: 'Calorie counter (Hindi)', accent: 'rose' },
  { path: '/nutrition-tracker-app', label: 'Vitamins & minerals tracker', accent: 'blue' },
  { path: '/gym-diet-tracker', label: 'Gym + diet tracker', accent: 'violet' },
  { path: '/water-tracker-app', label: 'Water tracker', accent: 'blue' },
  { path: '/ai-nutrition-coach', label: 'AI nutrition coach', accent: 'violet' },
  { path: '/calorie-counter-for-students', label: 'Calorie counter for students', accent: 'teal' },
  { path: '/home-cooked-food-calorie-counter', label: 'Home-cooked food calories', accent: 'orange' },
  { path: '/free-calorie-counter-no-ads', label: 'Free calorie counter (no ads)', accent: 'green' },
  { path: '/calorie-counter-for-women', label: 'Calorie counter for women', accent: 'rose' },
  { path: '/weight-tracker-app', label: 'Weight tracker', accent: 'blue' },
  { path: '/calorie-tracker-for-runners', label: 'Calorie tracker for runners', accent: 'teal' },
  { path: '/eating-out-calorie-counter', label: 'Eating out calories', accent: 'violet' },
  { path: '/track-calories-without-weighing', label: 'Count calories without a scale', accent: 'green' },
] as const satisfies readonly { path: string; label: string; accent: 'green' | 'orange' | 'blue' | 'violet' | 'rose' | 'teal' }[];

/** The blog home (/blog). Posts live at /blog/<slug> (src/lib/blog.ts). */
export const BLOG_PATH = '/blog';

/** Legal pages (needed for Google sign-in publishing and for users' trust). */
export const LEGAL_PAGES = [
  { path: '/about', label: 'About RepUp' },
  { path: '/privacy', label: 'Privacy policy' },
  { path: '/terms', label: 'Terms of use' },
] as const;

export const CONTACT_EMAIL = 'repup.contact@gmail.com';

/** Who makes RepUp (shown on /about, and in its schema). Only public profile links: no phone or personal email. */
export const FOUNDER = {
  name: 'Vishal Karki',
  role: 'Full-stack developer',
  place: { city: 'Almora', region: 'Uttarakhand', country: 'India', code: 'IN' },
  links: [
    { label: 'Portfolio', url: 'https://vishalkarki001.vercel.app/' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/vishal-karki-3393b22b3/' },
    { label: 'GitHub', url: 'https://github.com/Vishalkarki001' },
  ],
} as const;

/** Path prefixes whose pages are all public (one page per food: /calories/roti-chapati-plain …). */
export const MARKETING_PREFIXES: readonly string[] = [
  '/calories/',
  '/blog/',
  // Share pictures of the product pages (<page>/opengraph-image.tsx; Next.js may add "-<hash>" to the name),
  // public so WhatsApp, X and Google can fetch them.
  ...PRODUCT_PAGES.map((p) => `${p.path}/opengraph-image`),
];

/** When each public page's content last changed (YYYY-MM-DD), for the sitemap. Update a page's date when you change what it says, not on every deploy: Google trusts dates that only move when the page really changes. */
export const PAGE_UPDATED: Record<string, string> = {
  '/': '2026-12-17',
  '/10000-steps-a-day': '2026-11-30',
  '/10k-training-plan': '2026-11-13',
  '/about': '2026-12-02',
  '/beginner-gym-workout-plan': '2026-11-12',
  '/bmi-calculator': '2026-11-30',
  '/calorie-calculator': '2026-11-16',
  '/calorie-counter-app': '2026-12-17',
  '/calories-burned-walking-calculator': '2026-11-30',
  '/cardio-tracker-app': '2026-11-13',
  '/cardio-vs-weights-for-fat-loss': '2026-11-13',
  '/couch-to-5k-plan': '2026-11-13',
  '/fitness-tracker-app-india': '2026-11-13',
  '/full-body-workout-plan': '2026-11-30',
  '/gym-and-running-tracker': '2026-11-13',
  '/gym-workout-tracker-hindi': '2026-11-13',
  '/half-marathon-training-plan': '2026-11-13',
  '/healthy-indian-snacks-for-weight-loss': '2026-11-30',
  '/high-protein-vegetarian-indian-diet': '2026-11-30',
  '/home-workout-and-walking-plan': '2026-11-13',
  '/how-many-sets-per-week': '2026-11-30',
  '/how-to-count-calories-indian-food': '2026-11-30',
  '/gym-leaderboard-app': '2026-12-17',
  '/ai-gym-coach-app': '2026-12-15',
  '/workout-reminder-app': '2026-12-15',
  '/barbell-plate-calculator': '2026-12-15',
  '/free-gym-app-no-ads': '2026-12-15',
  '/how-to-increase-bench-press': '2026-11-30',
  '/how-to-increase-running-stamina': '2026-11-30',
  '/how-to-start-running': '2026-11-30',
  '/how-to-track-workout-progress': '2026-11-30',
  '/hybrid-training-plan': '2026-11-13',
  '/improve-5k-time': '2026-11-13',
  '/indian-diet-plan-for-weight-loss': '2026-11-30',
  '/interval-running-workouts': '2026-11-30',
  '/marathon-training-plan': '2026-11-30',
  '/muscle-gain-workout-log': '2026-11-12',
  '/muscle-ups-for-runners': '2026-11-30',
  '/offline-workout-tracker': '2026-12-14',
  '/one-rep-max-calculator': '2026-11-24',
  '/privacy': '2026-12-14',
  '/progressive-overload-tracker': '2026-11-12',
  '/protein-calculator': '2026-11-24',
  '/protein-rich-indian-breakfast': '2026-11-30',
  '/push-pull-legs-workout-planner': '2026-11-12',
  '/run-after-leg-day': '2026-11-13',
  '/running-and-lifting-schedule': '2026-11-13',
  '/running-for-weight-loss': '2026-11-13',
  '/running-in-hot-weather': '2026-11-13',
  '/running-pace-calculator': '2026-11-13',
  '/running-tracker-app': '2026-11-13',
  '/steps-to-km-calculator': '2026-11-30',
  '/strength-training-for-runners': '2026-11-13',
  '/strength-training-for-women': '2026-11-12',
  '/terms': '2026-11-13',
  '/track-steps-without-smartwatch': '2026-11-30',
  '/treadmill-workout-log': '2026-11-13',
  '/upper-lower-split': '2026-11-30',
  '/walking-for-weight-loss': '2026-11-30',
  '/walking-tracker-app': '2026-11-13',
  '/water-intake-calculator': '2026-11-30',
  '/weekly-fitness-planner': '2026-11-13',
  '/weight-gain-diet-indian': '2026-11-30',
  '/weight-loss-workout-tracker': '2026-11-12',
  '/workout-log': '2026-11-12',
  '/calories': '2026-11-16',
  '/login': '2026-11-30',
  // Product pages and the blog (2026-12-17)
  ...Object.fromEntries(PRODUCT_PAGES.map((p) => [p.path, '2026-12-17'])),
  '/blog': '2026-12-17',
};

/** The one-page-per-food pages (/calories/…) share a template and the food data: their date. */
export const FOOD_PAGES_UPDATED = '2026-12-02';

/** Paths served to everyone (no login needed). */
export const MARKETING_PATHS: readonly string[] = [
  ...LANDING_PAGES.map((p) => p.path).filter((p) => p !== '/'),
  ...PRODUCT_PAGES.map((p) => p.path),
  BLOG_PATH,
  ...LEGAL_PAGES.map((p) => p.path),
];

/** What the app really does: the only claims landing pages may make. */
export const APP_FACTS = [
  'Free to use, no ads',
  'Weekly plan by day (Mon–Sun) with sets × reps for each exercise',
  'Log every set: kg (or lb) and reps, tick when done',
  'Shows what you lifted last time and suggests today’s target (progressive overload)',
  'History by date; edit past workouts',
  'Progress charts per exercise, weekly sets per muscle, body-weight log',
  'Plate calculator for barbell lifts',
  'Your own exercises; ones people create are shared (name only, notes stay private) so others find them in search',
  'Forgiving search: typos, part of a name, "pushup", gym shorthand like db / ohp / rdl',
  'Works offline at the gym; saves to your account when back online',
  'Same data on phone and laptop (log in with email or Google)',
  'Installs on Android and iPhone home screen (PWA), light and dark mode',
  'Reminders (notifications): workout days, log lunch / dinner, water, weekly weigh-in, run days; skipped when already done. iPhone: installed app only',
  'Weekly leaderboard (opt-in): +10 per day with a finished workout of 3+ ticked sets (one a day), +5 per exercise where you beat your own best vs your last 8 weeks (each exercise once a week, no cap; jumps over 25% ignored), +20 for 3+ workouts; no weekly maximum; resets Monday 00:00 IST; others see first name + last initial, photo and points only, never weights',
] as const;

/**
 * Running mode: the only running claims pages may make. Note the limits:
 * it's a web app, so tracking needs the screen on and RepUp open.
 */
export const RUN_FACTS = [
  'Running mode: switch from the account menu (Workout mode / Running mode)',
  'Run or walk: GPS distance, moving time, average pace, splits for every km',
  'Pause / resume; a lock button so pocket or sweaty touches do nothing',
  'Voice and vibration at every km ("2 kilometres, last kilometre 6 minutes 5 seconds"), can be turned off',
  'Weather (temperature) at the start of a run',
  'Route map after the run (OpenStreetMap)',
  'Steps: counted with the phone motion sensor when available, otherwise estimated from distance (shown with ~)',
  'Calories: an estimate from distance and body weight (shown with ~)',
  'GPS smoothing so standing still or noisy GPS does not add fake distance',
  'Add a run or walk by hand (treadmill, or a run without the phone)',
  'Week view (tap a day to see its runs), history by month, progress: weekly km, longest run, best pace, pace chart',
  'Same account and data as workouts, synced to phone and laptop, free, no ads',
  'LIMIT: tracking needs the screen on and RepUp open (phone in hand or an armband); screen off / other apps pause GPS, and the gap is joined with a straight line',
  'LIMIT: no heart rate, no live notification, no Apple Watch / Wear OS app, no training plans built into the app (plans on the website are guides)',
] as const;

/** Food mode: the only food / calorie claims pages may make. */
export const FOOD_FACTS = [
  'Food mode: switch from the account menu (Workout / Running / Food mode)',
  'Diary by day (Mon–Sun strip): Breakfast, Lunch, Dinner, Snacks; kcal eaten vs daily target, kcal left, protein / carbs / fat',
  '2,400+ foods built in (Indian dishes and basics from IFCT, the Indian Nutrient Databank, USDA and recipes) with Indian servings: roti, katori, piece; searchable in Hindi / Hinglish names',
  'More foods from USDA FoodData Central; packaged foods by barcode (Open Food Facts); users can add a food from its pack label, shared with everyone',
  'Every food is checked: calories must match protein, carbs and fat (4 / 4 / 9 kcal per g)',
  'Oil / ghee: less, normal or extra for home-cooked dishes; quick add calories; same meal as yesterday in one tap',
  'Know your calories: maintenance, lose fat (about ½ kg a week) or build muscle targets (Mifflin–St Jeor), or type your own',
  'Progress: calories by day, average kcal and macros, days on target, days-in-a-row streak, body weight chart',
  'Water: glasses a day (250 ml each); download any day as a PDF (runs too)',
  'All nutrients for a day (tap the calories card): fibre, sugar, saturated fat, cholesterol, sodium, potassium, calcium, iron, magnesium, zinc, vitamins A and C, folate, with % Daily Value; shown only for foods whose source measured them',
  'Daily target: calculated (Mifflin–St Jeor) or set yourself as calories + protein / carbs / fat in % (grams worked out)',
  'Food photo: tap the camera in Add food, take or pick a photo of the plate; AI finds each food with grams and calories, matched to RepUp’s food list where it can (an AI estimate otherwise, marked "AI estimate"); change grams with − / +, remove a row, then add all to a meal. About 5 seconds. 10 photos a day per person. The photo is shrunk on the phone (location and camera details removed), checked once and never saved',
  'Barcode: scan with the camera, from a photo of the barcode, or type the numbers; looked up in the RepUp list and Open Food Facts, then a web search; if still unknown, add it from the pack label once and it scans for everyone',
  'Search: forgiving (typos, Hindi / Hinglish names like dahi, anda, kela); USDA results when the built-in list has nothing',
  'Edit or remove any logged food (tap it), with Undo',
  'LIMIT: home-cooked food is an estimate (marked ~); not every food has every nutrient; no meal plans, not for medical diets',
  'LIMIT: a photo is an estimate: hidden oil, fillings and portion depth can be off, so check grams before adding; one photo is not a lab test',
] as const;
