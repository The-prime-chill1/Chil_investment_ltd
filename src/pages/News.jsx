import { RiCodeSSlashLine } from 'react-icons/ri';
import FarmlandPromo from '../components/site/FarmlandPromo.jsx';
import { Action, ContactBanner, Kicker, PageHeader } from '../components/site/UI.jsx';

export default function News() {
  return <>
    <PageHeader label="From CHIL Investment" title={<>News & <em>updates.</em></>}>Company announcements, milestones and current offers.</PageHeader>
    <section className="section section--washed news-section" aria-label="Latest announcements"><div className="shell news-feed">
      <FarmlandPromo />
      <article className="news-partner" aria-labelledby="technology-spotlight">
        <div className="news-partner__icon"><RiCodeSSlashLine aria-hidden="true" /></div>
        <div><Kicker>Technology spotlight</Kicker><h2 id="technology-spotlight">CHILL TECH LTD</h2><p>Meet the team behind the CHIL Investment website. Explore their work and get in touch about your next digital project.</p></div>
        <Action to="https://chilltechltd.com" external>Visit CHILL TECH LTD</Action>
      </article>
    </div></section>
    <ContactBanner />
  </>;
}
