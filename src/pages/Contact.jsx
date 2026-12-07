import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { RiMailLine, RiMapPin2Line, RiPhoneLine, RiWhatsappLine } from 'react-icons/ri';
import { Action, Kicker, PageHeader, SectionHeading } from '../components/site/UI.jsx';
import { company, mapLink, offices, phoneLink, properties, whatsappLink } from '../data/site.js';
import { coronationOffer } from '../data/promotions.js';

function localToday() {
  return new Intl.DateTimeFormat('sv', { timeZone: 'Africa/Lagos' }).format(new Date());
}

function Office({ office }) {
  const [map, setMap] = useState(false);
  return <article>
    <RiMapPin2Line aria-hidden="true" /><Kicker>{office.name}</Kicker><h3>{office.area}</h3><address>{office.address}</address>
    <div className="actions"><Action to={mapLink(office.address)} external variant="text">Open in Google Maps</Action><button type="button" className="action action--border" aria-expanded={map} aria-describedby="map-privacy" onClick={() => setMap(!map)}>{map ? 'Hide map' : 'Load Google Map'}</button></div>
    {map && <iframe className="office-map" title={`Map of the CHIL ${office.name}`} src={`https://maps.google.com/maps?q=${encodeURIComponent(office.address)}&z=16&output=embed`} loading="lazy" referrerPolicy="no-referrer" />}
  </article>;
}

function EnquiryForm({ inspection, property, interest }) {
  const [prepared, setPrepared] = useState(null);
  function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const selected = properties.find(item => item.slug === fields.get('property'));
    const topic = inspection ? 'Inspection request' : 'Website enquiry';
    const message = [
      'Hello CHIL INVESTMENT LTD,', '', topic,
      `Name: ${fields.get('name').trim()}`, `Phone: ${fields.get('phone').trim()}`, `Email: ${fields.get('email').trim()}`,
      selected && `Property: ${selected.name} (${selected.location})`,
      inspection ? `Preferred inspection date: ${fields.get('date')}` : interest && `Interest: ${interest}`,
      fields.get('message').trim() && `Message: ${fields.get('message').trim()}`,
    ].filter(line => line !== false && line != null).join('\n');
    setPrepared({ message, whatsapp: whatsappLink(message), email: `mailto:${company.email}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(message)}` });
  }
  return <form className="enquiry-form" aria-describedby="enquiry-privacy" onSubmit={submit} onChange={() => setPrepared(null)}>
    <div className="form-grid">
      <label>Full name <span>*</span><input autoComplete="name" name="name" required minLength="2" pattern=".*\S.*" maxLength="100" /></label>
      <label>Phone number <span>*</span><input name="phone" type="tel" autoComplete="tel" inputMode="tel" required pattern="(?=(?:[^0-9]*[0-9]){7})[0-9+\(\) .\-]{7,25}" title="Enter a valid phone number with at least seven digits." maxLength="25" /></label>
      <label>Email address <span>*</span><input name="email" autoComplete="email" type="email" required maxLength="160" /></label>
      <label>Property of interest {inspection && <span>*</span>}<select name="property" required={inspection} defaultValue={property ?? ''}><option value="">{inspection ? 'Choose a property' : 'Select if applicable'}</option>{properties.map(item => <option key={item.id} value={item.slug}>{item.name}</option>)}</select></label>
      {inspection && <label>Preferred inspection date <span>*</span><input name="date" type="date" min={localToday()} required /></label>}
      <label className="form-grid__full">{inspection ? 'Additional message' : 'Your message'} {!inspection && <span>*</span>}<textarea name="message" rows="5" required={!inspection} maxLength="1200" /></label>
    </div>
    <p className="note">Required fields are marked *.</p>
    <p className="note contact-privacy" id="enquiry-privacy">This form prepares a draft in your browser. Your details go to WhatsApp or your email app only when you choose to open it. Do not include ID documents or payment details. <Link to="/privacy-policy#information">Read our Privacy Policy.</Link></p>
    <button type="submit" className="action action--solid">Prepare {inspection ? 'inspection request' : 'enquiry'}</button>
    {prepared && <div className="handoff"><p role="status">Your draft is ready. It hasn’t been sent.{inspection && ' Wait for our reply before travelling.'}</p><details className="handoff__draft"><summary>Review your draft</summary><p>{prepared.message}</p></details><div className="actions"><Action to={prepared.whatsapp} external>Open WhatsApp</Action><a className="action action--border" href={prepared.email}>Open email</a></div></div>}
  </form>;
}

export default function Contact() {
  const [params] = useSearchParams();
  const inspection = params.get('mode') === 'inspection';
  const property = properties.find(item => item.slug === params.get('property'))?.slug;
  const isPromotion = params.get('interest') === coronationOffer.interest;
  const interest = isPromotion ? 'Alakufo of Akufo coronation farmland offer' : params.get('interest') === 'Investment' ? 'Investment' : null;
  const selection = property ? `&property=${encodeURIComponent(property)}` : '';
  return <>
    <PageHeader label="Get in touch" title={<>Let’s talk <em>property.</em></>}>Ask about a listing, plan a site visit or speak with our team about your options.</PageHeader>
    <section className="section shell contact-grid" id="enquiry">
      <div className="contact-channels"><Kicker>Talk to our team</Kicker><h2>We’re here to help.</h2>
        {company.contactChannels.map(({ label, phone, note }) => <a className="with-icon" href={phoneLink(phone)} key={phone}>
          <RiPhoneLine aria-hidden="true" />
          <span className="contact-line"><strong>{label}</strong><span>{phone}</span>{note && <small>{note}</small>}</span>
        </a>)}
        <a href={`mailto:${company.email}`} className="with-icon"><RiMailLine aria-hidden="true" />{company.email}</a>
        <a className="with-icon" href={whatsappLink('Hello CHIL INVESTMENT LTD, I have a property enquiry.')} target="_blank" rel="noreferrer"><RiWhatsappLine aria-hidden="true" /> Chat on WhatsApp</a>
        <p className="contact-other-lines">Other phone numbers</p>
        {company.phones.map(phone => <a href={phoneLink(phone)} className="with-icon" key={phone}><RiPhoneLine aria-hidden="true" />{phone}</a>)}
        {!inspection && <Action to={`/contact?mode=inspection${selection}#enquiry`} variant="outline">Book an Inspection</Action>}
      </div>
      <div className="enquiry-panel">
        <div className="form-switch" aria-label="Enquiry type"><Link to={`/contact${property ? `?property=${encodeURIComponent(property)}` : ''}#enquiry`} aria-current={!inspection ? 'true' : undefined}>General enquiry</Link><Link to={`/contact?mode=inspection${selection}#enquiry`} aria-current={inspection ? 'true' : undefined}>Book an inspection</Link></div>
        <h2>{inspection ? 'Request an inspection' : isPromotion ? 'Ask about the farmland offer' : interest ? 'Make an investment enquiry' : 'Send us an enquiry'}</h2>
        <EnquiryForm key={`${inspection}-${property}-${interest}`} inspection={inspection} property={property} interest={interest} />
      </div>
    </section>
    <section className="section section--washed" id="offices"><div className="shell"><SectionHeading label="Office locations" title={<>Come <em>find us.</em></>} /><div className="offices">
      {offices.map(office => <Office key={office.name} office={office} />)}
    </div><p className="note contact-privacy" id="map-privacy">Maps connect to Google only when you load or open one. <Link to="/privacy-policy#external-services">Read about external services.</Link></p></div></section>
  </>;
}
