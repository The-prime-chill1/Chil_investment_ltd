import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiMenuLine, RiCloseLine, RiPhoneLine, RiWhatsappLine } from 'react-icons/ri';

const links = ['Home','About','Services','Estates','Calculator','Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    setOpen(false);
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16,1,0.3,1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          padding: scrolled ? '12px 0' : '20px 0',
          background: scrolled ? 'rgba(10,10,10,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(24px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(212,175,55,0.12)' : 'none',
          transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
        }}
      >
        <div className="container" style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          {/* Logo */}
          <button onClick={() => scrollTo('home')} style={{ background:'none', border:'none', cursor:'pointer', display:'flex', alignItems:'center', gap:12 }}>
            <img src="/logo.jpeg" alt="CHIL" style={{ width:44, height:44, borderRadius:'50%', objectFit:'cover', border:'2px solid rgba(212,175,55,0.4)' }}/>
            <div style={{ textAlign:'left' }}>
              <div style={{ fontFamily:'var(--font-display)', fontSize:18, fontWeight:700, color:'var(--gold)', lineHeight:1 }}>CHIL</div>
              <div style={{ fontFamily:'var(--font-body)', fontSize:9, letterSpacing:'0.15em', color:'var(--white-soft)', textTransform:'uppercase' }}>Investment Ltd</div>
            </div>
          </button>

          {/* Desktop links */}
          <div style={{ display:'flex', gap:36, alignItems:'center' }} className="nav-links">
            {links.map(l => (
              <button key={l} onClick={() => scrollTo(l)}
                style={{ background:'none', border:'none', cursor:'pointer', color:'var(--white-soft)', fontSize:13, fontWeight:500, letterSpacing:'0.05em', padding:'4px 0', position:'relative', transition:'color 0.2s' }}
                onMouseEnter={e => e.target.style.color='var(--gold)'}
                onMouseLeave={e => e.target.style.color='var(--white-soft)'}
              >{l}</button>
            ))}
            <a href="tel:+2348156309666" className="btn btn-primary" style={{ padding:'10px 24px', fontSize:12 }}>
              <RiPhoneLine size={14}/> Call Now
            </a>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setOpen(!open)} className="mobile-menu-btn"
            style={{ display:'none', background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:6, padding:10, cursor:'pointer', color:'var(--white)' }}>
            {open ? <RiCloseLine size={22}/> : <RiMenuLine size={22}/>}
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity:0, x:'100%' }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:'100%' }}
            transition={{ duration:0.4, ease:[0.16,1,0.3,1] }}
            style={{ position:'fixed', top:0, right:0, bottom:0, width:'min(340px,100vw)', zIndex:999,
              background:'rgba(10,10,10,0.97)', backdropFilter:'blur(32px)', borderLeft:'1px solid rgba(212,175,55,0.15)',
              display:'flex', flexDirection:'column', padding:'100px 40px 40px' }}>
            {links.map((l, i) => (
              <motion.button key={l} onClick={() => scrollTo(l)}
                initial={{ opacity:0, x:30 }} animate={{ opacity:1, x:0 }} transition={{ delay: i*0.07 }}
                style={{ background:'none', border:'none', cursor:'pointer', textAlign:'left', padding:'16px 0',
                  borderBottom:'1px solid rgba(255,255,255,0.06)', color:'var(--white)', fontSize:22,
                  fontFamily:'var(--font-display)', fontWeight:600 }}
                onMouseEnter={e => e.target.style.color='var(--gold)'}
                onMouseLeave={e => e.target.style.color='var(--white)'}
              >{l}</motion.button>
            ))}
            <div style={{ marginTop:32, display:'flex', flexDirection:'column', gap:12 }}>
              <a href="tel:+2348156309666" className="btn btn-primary" style={{ justifyContent:'center' }}><RiPhoneLine/> Call Now</a>
              <a href="https://wa.me/2348156309666" className="btn btn-secondary" style={{ justifyContent:'center' }}><RiWhatsappLine/> WhatsApp</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .nav-links { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
