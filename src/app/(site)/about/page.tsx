import { LegalPage } from '@/components/site/LegalPage';
import { landingMetadata } from '@/components/site/seo';
import { CONTACT_EMAIL, FOUNDER, SITE_NAME, SITE_URL } from '@/lib/site';

/**
 * /about: who makes RepUp, why, and how it's built (data sources, privacy,
 * limits). Helps people, Google and AI tools trust a health and fitness site.
 * Only public facts: no phone number or personal email.
 */

const PATH = '/about';

export const metadata = landingMetadata({
  path: PATH,
  title: 'About RepUp: Free Fitness Tracker Made in India',
  description:
    'RepUp is a free gym, running and calorie tracker made in Almora, India, by full-stack developer Vishal Karki. No ads, no paid plan, your data stays yours.',
  keywords: ['about RepUp', 'RepUp app', 'who made RepUp', 'free fitness tracker India', 'Vishal Karki RepUp'],
});

const ORG_ID = `${SITE_URL}/#organization`;

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icon-512.png`,
    email: CONTACT_EMAIL,
    areaServed: 'IN',
    founder: {
      '@type': 'Person',
      name: FOUNDER.name,
      jobTitle: FOUNDER.role,
      address: { '@type': 'PostalAddress', addressLocality: FOUNDER.place.city, addressRegion: FOUNDER.place.region, addressCountry: FOUNDER.place.code },
      url: FOUNDER.links[0].url,
      sameAs: FOUNDER.links.map((l) => l.url),
    },
  },
  { '@context': 'https://schema.org', '@type': 'AboutPage', url: `${SITE_URL}${PATH}`, name: 'About RepUp', mainEntity: { '@id': ORG_ID } },
];

export default function AboutPage() {
  return (
    <LegalPage
      path={PATH}
      title="About RepUp"
      updated="2 December 2026"
      jsonLd={jsonLd}
      intro={
        <p>
          RepUp is a free gym workout, running and calorie tracker, made in India. No ads, no paid plan and no trial: one simple app
          for your sets and reps, your runs and walks, and the food you eat, including roti, dal and paneer by the katori.
        </p>
      }
    >
      <section>
        <h2>Who makes it</h2>
        <p>
          RepUp is built and run by <b>{FOUNDER.name}</b>, a {FOUNDER.role.toLowerCase()} from {FOUNDER.place.city}, {FOUNDER.place.region},{' '}
          {FOUNDER.place.country}. The design, the code and the food data are all made and checked by hand.
        </p>
        <p className="mt-3">
          {FOUNDER.links.map((l, i) => (
            <span key={l.url}>
              {i > 0 && ' · '}
              <a href={l.url} target="_blank" rel="noopener noreferrer me">
                {l.label}
              </a>
            </span>
          ))}
        </p>
      </section>

      <section>
        <h2>Why RepUp</h2>
        <p>
          RepUp started as Vishal’s own tracker. He trains at the gym every day, goes for runs and keeps an eye on his food, and
          wanted all three in one place instead of three different apps. So RepUp tracks your workouts, runs and food together,
          in one simple and free app, made for how people in India train and eat: kg and km, Indian foods by the katori, and an
          app that keeps working at the gym with no signal.
        </p>
      </section>

      <section>
        <h2>How we keep it honest</h2>
        <ul>
          <li>
            <b>Food numbers</b> come from the Indian Food Composition Tables (IFCT), the Indian Nutrient Databank and USDA
            FoodData Central, and packaged foods from Open Food Facts. Every food is checked so its calories match its protein,
            carbs and fat. Home-cooked dishes are estimates and are marked with ~.
          </li>
          <li>
            <b>Calorie targets</b> use the Mifflin–St Jeor formula. Run calories and steps are estimates too, and the app says so.
          </li>
          <li>
            <b>Your data is yours.</b> Each account can only see its own workouts, runs and food. We don’t sell data or show ads.
            Read the <a href="/privacy">privacy policy</a>.
          </li>
          <li>
            <b>General guidance, not medical advice.</b> The guides and Ask Coach give general fitness tips. For pain, an injury
            or a health condition, see a doctor.
          </li>
        </ul>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Found a problem or have an idea? Use <b>Send feedback</b> in the app’s settings, or email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </section>
    </LegalPage>
  );
}
