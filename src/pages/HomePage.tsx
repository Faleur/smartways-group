import { Link } from 'react-router-dom';
import {
  CAPABILITIES,
  EXECUTION_MODEL,
  INDUSTRIES,
  MINING_PLATFORMS,
  SOURCING_HUBS,
  SUPPLY_CATEGORIES,
} from '../data/siteContent';
import { IMG } from '../data/images';
import { SpotlightHero } from '../components/SpotlightHero';
import { NvTopic, type TopicCard } from '../components/NvTopic';
import { WhySmartWays } from '../components/WhySmartWays';

/* Every visible string on this page comes from
   "SmartWays Group, Website Positioning & Content Pack" (docx). */

/* One photo per card, as in the SmartWays image plan. */
const GAIN_IMG: Record<string, string> = {
  risk: IMG.C01.src,
  control: IMG.C02.src,
  friction: IMG.C03.src,
  scalable: IMG.C04.src,
  response: IMG.C05.src,
};
const MINING_IMG: Record<string, string> = {
  'Mobile Equipment & Workshop': IMG.D01.src,
  'Water Management': IMG.D02.src,
  'HSE & Environmental': IMG.D03.src,
  'Power & Electrical': IMG.D04.src,
  'Plant & Process': IMG.D05.src,
  'Laboratory & Site Support': IMG.D06.src,
};
const EXEC_IMG: Record<string, string> = {
  DISCOVER: IMG.E01.src,
  QUALIFY: IMG.E02.src,
  SPECIFY: IMG.E03.src,
  SOURCE: IMG.E04.src,
  DELIVER: IMG.E05.src,
  SUPPORT: IMG.E06.src,
};
/* Telecommunications (F02) has no photo yet: the plan asks for one to be supplied. */
const INDUSTRY_IMG: Record<string, string> = {
  mining: IMG.F01.src,
  telecommunications: IMG.F01.src,
  manufacturing: IMG.F03.src,
  'energy-oil-gas': IMG.F04.src,
  'construction-infrastructure': IMG.F05.src,
  'fmcg-distribution': IMG.F06.src,
};
const HUB_IMG: Record<string, string> = {
  'turkiye-europe': IMG.H01.src,
  sa: IMG.H02.src,
  drc: IMG.H03.src,
  asia: IMG.H04.src,
  dubai: IMG.H05.src,
  jhb: IMG.H06.src,
};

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
].map((c) => ({ ...c, image: GAIN_IMG[c.key], kicker: 'What Clients Gain', to: '/about' }));

const MINING_CARDS: TopicCard[] = MINING_PLATFORMS.map((p) => ({
  key: p.number,
  image: MINING_IMG[p.title],
  kicker: 'Six Solution Platforms',
  title: p.title,
  text: p.summary,
  to: '/mining-solutions',
}));

const EXECUTION_CARDS: TopicCard[] = EXECUTION_MODEL.map((s) => ({
  key: s.number,
  image: EXEC_IMG[s.title],
  title: s.title,
  text: s.summary,
  to: '/about',
}));

const INDUSTRY_CARDS: TopicCard[] = INDUSTRIES.map((s) => ({
  key: s.id,
  image: INDUSTRY_IMG[s.id],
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

const SOURCING_CARDS: TopicCard[] = SOURCING_HUBS.map((h) => ({
  key: h.id,
  image: HUB_IMG[h.id],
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
