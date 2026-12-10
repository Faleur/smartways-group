import { Link } from 'react-router-dom';
import {
  CAPABILITIES,
  EXECUTION_MODEL,
  INDUSTRIES,
  MINING_PLATFORMS,
  SOURCING_HUBS,
  SUPPLY_CATEGORIES,
} from '../data/siteContent';
import { SpotlightHero } from '../components/SpotlightHero';
import { NvTopic, type TopicCard } from '../components/NvTopic';
import { WhySmartWays } from '../components/WhySmartWays';

/* Every visible string on this page comes from
   "SmartWays Group, Website Positioning & Content Pack" (docx). */

const POOL = [
  '/images/hero-industrial.jpg',
  '/images/cat-pumps-valves.jpg',
  '/images/logistics-execution.jpg',
  '/images/cat-electrical-energy.jpg',
  '/images/mining-hero.jpg',
  '/images/cat-ppe-lifting.jpg',
];
const img = (i: number) => POOL[i % POOL.length];

const SUPPLY_CARDS: TopicCard[] = SUPPLY_CATEGORIES.map((c) => ({
  key: c.id,
  image: c.image,
  kicker: 'Products & Supply',
  title: c.title,
  text: c.scope,
  linkLabel: c.ctaLabel,
  to:
    c.ctaLabel === 'Send RFQ'
      ? `/request-a-quote?category=${encodeURIComponent(c.title)}`
      : `/products-supply#${c.id}`,
}));

/* docx section 10 "What Clients Gain" */
const GAIN_CARDS: TopicCard[] = [
  { key: 'friction', title: 'Less friction', text: 'One accountable interface across procurement, logistics and local execution.' },
  { key: 'control', title: 'More control', text: 'Technical clarification, documentation, milestones, proof of delivery and reporting.' },
  { key: 'response', title: 'Faster response', text: 'Local coordination supported by regional supplier access and international sourcing routes.' },
  { key: 'risk', title: 'Lower execution risk', text: 'Qualified sources, controlled deviations, HSE gates and partner validation where required.' },
  {
    key: 'scalable',
    title: 'Scalable relationships',
    text: 'Spot orders can evolve into recurring baskets, frameworks, call-off, kitting or managed supply.',
  },
].map((c, i) => ({ ...c, image: img(i + 1), kicker: 'What Clients Gain', to: '/about' }));

const MINING_CARDS: TopicCard[] = MINING_PLATFORMS.map((p, i) => ({
  key: p.number,
  image: img(i + 4),
  kicker: 'Six Solution Platforms',
  title: p.title,
  text: p.summary,
  to: '/mining-solutions',
}));

const EXECUTION_CARDS: TopicCard[] = EXECUTION_MODEL.map((s, i) => ({
  key: s.number,
  image: img(i + 2),
  title: s.title,
  text: s.summary,
  to: '/about',
}));

const INDUSTRY_CARDS: TopicCard[] = INDUSTRIES.map((s, i) => ({
  key: s.id,
  image: s.id === 'mining' ? '/images/mining-hero.jpg' : img(i),
  kicker: 'Industries We Serve',
  title: s.title,
  text: s.homeSummary,
  linkLabel: s.ctaLabel,
  to: s.ctaPath,
}));

const CAPABILITY_CARDS: TopicCard[] = CAPABILITIES.map((u) => ({
  key: u.id,
  image: u.image,
  kicker: u.tagline,
  title: u.name,
  text: u.homeSummary,
  to: `/capabilities#${u.id}`,
}));

const SOURCING_CARDS: TopicCard[] = SOURCING_HUBS.map((h, i) => ({
  key: h.id,
  image: img(i + 2),
  title: h.name,
  text: h.role,
  to: '/about',
}));

export function HomePage() {
  return (
    <>
      <SpotlightHero />

      <WhySmartWays />

      <div className="nv-topics">
        <NvTopic
          id="what-we-supply"
          title="What We Supply"
          intro={
            <>
              <strong>The products that keep operations moving.</strong> From recurring MRO and HSE requirements to
              critical equipment and technically controlled supply, SmartWays coordinates qualified sourcing,
              documentation, logistics and delivery through one accountable interface.
            </>
          }
          links={[
            { label: 'Products & Supply', to: '/products-supply#categories' },
            { label: 'Supply Models', to: '/products-supply#supply-models' },
            { label: 'Request a Quote', to: '/request-a-quote' },
          ]}
          cards={SUPPLY_CARDS}
        />

        <NvTopic
          id="core-value"
          title="Our Core Value"
          intro={
            <>
              <strong>Procurement is more than buying a product.</strong> The right specification, source,
              documentation, commercial terms and delivery route matter as much as price. SmartWays connects qualified
              international sourcing with disciplined execution in the DRC to reduce supply-chain friction, wrong-item
              risk and delivery uncertainty.
            </>
          }
          links={[
            { label: 'Request a Quote', to: '/request-a-quote' },
            { label: 'About', to: '/about' },
          ]}
          cards={GAIN_CARDS}
        />

        <NvTopic
          id="mining"
          title="SmartWays Mining Solutions"
          intro={
            <>
              <strong className="nv-topic-lead">Integrated Supply, MRO &amp; Site Support for Mining Operations</strong>
              SmartWays combines DRC
              execution, Southern Africa sourcing and an international supplier network to protect operational
              continuity across water, process plant, mobile equipment, power, HSE, laboratory and site support.
            </>
          }
          links={[
            { label: 'Explore Mining Solutions', to: '/mining-solutions' },
            { label: 'Send a Mining RFQ', to: '/request-a-quote?industry=Mining' },
          ]}
          cards={MINING_CARDS}
        />

        <NvTopic
          id="execution-model"
          title="One Accountable Execution Model"
          intro="One accountable interface from requirement to compliant delivery and post-delivery support."
          links={[
            { label: 'About', to: '/about' },
            { label: 'Request a Quote', to: '/request-a-quote' },
          ]}
          cards={EXECUTION_CARDS}
        />

        <NvTopic
          id="industries"
          title="Industries We Serve"
          intro={
            <>
              <strong className="nv-topic-lead">Built Around the Way Your Operation Works</strong>
              Our industry pages organize SmartWays
              capabilities around operational systems and client pain points, not around our internal structure.
            </>
          }
          links={[
            { label: 'Industries', to: '/industries' },
            { label: 'Mining Solutions', to: '/mining-solutions' },
          ]}
          cards={INDUSTRY_CARDS}
        />

        <NvTopic
          id="capabilities"
          title="Beyond Supply, We Execute"
          intro="SmartWays combines procurement with the capabilities needed to move, deploy, install and support solutions on the ground."
          links={[{ label: 'Capabilities', to: '/capabilities' }]}
          cards={CAPABILITY_CARDS}
        />

        <NvTopic
          id="sourcing"
          title="Global Sourcing. Local Execution."
          intro="SmartWays is headquartered in Kinshasa, with regional operating offices in Lubumbashi and Lualaba and a Southern Africa Desk in Johannesburg supporting supplier engagement, verification, visits and logistics follow-up. International sourcing is coordinated through qualified routes in South Africa and Dubai, complemented by supplier access in Turkiye, Europe and Asia."
          links={[
            { label: 'Send Us Your RFQ', to: '/request-a-quote' },
            { label: 'About', to: '/about' },
          ]}
          cards={SOURCING_CARDS}
        />

        <section className="nv-closing" aria-labelledby="closing-title">
          <div className="nv-closing-col">
            <p className="nv-closing-eyebrow">Projects &amp; References</p>
            <h2 className="nv-closing-title">TRUSTED ACROSS MINING, INDUSTRY, FMCG, ENERGY, TELECOM AND SERVICES</h2>
            <p className="nv-closing-text">
              Verified assignments, delivery stories, photos and selected client references.
            </p>
            <div className="nv-hero-actions">
              <Link to="/projects-references" className="nv-btn nv-btn--ghost">
                Projects &amp; References
              </Link>
            </div>
          </div>
          <div className="nv-closing-col">
            <p className="nv-closing-eyebrow">Request a Quote</p>
            <h2 className="nv-closing-title" id="closing-title">
              Tell Us What Your Operation Needs
            </h2>
            <p className="nv-closing-text">
              The more complete the technical and delivery information, the faster we can qualify the requirement and
              coordinate a compliant response.
            </p>
            <div className="nv-hero-actions">
              <Link to="/request-a-quote" className="nv-btn">
                Request a Quote
              </Link>
              <Link to="/contact?topic=commercial" className="nv-btn nv-btn--ghost">
                Talk to Our Team
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
