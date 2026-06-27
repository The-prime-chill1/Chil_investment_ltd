import Loader       from './components/Loader';
import Navbar       from './components/Navbar';
import Hero         from './components/Hero';
import About        from './components/About';
import Services     from './components/Services';
import Estates      from './components/Estates';
import Locations    from './components/Locations';
import Calculator   from './components/Calculator';
import Testimonials from './components/Testimonials';
import Contact      from './components/Contact';
import Footer       from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import './index.css';

export default function App() {
  return (
    <>
      <Loader/>
      <Navbar/>
      <main>
        <Hero/>
        <About/>
        <Services/>
        <Estates/>
        <Locations/>
        <Calculator/>
        <Testimonials/>
        <Contact/>
      </main>
      <Footer/>
      <WhatsAppButton/>
    </>
  );
}
