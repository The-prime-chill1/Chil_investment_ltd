import { RiCalendarLine, RiWhatsappLine } from 'react-icons/ri';
import { Action, ConceptImage, Kicker } from './UI.jsx';
import { coronationOffer, isCoronationOfferOpen, offerEndDate } from '../../data/promotions.js';
import { company, concepts, prices, whatsappLink } from '../../data/site.js';
import '../../styles/news.css';

export default function FarmlandPromo({ teaser = false }) {
  const open = isCoronationOfferOpen();
  if (teaser && !open) return null;

  const message = `Hello ${company.name}, I’m interested in the Alakufo of Akufo coronation farmland offer: 2 acres plus 1 free for ${prices.format(coronationOffer.price)}. Please confirm the eligible plots, availability and written terms.`;

  return <article className="farmland-offer" id={teaser ? undefined : coronationOffer.id} aria-labelledby="offer-title">
    <div className="farmland-offer__copy">
      <Kicker>{teaser ? 'Latest from CHIL' : 'Company announcement'}</Kicker>
      <h2 id="offer-title">{coronationOffer.title}</h2>
      <p className="farmland-offer__price">{prices.format(coronationOffer.price)} <span>for 3 acres in total</span></p>
      <p>To celebrate the coronation of our CEO, {company.founder}, as the Alakufo of Akufo (King of Akufo), CHIL INVESTMENT LTD is offering one free acre when you buy two acres of eligible farmland.</p>
      <p className="farmland-offer__date"><RiCalendarLine aria-hidden="true" /> {open ? 'Offer ends' : 'Offer ended'} <time dateTime={coronationOffer.endDate}>{offerEndDate}</time></p>
      {teaser ? <Action to={`/news#${coronationOffer.id}`} variant="light">See the coronation offer</Action> : <>
        {open ? <div className="actions"><Action to={`/contact?interest=${coronationOffer.interest}#enquiry`} variant="light">Enquire about the offer</Action><Action to={whatsappLink(message)} external variant="outline" arrow={false}><RiWhatsappLine aria-hidden="true" /> Ask on WhatsApp</Action></div> : <Action to="/properties?category=Farmland#listings" variant="light">Explore current farmland listings</Action>}
        {open && <p className="farmland-offer__note">Ask our team which plots qualify and confirm current availability and the written terms before making a payment.</p>}
      </>}
    </div>
    <figure className="farmland-offer__visual"><ConceptImage image={concepts.land} eager={!teaser} /><figcaption className="image-label">Land illustration · not a site photograph</figcaption></figure>
  </article>;
}
