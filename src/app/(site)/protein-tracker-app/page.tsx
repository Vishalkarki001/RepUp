import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Prose, Section, ShortAnswer, Split } from '@/components/site/kit';
import { PhoneMock } from '@/components/site/PhoneMock';
import { appLd, breadcrumbLd, faqLd, ownImageMetadata, type Faq } from '@/components/site/seo';

/**
 * /protein-tracker-app: protein tracking in RepUp's food mode. Claims from
 * FOOD_FACTS (src/lib/site.ts) and src/lib/food/core.ts (goalFor: protein =
 * 2 g/kg to lose fat, 1.6 g/kg otherwise). Every food number is from RepUp's
 * own food list. Main keywords: protein tracker app, daily protein intake
 * tracker, how much protein did I eat today, protein counter India.
 */

const PATH = '/protein-tracker-app';

export const metadata = ownImageMetadata({
  path: PATH,
  title: 'Protein Tracker App: Count Daily Protein in Indian Food | RepUp',
  description:
    'Track how much protein you ate today: dal, paneer, eggs, chicken. RepUp shows protein per food and per day against a target from your weight. Free, no ads.',
  keywords: [
    'protein tracker app',
    'daily protein intake tracker',
    'how much protein did I eat today',
    'protein counter India',
    'protein intake tracker free',
    'track protein in Indian food',
    'protein counter app for vegetarians',
    'gym protein tracker',
    'protein per day tracker app',
    'aaj kitna protein khaya',
  ],
});

const FAQS: Faq[] = [
  {
    q: 'How do I see how much protein I ate today?',
    a: 'Open the food diary in RepUp. The card at the top shows protein eaten against your target with a bar, for example 62 / 112 g, and every logged food shows its own protein next to carbs and fat.',
  },
  {
    q: 'How much protein should I eat in a day?',
    a: 'When RepUp works out your target, it sets protein at 1.6 g per kg of body weight to maintain or build muscle, and 2 g per kg to lose fat. For a 70 kg person that is 112 g or 140 g a day. You can also set your own.',
  },
  {
    q: 'Can a vegetarian reach a high protein target on Indian food?',
    a: 'Yes, with some planning. The sample veg day on this page reaches about 95 g using moong dal chilla, curd, rajma, sprouts, toned milk, soya chunks, paneer bhurji and dal, all from RepUp’s food list.',
  },
  {
    q: 'How accurate is the protein in home-cooked food?',
    a: 'Home-cooked dishes use typical recipes and are marked with ~, so treat them as estimates. Plain foods like eggs, paneer, milk and soya chunks are closer, and packets use the label.',
  },
  {
    q: 'Can I log whey protein or a protein bar?',
    a: 'Yes. Whey protein (1 scoop, 30 g) is in the list at 23.4 g protein and 117 kcal. For a specific tub or bar, scan its barcode to use the label numbers.',
  },
  {
    q: 'Is the protein tracker free?',
    a: 'Yes. It is part of RepUp’s free food mode, with no ads and no paid tier, on Android, iPhone and laptop.',
  },
];

export default function ProteinTrackerAppPage() {
  return (
    <LandingShell
      path={PATH}
      accent="violet"
      jsonLd={[
        appLd('Free protein tracker with Indian food: protein per food and per day against a target from your body weight, plus calories, carbs and fat.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Protein tracker app'),
      ]}
    >
      <Hero
        kicker="Protein tracker · veg and non-veg · free"
        title={
          <>
            Know your protein for the day, <Hl>one katori at a time.</Hl>
          </>
        }
        intro="Log dal, paneer, eggs or chicken the way you eat them, and RepUp keeps a running protein total against your target. Every food shows its own grams of protein, so you can see which meal is doing the work."
        cta="Start tracking protein"
        secondary={{ href: '#sample-day', label: 'See a 95 g veg day' }}
        bullets={['Protein per food and per day', 'Target from your body weight', 'Indian food in katori sizes']}
        mock={<PhoneMock screen="food" />}
      />

      <ShortAnswer label="How do I track my daily protein intake?">
        Set a daily target, then log each meal in RepUp by searching the food and picking a katori, roti, piece or grams. The diary adds up
        the protein as you go and shows it against your target, for example 62 / 112 g. Each food lists its own protein, so gaps are easy to
        spot by lunch.
      </ShortAnswer>

      <Split title="Where your protein shows up" mock={<PhoneMock screen="food" theme="light" />}>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {[
            ['Top of the day', 'Protein eaten / target in grams, with a bar that fills as you log.'],
            ['Every food', 'Each entry reads like “P 12 · C 40 · F 6”, so you see what a roti or an egg adds.'],
            ['Before you add', 'Change the amount and the protein for that amount updates on the spot.'],
            ['Your week', 'Progress shows your average protein a day for the last 7 days, next to your target.'],
          ].map(([t, d]) => (
            <li key={t}>
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#525252]">{d}</p>
            </li>
          ))}
        </ul>
      </Split>

      <Section
        id="sample-day"
        title="A high-protein Indian day, veg and non-veg"
        intro="Real portions, ordinary food, numbers straight from RepUp’s list. Same four meals the diary uses."
      >
        <DataTable
          minWidth={760}
          head={['Meal', 'Veg day', 'Protein', 'Non-veg day', 'Protein']}
          highlight={2}
          rows={[
            ['Breakfast', '3 moong dal chilla + 1 katori curd (414 kcal)', '22.7 g', '3 boiled eggs + 1 plate poha (540 kcal)', '25.0 g'],
            ['Lunch', '2 roti + 1 katori rajma + 1 katori moong sprouts (510 kcal)', '23.0 g', '1 katori rice + 1 katori chicken curry + 1 katori curd (509 kcal)', '28.3 g'],
            ['Snacks', '1 glass toned milk + 1 handful soya chunks, 25 g dry (231 kcal)', '20.8 g', '1 glass toned milk + 1 handful peanuts (315 kcal)', '15.5 g'],
            ['Dinner', '2 roti + 1 katori paneer bhurji + 1 katori dal (577 kcal)', '28.2 g', '2 roti + 100 g cooked chicken breast + 1 katori dal (512 kcal)', '46.7 g'],
            ['Total', '1,732 kcal', '94.7 g', '1,876 kcal', '115.5 g'],
          ]}
          caption="Values from RepUp’s food list (IFCT, Indian Nutrient Databank, USDA). Katori = 150 g for dal, rajma, curd and curry; 100 g for sprouts and bhurji. Home dishes are estimates."
        />
        <p className="mt-6 max-w-2xl text-[#525252]">
          The veg day has more items and still less protein: dal, rajma and roti bring a lot of carbs along with theirs. Which foods give the most protein for
          their calories is in <A href="/blog/protein-per-100-calories-indian-foods">protein per 100 calories in Indian foods</A>, and a full veg
          plan is in the <A href="/high-protein-vegetarian-indian-diet">high protein vegetarian Indian diet</A> guide.
        </p>
      </Section>

      <Section tone="dark" kicker="Quick reference" title="Protein in one serving of everyday foods" intro="What a normal portion gives you, from RepUp’s list. Search any of these by Hindi or English name.">
        <Cards
          cols={4}
          items={[
            { tag: 'Non-veg', title: 'Chicken breast, 100 g cooked', body: '31.0 g protein · 165 kcal' },
            { tag: 'Veg', title: 'Low-fat paneer, 100 g', body: '22.0 g protein · 181 kcal' },
            { tag: 'Veg', title: 'Paneer, 100 g', body: '18.3 g protein · 265 kcal' },
            { tag: 'Vegan', title: 'Tofu (firm), 100 g', body: '17.3 g protein · 144 kcal' },
            { tag: 'Vegan', title: 'Soya chunks, 25 g dry', body: '13.0 g protein · 86 kcal' },
            { tag: 'Veg', title: 'Dal, 1 katori', body: '8.7 g protein · 135 kcal' },
            { tag: 'Veg', title: 'Toned milk, 1 glass', body: '7.8 g protein · 145 kcal' },
            { tag: 'Egg', title: 'Boiled egg, 1', body: '6.3 g protein · 78 kcal' },
          ]}
        />
      </Section>

      <Section width="narrow" title="What should my daily protein target be?">
        <Prose>
          <p>
            RepUp asks your age, height, weight, sex and how active you are. If you pick <b>lose fat</b>, protein is set at 2 g per kg of body
            weight. For <b>maintain</b> or <b>build muscle</b>, 1.6 g per kg. A 70 kg person gets 140 g or 112 g.
          </p>
          <p>
            Prefer your own numbers? Type your calories and choose protein, carbs and fat in %. RepUp works out the grams. 30% of 2,000 kcal is
            600 kcal, and at 4 kcal a gram that is 150 g of protein.
          </p>
          <p>
            Want to check the maths first? The free <A href="/protein-calculator">protein calculator</A> gives a range for your weight and goal.
            Tracking calories and carbs too? See the <A href="/macro-tracker-app">macro tracker</A>.
          </p>
        </Prose>
        <div className="mt-8">
          <Callout tone="note" title="Honest limits">
            RepUp counts protein; it doesn’t plan your meals. Home-cooked dishes are estimates (marked ~). If a doctor has given you a protein limit,
            follow that: RepUp isn’t made for medical diets.
          </Callout>
        </div>
      </Section>

      <FaqSection faqs={FAQS} />
      <CtaBand title="Log breakfast. Watch the protein bar move." body="Free. No ads. Packets by barcode, plates by photo." cta="Start tracking protein" />
    </LandingShell>
  );
}
