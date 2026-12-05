import { lazy, Suspense, useEffect, useRef } from 'react';
import { MotionConfig, motion } from 'framer-motion';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Footer, Header } from './components/site/Layout.jsx';
import ChatLauncher from './components/site/ChatLauncher.jsx';
import { company, concepts, developments, properties } from './data/site.js';
import './styles/base.css';
import './styles/story.css';
import './styles/pages.css';

const Home = lazy(() => import('./pages/Home.jsx'));
const Properties = lazy(() => import('./pages/Properties.jsx'));
const Details = lazy(() => import('./pages/Details.jsx'));
const Missing = lazy(() => import('./pages/Details.jsx').then(module => ({ default: module.Missing })));
const About = lazy(() => import('./pages/Company.jsx').then(module => ({ default: module.About })));
const Investments = lazy(() => import('./pages/Company.jsx').then(module => ({ default: module.Investments })));
const Projects = lazy(() => import('./pages/Company.jsx').then(module => ({ default: module.Projects })));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const Policies = lazy(() => import('./pages/Policies.jsx'));
const News = lazy(() => import('./pages/News.jsx'));
const Reviews = lazy(() => import('./pages/Reviews.jsx'));

const metadata = {
  '/': ['Smart Investment. Great ROI.', 'Discover real estate and property investment opportunities across Lagos, Ogun and Oyo.', concepts.opening],
  '/about': ['About', 'Meet CHIL INVESTMENT LTD and founder Lam Ta Ololade. Learn about our approach to real estate and property investment.', concepts.opening],
  '/properties': ['Properties', 'Browse estate plots, farmland and development land with CHIL INVESTMENT LTD.', concepts.exterior],
  '/investments': ['Investment Opportunities', 'Explore land, property and development opportunities across Lagos, Ogun and Oyo.', concepts.outlook],
  '/projects': ['Projects & Developments', 'Explore the CHIL estate portfolio in Ibadan and Epe.', concepts.estate],
  '/contact': ['Contact & Inspections', 'Contact CHIL INVESTMENT LTD or request an inspection. Find our Lagos and Ibadan offices.', concepts.opening],
  '/news': ['News & Updates', 'Read company announcements, milestones and current offers from CHIL INVESTMENT LTD.', concepts.land],
  '/reviews': ['Client Reviews', 'Read published client reviews or submit feedback about your experience with CHIL INVESTMENT LTD.', concepts.opening],
  '/privacy-policy': ['Privacy Policy', 'Learn how CHIL INVESTMENT LTD handles website enquiries, inspections and personal information.', concepts.opening],
  '/terms-of-use': ['Terms of Use', 'Learn how to use CHIL INVESTMENT LTD property listings, concept visuals and inspection enquiry tools.', concepts.opening],
};

function RouteMeta() {
  const { pathname, hash } = useLocation();
  const last = useRef(null);
  useEffect(() => {
    const requestedId = hash.slice(1);
    const target = requestedId && document.getElementById(requestedId);
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    if (last.current && last.current !== pathname && !target) document.getElementById('main-content')?.focus({ preventScroll: true });
    last.current = pathname;
  }, [pathname, hash]);

  useEffect(() => {
    const [, section, slug] = pathname.split('/');
    const collection = section === 'projects' ? developments : section === 'properties' ? properties : [];
    const listing = collection.find(item => item.slug === slug);
    const page = metadata[pathname] ?? (listing && [listing.name, listing.description, listing.gallery[0]]);
    const [label, description, image] = page || ['Page not found', 'Browse the latest available listings from CHIL INVESTMENT LTD.', concepts.opening];
    const url = `${company.url}${pathname}`;
    const title = `${label} | ${company.name}`;
    document.title = title;
    const tags = { 'name="description"': description, 'name="robots"': page ? 'index,follow' : 'noindex,follow', 'property="og:title"': title,
      'property="og:description"': description, 'property="og:url"': url, 'property="og:image"': `${company.url}${image.src}`, 'property="og:image:alt"': image.alt };
    Object.entries(tags).forEach(([selector, value]) => document.querySelector(`meta[${selector}]`)?.setAttribute('content', value));
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
  }, [pathname]);
  return null;
}

function Site() {
  const location = useLocation();
  return <>
    <a className="skip-link" href={location.pathname === '/' ? '#discover' : '#main-content'}>Skip to content</a>
    <Header />
    <main id="main-content" tabIndex={-1}>
      <Suspense fallback={<div className="page-load" role="status"><span aria-hidden="true" />Loading page…</div>}>
        <RouteMeta />
        <motion.div key={location.pathname} initial={location.pathname === '/' ? false : { opacity: 0.72 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/properties" element={<Properties />} />
            <Route path="/properties/:slug" element={<Details />} />
            <Route path="/investments" element={<Investments />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<Details project />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/news" element={<News />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/privacy-policy" element={<Policies type="privacy" />} />
            <Route path="/terms-of-use" element={<Policies type="terms" />} />
            <Route path="*" element={<Missing />} />
          </Routes>
        </motion.div>
      </Suspense>
    </main>
    <Footer />
    <ChatLauncher />
  </>;
}

export default function App() {
  return <MotionConfig reducedMotion="user"><BrowserRouter><Site /></BrowserRouter></MotionConfig>;
}
