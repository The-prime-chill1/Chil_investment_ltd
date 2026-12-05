import { Link } from 'react-router-dom';
import { RiArrowRightUpLine, RiFileTextLine, RiShieldCheckLine } from 'react-icons/ri';
import { Kicker } from '../components/site/UI.jsx';
import { company } from '../data/site.js';
import '../styles/policies.css';

const privacyContact = `mailto:${company.email}?subject=${encodeURIComponent('Privacy enquiry')}`;
const updated = '2026-12-06';

const privacy = {
  title: 'Privacy Policy',
  intro: 'What happens to your information when you browse, prepare an enquiry, post a review or use chat.',
  icon: RiShieldCheckLine,
  sections: [
    { id: 'scope', title: 'Who this notice covers', body: <p>CHIL INVESTMENT LTD is responsible for personal information it handles through this website and the website contact channels. This notice covers browsing, enquiries, inspections, reviews and website chat. If you proceed with a purchase or other transaction, additional information may apply to that process.</p> },
    { id: 'information', title: 'Information you share', body: <>
      <p>The enquiry form builds a draft in your browser. Preparing a draft does not send it to CHIL or save it on a website server. The draft may include your name, phone number, email address, selected property, preferred inspection date and anything you type in the message.</p>
      <p>If you open WhatsApp or your email app, the draft is handed to that service. You decide whether to send it. When you contact CHIL, we receive what you share and may keep a record of our conversation. Please do not include passwords, identification documents or bank details in a website enquiry.</p>
    </> },
    { id: 'use-and-retention', title: 'How we use and retain information', body: <>
      <p>We use enquiry details to answer your questions, arrange and follow up on inspections, and take steps you request before a possible transaction. We may use technical request data to operate and protect the website. We use and keep records where needed to meet applicable legal obligations.</p>
      <p>We retain information for as long as needed to handle the enquiry, coordinate an inspection or keep relevant records. If a legal obligation or dispute requires us to keep information longer, we retain what is needed for that purpose.</p>
    </> },
    { id: 'external-services', title: 'Hosting, cookies and third-party services', body: <>
      <p>Vercel hosts this site and may process technical details such as your IP address and request information to deliver and protect it. The site does not set its own cookies or use analytics or advertising trackers. Its text fonts are served with the site.</p>
      <p>An embedded Google Map loads only when you choose <strong>Load Google Map</strong>. Opening Google Maps, WhatsApp or email allows those services to handle the information needed for that action. Their own privacy notices apply, and they may process data outside Nigeria or use cookies and similar technologies.</p>
    </> },
    { id: 'sharing', title: 'When information may be shared', body: <p>Relevant CHIL staff use the information needed to handle your request. Service providers may process information to host the site or deliver your message. Information may also be disclosed where required by law. Where CHIL transfers personal data internationally, applicable data-protection requirements apply.</p> },
    { id: 'public-reviews', title: 'Public reviews', body: <>
      <p>If you choose to publish a review, your rating, text, publication date and optional display name are saved using Upstash Redis and are visible to other visitors. Leaving the name blank displays “Anonymous”. We use short-lived technical identifiers to limit spam. We retain up to the newest 100 submissions on the site.</p>
      <p>Do not include contact details, financial information or anyone else’s personal information. You can report a review or ask to have yours removed by emailing <a href={privacyContact}>{company.email}</a>. Public content may already have been copied by other visitors.</p>
    </> },
    { id: 'website-chat', title: 'Website chat', body: <>
      <p>Common questions can be answered from site information without contacting an AI provider. When AI replies are enabled, other questions are sent to OpenAI to generate an answer. The site does not save your full chat history; each AI request sends the individual question. The provider may retain limited service records under its own policies.</p>
      <p>Do not enter contact details, financial information or documents in chat. Use the contact page for private enquiries or anything that needs confirmation from a person.</p>
    </> },
    { id: 'your-rights', title: 'Your rights and how to contact us', body: <>
      <p>Under applicable Nigerian data-protection law, you may have the right to request access to, correction or deletion of your personal data, to object to or restrict certain uses, or to request a portable copy. You can withdraw consent where we rely on it. We may need to confirm your identity before responding.</p>
      <p>Send a privacy request to <a href={privacyContact}>{company.email}</a>. You can also raise a concern with the <a href="https://ndpc.gov.ng/" target="_blank" rel="noopener noreferrer">Nigeria Data Protection Commission <RiArrowRightUpLine aria-hidden="true" /></a>.</p>
    </> },
  ],
};

const terms = {
  title: 'Terms of Use',
  intro: 'How to use our listings, architectural concepts and inspection enquiry tools.',
  icon: RiFileTextLine,
  sections: [
    { id: 'site-information', title: 'Using this website', body: <p>This website introduces CHIL INVESTMENT LTD, its property listings and the ways you can contact the team. Use it for lawful purposes. Do not impersonate someone else, submit information you are not authorised to share or interfere with the site.</p> },
    { id: 'listings', title: 'Listings, prices and availability', body: <p>A listing is not a reservation or an offer you can accept on this site. Asking prices, availability and development information may change. Confirm the current price, fees, title, survey, dimensions, permitted use and sale terms with our team before committing or sending a payment. Consider independent legal and professional advice for any purchase.</p> },
    { id: 'visuals', title: 'Illustrations and 3D concepts', body: <p>The cinematic journey and images labelled as architectural concepts are illustrative. They are not photographs of the listed properties or evidence of completed construction, exact boundaries, amenities or promised features. Ask the team for current site photographs and arrange an inspection if available.</p> },
    { id: 'inspections', title: 'Enquiries and inspections', body: <p>The website lets you prepare a WhatsApp or email draft. It does not collect a deposit, complete a purchase or confirm an appointment. Wait until a CHIL team member confirms the inspection date, time and location before travelling.</p> },
    { id: 'investment-risk', title: 'Investment information', body: <p>General investment information on this site is not a personal recommendation or a guarantee of returns. Property values and outcomes can change. Assess the costs, risks and suitability of a property for your circumstances before making a decision.</p> },
    { id: 'reviews-and-chat', title: 'Public feedback and website chat', body: <p>Submit reviews based on your own experience. Reviews are public when submitted and reflect the author’s opinion. Do not post personal information, abusive content, spam or unverified investment performance claims. CHIL may remove content that breaches these terms. The website assistant can make mistakes; confirm important details directly with CHIL.</p> },
    { id: 'terms-contact', title: 'Questions about these terms', body: <p>Contact us at <a href={`mailto:${company.email}`}>{company.email}</a>. For details about how we handle personal information, read the <Link to="/privacy-policy">Privacy Policy</Link>.</p> },
  ],
};

export default function Policies({ type }) {
  const policy = type === 'privacy' ? privacy : terms;
  const Icon = policy.icon;
  return <>
    <header className="policy-hero"><div className="shell policy-hero__inner"><div><Kicker>CHIL Investment · Website policies</Kicker><h1>{policy.title}</h1><p>{policy.intro}</p></div><Icon aria-hidden="true" /></div></header>
    <div className="section section--washed"><div className="shell policy-layout">
      <aside className="policy-sidebar">
        <nav className="policy-nav" aria-label={`On this page: ${policy.title}`}>
          <p>On this page</p>
          <ol>{policy.sections.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}</ol>
        </nav>
        <Link className="action action--text" to={type === 'privacy' ? '/terms-of-use' : '/privacy-policy'}>{type === 'privacy' ? 'Read Terms of Use' : 'Read the Privacy Policy'}</Link>
      </aside>
      <article className="policy-document" aria-label={policy.title}>
        <p className="policy-date">Last updated <time dateTime={updated}>December 6, 2026</time></p>
        {policy.sections.map(({ id, title, body }, index) => <section className="policy-section" id={id} aria-labelledby={`${id}-title`} key={id}>
          <h2 id={`${id}-title`}><span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{title}</h2>
          <div>{body}</div>
        </section>)}
      </article>
    </div></div>
  </>;
}
