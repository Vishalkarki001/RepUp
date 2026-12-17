import Link from 'next/link';
import { A, Callout, Cards, CtaBand, DataTable, FaqSection, Hero, Hl, LandingShell, Section, ShortAnswer, Steps } from '@/components/site/kit';
import { appLd, breadcrumbLd, faqLd, howToLd, ownImageMetadata, type Faq } from '@/components/site/seo';

/**
 * /calorie-counter-hindi: Hinglish page (Roman script, the way people type) for
 * calorie searches in Hindi. The app itself is in English; its food search knows
 * Hinglish names (dahi, anda, kela, chawal, doodh). Claims only from FOOD_FACTS
 * (src/lib/site.ts); every number from RepUp's own food list.
 * Main keywords: calorie counter app Hindi, khane ki calorie kaise pata kare,
 * roti ki calorie, Hindi diet app, dahi anda kela calorie.
 */

const PATH = '/calorie-counter-hindi';

export const metadata = ownImageMetadata({
  path: PATH,
  title: 'Calorie Counter App in Hindi: Roti, Dal, Dahi ki Calorie | RepUp',
  description:
    'Khane ki calorie kaise pata kare? RepUp free calorie counter hai: roti, chawal, dal, dahi, anda, kela Hinglish naam se search karo, kcal turant dekho. No ads.',
  keywords: [
    'calorie counter app Hindi',
    'khane ki calorie kaise pata kare',
    'roti ki calorie',
    'Hindi diet app',
    'dahi anda kela calorie',
    'ek roti me kitni calorie hoti hai',
    'chawal ki calorie',
    'chai ki calorie',
    'calorie kaise count kare',
    'कैलोरी काउंटर ऐप',
    'खाने की कैलोरी',
  ],
  locale: 'hi_IN',
});

const FAQS: Faq[] = [
  {
    q: 'Ek roti mein kitni calorie hoti hai?',
    a: 'RepUp ki list mein ek plain roti (40 g) 106 kcal ki hai, 3.5 g protein ke saath. Ghee wali roti 142 kcal, aur ek plain paratha (80 g) 260 kcal.',
  },
  {
    q: 'Kya RepUp app Hindi mein hai?',
    a: 'App ki screens simple English mein hain. Par food search Hinglish samajhta hai: dahi, anda, kela, chawal, doodh likho, sahi khana mil jayega. Yeh page Hinglish mein hai taaki samajhna aasaan ho.',
  },
  {
    q: 'Khane ki calorie kaise pata kare?',
    a: 'Teen tarike: khane ka naam search karo, packet ka barcode scan karo, ya plate ki photo lo. RepUp grams ke hisaab se calorie, protein, carbs aur fat dikhata hai.',
  },
  {
    q: 'Ghar ke khane ki calorie kitni sahi hoti hai?',
    a: 'Yeh andaza hai, exact nahi, kyunki har ghar ki recipe aur tel alag hota hai. Isliye RepUp ghar ke khane par ~ lagata hai, aur aap tel kam, normal ya zyada chun sakte ho.',
  },
  {
    q: 'Kya RepUp free hai?',
    a: 'Haan, poora free hai aur koi ads nahi. Android, iPhone aur laptop par browser se chalta hai, aur home screen par install bhi ho jata hai.',
  },
  {
    q: 'Weight kam karne ke liye roz kitni calorie khaye?',
    a: 'RepUp aapki age, height, weight aur activity se roz ki calorie nikalta hai (Mifflin–St Jeor formula). Lose fat chunne par usme se 500 kcal kam karta hai, yaani lagbhag ½ kg har hafte. Yeh general jaankari hai, medical salah nahi.',
  },
];

const STEPS = [
  { title: 'Food mode kholo', body: 'Account menu mein Food mode chuno. Workout aur running wahi rehte hain, bas screen badal jati hai.' },
  { title: 'Khana search karo', body: 'Add food mein “dahi” ya “roti” likho. Phir size chuno: 1 roti, 1 katori, 1 piece, ya grams.' },
  { title: 'Meal mein daalo', body: 'Breakfast, Lunch, Dinner ya Snacks mein add karo. Upar dikhega aaj kitni kcal bachi hai.' },
];

const FOODS: [string, string, string, string][] = [
  ['Roti (“roti”)', '1 roti (40 g)', '106 kcal', '3.5 g'],
  ['Chawal, pake hue (“chawal”)', '1 katori (150 g)', '195 kcal', '4.1 g'],
  ['Dal, sadi (“dal”)', '1 katori (150 g)', '135 kcal', '8.7 g'],
  ['Dal tadka (“dal fry”)', '1 katori (150 g)', '188 kcal', '9.0 g'],
  ['Dahi (“dahi”)', '1 katori (150 g)', '90 kcal', '4.7 g'],
  ['Anda, ubla (“anda”)', '1 anda (50 g)', '78 kcal', '6.3 g'],
  ['Kela (“kela”)', '1 medium, chhila hua (100 g)', '89 kcal', '1.1 g'],
  ['Chai, doodh + cheeni (“chai”)', '1 cup (150 ml)', '75 kcal', '2.4 g'],
  ['Chai, bina cheeni', '1 cup (150 ml)', '45 kcal', '2.4 g'],
  ['Doodh, toned (“doodh”)', '1 glass (250 ml)', '145 kcal', '7.8 g'],
  ['Paratha, plain', '1 paratha (80 g)', '260 kcal', '5.3 g'],
  ['Poha', '1 plate (180 g)', '306 kcal', '6.1 g'],
];

export default function CalorieCounterHindiPage() {
  return (
    <LandingShell
      path={PATH}
      lang="hi"
      accent="rose"
      jsonLd={[
        appLd('Free calorie counter with Indian food that understands Hinglish food names (roti, chawal, dal, dahi, anda, kela) in search, with calories, protein, carbs and fat.'),
        faqLd(FAQS),
        breadcrumbLd(PATH, 'Calorie counter (Hindi)'),
        howToLd('RepUp mein khane ki calorie kaise likhe', STEPS.map((s) => ({ name: s.title, text: s.body }))),
      ]}
    >
      <Hero
        kicker="Hinglish guide · free · no ads"
        title={
          <>
            Calorie counter jo <Hl>roti, dahi aur anda</Hl> samajhta hai.
          </>
        }
        intro="Roz kitni calorie kha rahe ho, yeh jaanne ke liye English food names yaad karne ki zaroorat nahi. RepUp mein “dahi” likho, “kela” likho, khana mil jayega, calorie aur protein ke saath."
        cta="Free mein shuru karo"
        secondary={{ href: '#list', label: 'Calorie list dekho' }}
        bullets={['Hinglish search', 'Roti aur katori size', 'Android, iPhone, laptop']}
      />

      <ShortAnswer label="Khane ki calorie kaise pata kare?">
        Khane ka naam aur kitna khaya, bas yeh do cheezein chahiye. RepUp mein naam search karo (jaise roti, dal, dahi), size chuno (1
        roti, 1 katori), aur calorie turant dikh jati hai. Packet wale khane ka barcode scan karo, ya plate ki photo lo. Roz ka total aur
        bachi hui kcal upar dikhti hai.
      </ShortAnswer>

      <Section
        id="list"
        tone="white"
        kicker="Roz ka khana"
        title="Roti, chawal, dal, dahi, anda, kela: kitni calorie?"
        intro="Bracket mein woh word hai jo search mein likhna hai. Numbers RepUp ki apni food list se hain."
      >
        <DataTable
          head={['Khana (search mein likho)', 'Kitna', 'Calorie', 'Protein']}
          highlight={2}
          rows={FOODS}
          minWidth={600}
          caption="RepUp’s food list (IFCT / USDA values). Ghar ka khana recipe aur tel ke hisaab se thoda upar-neeche hota hai."
        />
        <p className="mt-6 max-w-2xl text-[#525252]">
          Aur khane chahiye? <A href="/calories">Indian food calorie chart</A> mein poori list hai, har khane ka alag page.
        </p>
      </Section>

      <Section tone="dark" kicker="Chhota hisaab" title="Ek thali, teen cup chai: roz ka hisaab" width="narrow">
        <div className="flex flex-col gap-5 text-[17px] leading-relaxed text-white/80">
          <p>
            <b className="text-white">Ek normal lunch thali:</b> 2 roti (212) + 1 katori dal (135) + 1 katori chawal (195) + 1 katori mixed
            veg sabzi (137) + 1 katori dahi (90) = <b className="text-white">769 kcal</b>.
          </p>
          <p>
            <b className="text-white">Chai:</b> din mein 3 cup cheeni wali chai = 3 × 75 = 225 kcal. Bina cheeni ke 3 × 45 = 135 kcal. Roz
            ka farak 90 kcal, hafte ka 630 kcal.
          </p>
          <p>
            <b className="text-white">Nashta:</b> 2 uble ande = 156 kcal aur 12.6 g protein. Ek plate poha 306 kcal, protein sirf 6.1 g.
          </p>
          <p className="text-white/60">
            Chai par poora hisaab: <Link href="/blog/chai-calories" className="font-medium text-white underline underline-offset-4">chai ki calorie</Link>.
            Roti ya chawal, kya behtar hai: <Link href="/blog/roti-vs-rice-calories" className="font-medium text-white underline underline-offset-4">roti vs rice</Link>.
          </p>
        </div>
      </Section>

      <Section kicker="Chaar tarike" title="Calorie kaise count kare: jo aasaan lage, woh chuno">
        <Cards
          cols={4}
          items={[
            { tag: 'Search', title: 'Naam likho', body: 'Lagbhag 1,000 khane pehle se hain. Spelling galat ho (daal, dal) tab bhi mil jata hai.' },
            { tag: 'Photo', title: 'Plate ki photo', body: 'AI har khana aur grams batata hai, lagbhag 5 second mein. Din mein 10 photo, photo save nahi hoti.' },
            { tag: 'Barcode', title: 'Packet scan karo', body: 'Biscuit, namkeen, oats: camera se barcode scan karo. Na mile to pack label se ek baar add karo.' },
            { tag: 'Jaldi', title: 'Quick add', body: 'Shaadi ya bahar ka khana? Sirf calorie ka andaza daal do, baad mein badal sakte ho.' },
          ]}
        />
      </Section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6">
        <h2 className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">RepUp mein khana kaise likhe: 3 step</h2>
        <Steps steps={STEPS} />
        <div className="mt-10 max-w-3xl">
          <Callout tone="note" title="Seedhi baat">
            App ki screens English mein hain (Breakfast, Lunch, kcal left), sirf search Hinglish samajhta hai. Ghar ke khane ki calorie andaza
            hai, aur photo wali calorie bhi: grams check karke hi add karo. RepUp diet plan nahi deta aur medical diet ke liye nahi hai.
          </Callout>
        </div>
      </section>

      <Section
        tone="white"
        width="narrow"
        title="Aur padhna hai?"
        intro={
          <>
            Katori aur roti ka size grams mein: <A href="/how-to-count-calories-indian-food">Indian khane ki calorie kaise count kare</A>.
            Gym bhi jaate ho? <A href="/gym-workout-tracker-hindi">Gym workout tracker (Hinglish guide)</A>. Saare food features ek jagah:{' '}
            <A href="/calorie-counter-app">calorie counter app</A>.
          </>
        }
      />

      <FaqSection faqs={FAQS} title="Aapke sawaal" />
      <CtaBand title="Aaj ka khana, aaj hi likho." body="Free. Koi ads nahi. Khana, gym aur running ek hi app mein." cta="Free mein shuru karo" />
    </LandingShell>
  );
}
