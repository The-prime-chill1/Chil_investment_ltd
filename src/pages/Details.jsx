import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { RiArrowLeftLine, RiArrowRightSLine, RiArrowLeftSLine, RiMapPin2Line } from 'react-icons/ri';
import { Action, ConceptImage, ContactBanner, Kicker, PropertyCard, SectionHeading } from '../components/site/UI.jsx';
import { developments, mapLink, prices, properties, whatsappLink } from '../data/site.js';

function Gallery({ items }) {
  const [index, setIndex] = useState(0);
  const move = amount => setIndex(previous => (previous + amount + items.length) % items.length);
  return <div className="gallery" aria-label="Architectural concept gallery">
    <figure className="gallery__main"><ConceptImage image={items[index]} eager /><figcaption className="image-label">Architectural concept · {index + 1} / {items.length}</figcaption></figure>
    <div className="gallery__controls">
      <button type="button" onClick={() => move(-1)} aria-label="Previous image"><RiArrowLeftSLine /></button>
      <div aria-label="Choose image">{items.map((image, imageIndex) => <button type="button" className="gallery__thumb" key={image.src} aria-label={`Show image ${imageIndex + 1}: ${image.alt}`} aria-pressed={index === imageIndex} onClick={() => setIndex(imageIndex)}><ConceptImage image={image} /></button>)}</div>
      <button type="button" onClick={() => move(1)} aria-label="Next image"><RiArrowRightSLine /></button>
    </div>
  </div>;
}

export function Missing() {
  return <section className="section"><div className="shell empty-state"><Kicker>Page not found</Kicker><h1>We couldn’t find that page.</h1><p>Return to the portfolio to see our published listings.</p><Action to="/properties">Browse properties</Action></div></section>;
}

export default function Details({ project = false }) {
  const { slug } = useParams();
  const property = (project ? developments : properties).find(item => item.slug === slug);
  if (!property) return <Missing />;
  const inspection = `/contact?mode=inspection&property=${encodeURIComponent(property.slug)}#enquiry`;
  const enquiry = whatsappLink(`Hello CHIL INVESTMENT LTD, I’m interested in ${property.name} in ${property.location}. Could you share current details and options for an inspection?`);
  const related = properties.filter(item => item.id !== property.id).sort((first, second) => Number(second.location === property.location) - Number(first.location === property.location)).slice(0, 3);
  return <>
    <section className="section detail"><div className="shell">
      <Link className="back-link with-icon" to={project ? '/projects' : '/properties'}><RiArrowLeftLine aria-hidden="true" />{project ? 'All developments' : 'All properties'}</Link>
      <header className="detail__heading"><Kicker>{project ? 'The estate portfolio' : property.category}</Kicker><h1>{property.name}</h1><a className="with-icon" href={mapLink(property.location)} target="_blank" rel="noreferrer"><RiMapPin2Line aria-hidden="true" />{property.location}</a></header>
      <div className="detail__grid"><Gallery items={property.gallery} key={slug} />
        <aside className="listing-summary">
          <Kicker>{project ? 'Development overview' : 'Property overview'}</Kicker>
          <h2>{project ? 'Project details' : prices.format(property.price)}</h2>
          {!project && <p>{property.unit} · Published asking price</p>}
          <dl>
            <div><dt>Location</dt><dd>{property.location}</dd></div>
            <div><dt>Type</dt><dd>{property.category}</dd></div>
            {project ? <div><dt>Development status</dt><dd>Contact CHIL for the current stage</dd></div> : <div><dt>Listed availability</dt><dd>{property.availability}</dd></div>}
            <div><dt>Listed documentation</dt><dd>{property.documentation}</dd></div>
            <div><dt>Plot size and boundaries</dt><dd>Request the current survey</dd></div>
          </dl>
          <div className="actions"><Action to={inspection}>Book an Inspection</Action><Action to={enquiry} external variant="border">Enquire on WhatsApp</Action></div>
          {project && <Action to={`/properties/${slug}`} variant="text">View property listing</Action>}
        </aside>
      </div>
      <div className="detail__description"><div><h2>{project ? 'Project highlights' : 'About this property'}</h2><p>{property.description}</p></div><div><h2>Features and amenities</h2><p>Amenities, boundaries and current site photographs are not yet published. Ask the team for the latest site information. Images show illustrative concepts, not existing or promised features.</p></div></div>
    </div></section>
    <section className="section section--washed"><div className="shell"><SectionHeading label="The portfolio" title={<>Related <em>properties.</em></>} /><div className="property-grid">{related.map(item => <PropertyCard key={item.id} property={item} />)}</div></div></section>
    <ContactBanner />
  </>;
}
