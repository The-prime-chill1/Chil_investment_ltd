import { RiBuilding2Line, RiCompass3Line, RiMapPin2Line, RiPlantLine } from 'react-icons/ri';
import { Action, ConceptImage, ContactBanner, Kicker, PageHeader, Reveal, SectionHeading } from '../components/site/UI.jsx';
import { company, concepts, developments } from '../data/site.js';

const principles = [
  ['Clarity', 'Know which plot, terms and documents apply before making a decision.'],
  ['Care', 'Consider the needs of people who will live, work or farm on the land.'],
  ['Accountability', 'Ask questions early and confirm the details in writing.'],
];

const opportunities = [
  { icon: RiPlantLine, title: 'Land investment', image: concepts.land, text: 'Explore farmland and other land parcels. Consider intended use, site access and title before deciding.', to: '/properties?category=Farmland' },
  { icon: RiBuilding2Line, title: 'Property investment', image: concepts.exterior, text: 'Compare estate plots by location, asking price and documentation. Speak with our team about your intended use.', to: '/properties?category=Residential+Estate' },
  { icon: RiCompass3Line, title: 'Development opportunities', image: concepts.outlook, text: 'Discuss larger parcels for development and ask which surveys and planning information are available.', to: '/properties?category=Premium+Investment' },
];

export function About() {
  return <>
    <PageHeader label="About CHIL" title={<>Grounded in land.<br /><em>Focused on people.</em></>} image={concepts.opening}>Real estate and property investment across Lagos, Ogun and Oyo.</PageHeader>
    <section className="section shell"><Reveal className="editorial-intro"><div><Kicker>Our background</Kicker><h2>Build from a <em>clearer starting point.</em></h2></div><div><p className="lead">CHIL INVESTMENT LTD was founded by {company.founder}.</p><p>With offices in Awoyaya / Ibeju-Lekki and Eleyele, Ibadan, CHIL connects buyers and investors with real estate opportunities. We help clients compare locations, ask the right questions and arrange inspections.</p></div></Reveal></section>
    <section className="section section--washed"><div className="shell editorial-intro"><article><Kicker>Our vision</Kicker><h2>Ownership within reach.</h2><p>Make informed property ownership more accessible to individuals, families and investors.</p></article><article><Kicker>Our mission</Kicker><h2>Make the next step clearer.</h2><p>Help clients evaluate land, understand the purchase process and ask for the documents they need.</p></article></div></section>
    <section className="section shell"><SectionHeading label="What guides us" title={<>Our core <em>values.</em></>} /><div className="values-grid values-grid--three">{principles.map(([title, detail], index) => <article key={title}><Kicker>0{index + 1}</Kicker><h3>{title}</h3><p>{detail}</p></article>)}</div></section>
    <section className="section section--washed"><div className="shell founder"><img src="/founder.jpeg" alt={company.founder} loading="lazy" width="480" height="570" /><div><Kicker>Leadership</Kicker><h2>{company.founder}</h2><p className="lead">Founder, CHIL INVESTMENT LTD</p><p>We encourage buyers to inspect the property, ask about the applicable title and verify the details independently before proceeding.</p><p className="note">Additional leadership profiles have not yet been published.</p><Action to="/contact" variant="border">Speak with our team</Action></div></div></section>
    <ContactBanner />
  </>;
}

export function Investments() {
  return <>
    <PageHeader label="Investment opportunities" title={<>Invest with <em>intention.</em></>} image={concepts.outlook}>Your investment is more than a transaction. It is a decision about the future.</PageHeader>
    <section className="section section--washed"><div className="shell"><SectionHeading label="Where to begin" title={<>Find the right <em>kind of land.</em></>} /><div className="property-grid">
      {opportunities.map(({ icon: Icon, title, image, text, to }) => <article key={title} className="property-card"><div className="property-card__image"><ConceptImage image={image} /><span className="image-label">Architectural concept</span></div><div className="property-card__body"><Kicker><Icon aria-hidden="true" /> Opportunity</Kicker><h3>{title}</h3><p>{text}</p><Action to={to} variant="text">See listings</Action></div></article>)}
    </div></div></section>
    <section className="section shell"><div className="editorial-intro"><div><Kicker>Consider the trade-offs</Kicker><h2>What could the land <em>do for you?</em></h2></div><div><p className="lead">The right parcel can give you space to build, farm or plan for future use, subject to its title, zoning and approvals.</p><p>Compare opportunities across Lagos, Ogun and Oyo. Consider access, ongoing costs, liquidity and your plans for the site. Real estate carries risk, and no return is guaranteed.</p><Action to="/contact?interest=Investment#enquiry">Make an Investment Enquiry</Action></div></div></section>
    <ContactBanner />
  </>;
}

export function Projects() {
  return <>
    <PageHeader label="Projects & developments" title={<>From a plan <em>to a place.</em></>} image={concepts.estate}>Explore our listed estates in Ibadan and Epe. Ask us for current development stages and site photographs.</PageHeader>
    <section className="section section--washed"><div className="shell"><SectionHeading label="Project directory" title={<>Our <em>developments.</em></>} /><div className="property-grid">{developments.map(project => <article key={project.id} className="property-card">
      <div className="property-card__image"><ConceptImage image={project.gallery[0]} /><span className="image-label">Architectural concept</span></div><div className="property-card__body"><div className="property-card__meta"><span>{project.category}</span><span>Stage not published</span></div><h3>{project.name}</h3><p className="with-icon"><RiMapPin2Line aria-hidden="true" />{project.location}</p><p>{project.description}</p><Action to={`/projects/${project.slug}`} variant="text">View Project</Action></div>
    </article>)}</div><p className="note">Completion status has not been confirmed for the estates shown. The renders are concepts, not construction photography.</p></div></section>
    <ContactBanner />
  </>;
}
