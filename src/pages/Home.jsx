import { RiArrowRightUpLine, RiCompass3Line, RiFileList3Line, RiMapPin2Line, RiShieldCheckLine } from 'react-icons/ri';
import Story from '../components/story/Story.jsx';
import { PropertyTypeLinks } from '../components/site/PropertyTypes.jsx';
import FarmlandPromo from '../components/site/FarmlandPromo.jsx';
import { Action, ConceptImage, ContactBanner, Kicker, PropertyCard, Reveal, SectionHeading } from '../components/site/UI.jsx';
import { company, concepts, developments, properties } from '../data/site.js';
import { isCoronationOfferOpen } from '../data/promotions.js';

const questions = [
  ['Can I inspect a property before committing?', 'Yes. Share your preferred date and property with our team. Wait for confirmation before travelling to the site.'],
  ['What documents should I review?', 'Ask for the applicable title, the survey plan and sale terms for the specific plot. Review original documentation and consider independent legal advice before making a payment.'],
  ['Where does CHIL operate?', 'We work across Lagos, Ogun and Oyo, with offices in Awoyaya / Ibeju-Lekki and Eleyele, Ibadan.'],
  ['Are the images photographs of the listed properties?', 'No. Images labelled architectural concept are original illustrations. They do not represent the exact site, construction status, amenities or plot boundaries. Ask the team for current site photographs.'],
  ['Are investment returns guaranteed?', 'No. Real estate carries risk, and outcomes vary with the property, costs and market conditions. CHIL does not publish return projections on this site.'],
];

const values = [
  [RiFileList3Line, 'Know what you’re buying', 'Start with the specific title, plot information and purchase terms.'],
  [RiMapPin2Line, 'Visit before you decide', 'Arrange an inspection to see the property, its access and surrounding area.'],
  [RiCompass3Line, 'Invest around your goals', 'Compare residential, agricultural and development land based on how you expect to use it.'],
  [RiShieldCheckLine, 'Make room for due diligence', 'Ask questions early and review the documentation with an independent adviser.'],
];

export default function Home() {
  return <>
    <Story />
    <section className="section shell" id="discover">
      <Reveal className="editorial-intro"><div><Kicker>01 / The company</Kicker><h2>Good land.<br /><em>Better decisions.</em></h2></div><div><p className="lead">CHIL INVESTMENT LTD is a real estate and property investment company serving Lagos, Ogun and Oyo.</p><p>Our vision is to make informed property ownership more accessible. Our mission is to help buyers assess land, understand what they are buying and visit it before making a decision.</p><Action to="/about" variant="text">Get to know CHIL</Action></div></Reveal>
    </section>
    {isCoronationOfferOpen() && <section className="shell news-section" aria-label="Current offer"><FarmlandPromo teaser /></section>}
    <section className="section section--washed"><div className="shell">
      <SectionHeading label="02 / The portfolio" title={<>Featured <em>properties.</em></>}><Action to="/properties" variant="border">View all properties</Action></SectionHeading>
      <div className="property-grid">{[properties[0], properties[2], properties[3]].map(property => <Reveal key={property.id}><PropertyCard property={property} /></Reveal>)}</div>
      <p className="note">Published asking prices and availability may change. Confirm current details with our team. Images are architectural concepts, not site photographs.</p>
      <PropertyTypeLinks />
    </div></section>
    <section className="feature"><div className="feature__image"><ConceptImage image={concepts.outlook} /><span className="image-label">Concept masterplan</span></div><div className="feature__copy"><Kicker>03 / Investments</Kicker><h2>Land with room for <em>possibility.</em></h2><p>Explore residential estate plots, agricultural land and parcels for development. Start with your intended use, budget and time horizon.</p><Action to="/investments" variant="light">Explore Investment Opportunities</Action></div></section>
    <section className="section shell"><SectionHeading label="04 / Why CHIL" title={<>What matters <em>before you buy.</em></>} />
      <div className="values-grid">{values.map(([Icon, name, detail]) => <article key={name}><Icon aria-hidden="true" /><h3>{name}</h3><p>{detail}</p></article>)}</div>
    </section>
    <section className="section section--washed"><div className="shell"><SectionHeading label="05 / Developments" title={<>The <em>estate portfolio.</em></>}><Action to="/projects" variant="border">Explore developments</Action></SectionHeading>
      <div className="index-list">{[developments[0], developments[2], developments[3]].map((project, index) => <Action to={`/projects/${project.slug}`} key={project.id} variant="row" arrow={false}><small>0{index + 1}</small><strong>{project.name}</strong><span>{project.location}</span><RiArrowRightUpLine aria-hidden="true" /></Action>)}</div>
    </div></section>
    <section className="section shell"><div className="editorial-intro"><div><Kicker>06 / Where we work</Kicker><h2>Rooted in <em>South West Nigeria.</em></h2></div><div className="region-list">{company.regions.map(region => <p key={region}><RiMapPin2Line aria-hidden="true" />{region}</p>)}<Action to="/contact#offices" variant="text">Find our offices</Action></div></div></section>
    <section className="section shell section--line"><div className="editorial-intro"><div><Kicker>07 / Client reviews</Kicker><h2>From our <em>clients.</em></h2></div><div><p className="lead">Read published client reviews or share your own experience with CHIL.</p><Action to="/reviews" variant="border">Visit the reviews page</Action></div></div></section>
    <section className="section section--washed"><div className="shell faq"><div><Kicker>08 / FAQ</Kicker><h2>Good questions <em>to ask.</em></h2></div><div>{questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></div></section>
    <ContactBanner />
  </>;
}
