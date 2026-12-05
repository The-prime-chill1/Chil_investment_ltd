import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { RiArrowUpLine, RiCloseLine, RiMenu3Line, RiWhatsappLine } from 'react-icons/ri';
import { company, phoneLink, whatsappLink } from '../../data/site.js';
import { Action } from './UI.jsx';

const mainLinks = [['/', 'Home'], ['/properties', 'Properties'], ['/investments', 'Investments'], ['/about', 'About'], ['/contact', 'Contact']];
const footerLinks = [...mainLinks.slice(1), ['/projects', 'Developments'], ['/news', 'News'], ['/reviews', 'Reviews']];

function Brand() {
  return <Link to="/" className="brand" aria-label="CHIL Investment Ltd home"><img src="/logo.jpeg" width="46" height="46" alt="" /><span><strong>CHIL</strong><small>INVESTMENT LTD</small></span></Link>;
}

export function Header() {
  const location = useLocation();
  const header = useRef(null);
  const [openAt, setOpenAt] = useState(null);
  const open = openAt === location.key;
  useEffect(() => {
    if (!open) return undefined;
    const close = (event) => {
      if (event.key !== 'Escape') return;
      setOpenAt(null);
      document.getElementById('menu-toggle')?.focus();
    };
    const outside = (event) => { if (!header.current?.contains(event.target)) setOpenAt(null); };
    window.addEventListener('keydown', close);
    document.addEventListener('pointerdown', outside);
    return () => { window.removeEventListener('keydown', close); document.removeEventListener('pointerdown', outside); };
  }, [open]);
  return <header ref={header} className={`topbar${location.pathname === '/' ? ' topbar--home' : ''}`} id="top">
    <div className="shell topbar__inner">
      <Brand />
      <button type="button" id="menu-toggle" aria-expanded={open} aria-controls="main-navigation" className="menu-toggle" onClick={() => setOpenAt(open ? null : location.key)}>{open ? <RiCloseLine aria-hidden="true" /> : <RiMenu3Line aria-hidden="true" />}<span>{open ? 'Close' : 'Menu'}</span></button>
      <nav id="main-navigation" aria-label="Main navigation" className={open ? 'is-open' : ''}>
        {mainLinks.map(([path, name]) => <NavLink to={path} end={path === '/'} key={path} onClick={() => setOpenAt(null)}>{name}</NavLink>)}
        <div className="mobile-inspection" onClick={() => setOpenAt(null)}><Action to="/contact?mode=inspection#enquiry" variant="light">Book an Inspection</Action></div>
      </nav>
      <div className="desktop-inspection"><Action to="/contact?mode=inspection#enquiry" variant="outline">Book an Inspection</Action></div>
    </div>
  </header>;
}

export function Footer() {
  return <footer className="footer"><div className="shell">
    <div className="footer__grid">
      <div><Brand /><p>{company.tagline}</p></div>
      <div><h2>Explore</h2>{footerLinks.map(([path, name]) => <Link key={path} to={path}>{name}</Link>)}</div>
      <div><h2>Get in touch</h2><a href={`mailto:${company.email}`}>{company.email}</a><a href={phoneLink(company.phones[0])}>{company.phones[0]}</a><a href={whatsappLink('Hello CHIL INVESTMENT LTD, I would like to speak with your team.')} target="_blank" rel="noreferrer" className="with-icon"><RiWhatsappLine aria-hidden="true" /> WhatsApp</a></div>
      <div><h2>Find us</h2><p>Awoyaya / Ibeju-Lekki, Lagos<br />Eleyele, Ibadan</p><Link to="/contact#offices">Office directions</Link></div>
    </div>
    <div className="footer__bottom"><span>© {new Date().getFullYear()} {company.name}</span><nav className="footer__policies" aria-label="Website policies"><NavLink to="/privacy-policy">Privacy Policy</NavLink><NavLink to="/terms-of-use">Terms of Use</NavLink></nav><span>Built &amp; Powered by <a href="https://chilltechltd.com" target="_blank" rel="noopener noreferrer">CHILL TECH LTD</a></span><a href="#top" className="with-icon"><RiArrowUpLine aria-hidden="true" /> Back to top</a></div>
  </div></footer>;
}
