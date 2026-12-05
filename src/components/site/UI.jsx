import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { RiArrowRightUpLine, RiArrowRightLine, RiMapPin2Line, RiWhatsappLine } from 'react-icons/ri';
import { prices, whatsappLink } from '../../data/site.js';

export function Kicker({ children }) {
  return <p className="kicker"><span aria-hidden="true" />{children}</p>;
}

export function Action({ to, children, variant = 'solid', external = false, arrow = true }) {
  const className = `action action--${variant}`;
  const content = <>{children}{arrow && (external ? <RiArrowRightUpLine aria-hidden="true" /> : <RiArrowRightLine aria-hidden="true" />)}</>;
  return external ? <a className={className} href={to} target="_blank" rel="noreferrer">{content}</a> : <Link to={to} className={className}>{content}</Link>;
}

export function ConceptImage({ image, eager = false }) {
  return <img src={image.src} alt={image.alt} loading={eager ? 'eager' : 'lazy'} decoding="async" width="1280" height="800" />;
}

export function Reveal({ children, className }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { y: 18 }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.14 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

export function SectionHeading({ label, title, children }) {
  return <div className="section-heading"><div><Kicker>{label}</Kicker><h2>{title}</h2></div>{children}</div>;
}

export function PageHeader({ label, title, children, image }) {
  return <header className={`page-heading${image ? ' page-heading--image' : ''}`}>
    {image && <div className="page-heading__image"><ConceptImage image={image} eager /></div>}
    <div className="shell"><Kicker>{label}</Kicker><h1>{title}</h1>{children && <p>{children}</p>}</div>
    {image && <span className="image-label">Architectural concept</span>}
  </header>;
}

export function PropertyCard({ property }) {
  const path = `/properties/${property.slug}`;
  return <article className="property-card">
    <Link to={path} className="property-card__image" aria-label={`View ${property.name}`}>
      <ConceptImage image={property.gallery[0]} />
      <span className="image-label">Architectural concept</span>
    </Link>
    <div className="property-card__body">
      <div className="property-card__meta"><span>{property.category}</span><span className="property-status" data-available={property.availability === 'Available'}>{property.availability}</span></div>
      <h3><Link to={path}>{property.name}</Link></h3>
      <p className="with-icon"><RiMapPin2Line aria-hidden="true" />{property.location}</p>
      <p>{property.description}</p>
      <p className="property-card__price">{prices.format(property.price)} <small>{property.unit}</small></p>
      <div className="property-card__actions">
        <Action to={path} variant="border">View Details</Action>
        <Action to={whatsappLink(`Hello CHIL INVESTMENT LTD, I would like to enquire about ${property.name} in ${property.location}. Please confirm current pricing and availability.`)} external variant="text" arrow={false}><RiWhatsappLine aria-hidden="true" /> Enquire Now</Action>
      </div>
    </div>
  </article>;
}

export function ContactBanner() {
  return <section className="contact-banner"><div className="shell section-heading"><div><Kicker>Talk to CHIL</Kicker><h2>See it for yourself.</h2><p>Ask a question or arrange a site visit with our team.</p></div><Action to="/contact?mode=inspection#enquiry" variant="light">Book an Inspection</Action></div></section>;
}
