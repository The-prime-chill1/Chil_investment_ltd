import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const values = [
  { icon:'🔒', title:'Integrity', desc:'Every transaction backed by full legal documentation and transparent processes.' },
  { icon:'💡', title:'Innovation', desc:'Pioneering digital-first real estate investment in West Africa.' },
  { icon:'📈', title:'Growth', desc:'Consistently delivering above-market returns for our investors.' },
  { icon:'🤝', title:'Partnership', desc:'We grow when our clients grow — a relationship built on shared success.' },
];

const STATS = [
  ['500+','Happy Investors'],
  ['12+','Estate Locations'],
  ['8+','Years Experience'],
  ['98%','Client Satisfaction'],
];

export default function About() {
  const ref = useRef();
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <section id="about" className="section" style={{ background: 'var(--charcoal)', position: 'relative', overflow: 'hidden' }}>
      {/* Ambient glows */}
      <div style={{ position:'absolute', top:-200, right:-200, width:700, height:700,
        background:'radial-gradient(circle, rgba(212,175,55,0.05) 0%, transparent 65%)', pointerEvents:'none' }}/>
      <div style={{ position:'absolute', bottom:-100, left:-100, width:500, height:500,
        background:'radial-gradient(circle, rgba(27,94,58,0.07) 0%, transparent 65%)', pointerEvents:'none' }}/>

      <div className="container" ref={ref}>

        {/* ── Stats bar ── */}
        <motion.div
          initial={{ opacity:0, y:40 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.8, ease:[0.16,1,0.3,1] }}
          style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:24, marginBottom:100,
            padding:'36px 48px', borderRadius:'var(--radius-lg)',
            background:'rgba(212,175,55,0.05)', border:'1px solid rgba(212,175,55,0.15)' }}>
          {STATS.map(([v, l]) => (
            <div key={l} style={{ textAlign:'center' }}>
              <div style={{ fontFamily:'var(--font-display)', fontSize:'clamp(28px,4vw,52px)',
                fontWeight:700, color:'var(--gold)', lineHeight:1 }}>{v}</div>
              <div style={{ fontSize:11, letterSpacing:'0.12em', textTransform:'uppercase',
                color:'var(--white-soft)', marginTop:10 }}>{l}</div>
            </div>
          ))}
        </motion.div>

        {/* ── Split layout ── */}
        <div className="about-grid">

          {/* LEFT — story */}
          <motion.div initial={{ opacity:0, x:-50 }} animate={inView ? { opacity:1, x:0 } : {}}
            transition={{ duration:0.9, delay:0.2, ease:[0.16,1,0.3,1] }}>
            <div className="eyebrow">Our Story</div>
            <div className="gold-line"/>
            <h2 className="headline-xl" style={{ marginBottom:24 }}>
              Built on Trust,<br/>
              <em style={{ color:'var(--gold)', fontStyle:'italic' }}>Driven by Vision</em>
            </h2>
            <p style={{ color:'var(--white-soft)', lineHeight:1.85, marginBottom:20, fontSize:15 }}>
              Founded with a singular mission — to democratize premium real estate investment in Nigeria — CHIL Investment Ltd has grown from a boutique land consultancy into one of Nigeria's most respected real estate investment companies.
            </p>
            <p style={{ color:'var(--white-soft)', lineHeight:1.85, marginBottom:44, fontSize:15 }}>
              We specialize in identifying high-growth corridors across Lagos, Ogun, and Oyo States, securing land at optimal entry points, and delivering fully documented investment-grade properties to individuals, families, and institutional investors.
            </p>

            {/* Values grid */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
              {values.map((v, i) => (
                <motion.div key={v.title}
                  initial={{ opacity:0, y:24 }} animate={inView ? { opacity:1, y:0 } : {}}
                  transition={{ delay:0.45 + i*0.09 }}
                  style={{ padding:'22px 20px', borderRadius:'var(--radius)', background:'rgba(255,255,255,0.03)',
                    border:'1px solid rgba(255,255,255,0.06)', transition:'all 0.35s var(--ease-inout)', cursor:'default' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(212,175,55,0.35)'; e.currentTarget.style.background='rgba(212,175,55,0.06)'; e.currentTarget.style.transform='translateY(-3px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.06)'; e.currentTarget.style.background='rgba(255,255,255,0.03)'; e.currentTarget.style.transform='translateY(0)'; }}>
                  <div style={{ fontSize:24, marginBottom:10 }}>{v.icon}</div>
                  <div style={{ fontFamily:'var(--font-display)', fontSize:15, fontWeight:600, marginBottom:5 }}>{v.title}</div>
                  <div style={{ fontSize:12, color:'var(--white-soft)', lineHeight:1.65 }}>{v.desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT — founder card */}
          <motion.div initial={{ opacity:0, x:50 }} animate={inView ? { opacity:1, x:0 } : {}}
            transition={{ duration:0.9, delay:0.35, ease:[0.16,1,0.3,1] }}
            style={{ position:'sticky', top:110 }}>

            {/* Gold-border frame */}
            <div style={{ position:'relative', padding:'2px', borderRadius:'var(--radius-xl)',
              background:'linear-gradient(145deg, #D4AF37 0%, #997C1A 40%, rgba(212,175,55,0.15) 100%)' }}>
              <div style={{ borderRadius:'calc(var(--radius-xl) - 2px)', overflow:'hidden', background:'var(--surface)' }}>

                {/* Founder portrait */}
                <div style={{ position:'relative', width:'100%', aspectRatio:'4/3', overflow:'hidden', background:'#0D0D0D' }}>
                  {/* Shimmer placeholder */}
                  {!imgLoaded && (
                    <div style={{ position:'absolute', inset:0,
                      background:'linear-gradient(90deg, #1a1a1a 25%, #222 50%, #1a1a1a 75%)',
                      backgroundSize:'200% 100%', animation:'shimmer 1.5s infinite' }}/>
                  )}
                  <img
                    src="/founder.jpeg"
                    alt="Lam Ta Ololade — Founder, CHIL Investment Ltd"
                    onLoad={() => setImgLoaded(true)}
                    style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center top',
                      display:'block', transition:'opacity 0.6s',
                      opacity: imgLoaded ? 1 : 0 }}
                  />
                  {/* Gradient overlay on photo */}
                  <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'55%',
                    background:'linear-gradient(to top, rgba(26,26,26,0.98) 0%, rgba(26,26,26,0.5) 55%, transparent 100%)' }}/>

                  {/* Name badge over photo */}
                  <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:'28px 32px' }}>
                    <div className="eyebrow" style={{ marginBottom:6, opacity:0.85 }}>Founder & Visionary Leader</div>
                    <h3 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(22px,3vw,30px)',
                      fontWeight:700, color:'var(--gold)', lineHeight:1.1 }}>Lam Ta Ololade</h3>
                    <div style={{ fontSize:12, color:'var(--white-soft)', marginTop:5, letterSpacing:'0.04em' }}>
                      Chief Executive Officer · CHIL Investment Ltd
                    </div>
                  </div>
                </div>

                {/* Bio section */}
                <div style={{ padding:'28px 32px 32px' }}>
                  <p style={{ fontSize:14, color:'var(--white-soft)', lineHeight:1.85, marginBottom:24 }}>
                    A visionary entrepreneur and real estate strategist with over 8 years navigating Nigeria's most dynamic property markets. Mr. Ololade has personally overseen the allocation of over 1,000 plots across three states, consistently delivering above-market returns to investors at home and in the diaspora.
                  </p>

                  {/* Signature */}
                  <div style={{ borderTop:'1px solid rgba(212,175,55,0.2)', paddingTop:22,
                    display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                    <div>
                      <div style={{ fontFamily:'Georgia', fontStyle:'italic', fontSize:26,
                        color:'var(--gold)', letterSpacing:'0.04em', lineHeight:1 }}>Lam Ta Ololade</div>
                      <div style={{ fontSize:10, letterSpacing:'0.2em', textTransform:'uppercase',
                        color:'var(--outline)', marginTop:5 }}>Founder & CEO</div>
                    </div>
                    {/* Gold seal */}
                    <div style={{ width:52, height:52, borderRadius:'50%', border:'2px solid rgba(212,175,55,0.4)',
                      display:'flex', alignItems:'center', justifyContent:'center',
                      background:'rgba(212,175,55,0.08)', flexShrink:0 }}>
                      <img src="/logo.jpeg" alt="CHIL" style={{ width:38, height:38, borderRadius:'50%', objectFit:'cover' }}/>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mission / Vision */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginTop:14 }}>
              {[['🎯','Mission','To make premium land ownership accessible to every Nigerian family.'],
                ['👁️','Vision','To be West Africa\'s most trusted real estate brand by 2030.']].map(([icon, title, text]) => (
                <div key={title}
                  style={{ padding:'20px', borderRadius:'var(--radius)', background:'rgba(255,255,255,0.03)',
                    border:'1px solid rgba(255,255,255,0.07)', transition:'border-color 0.3s' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor='rgba(212,175,55,0.25)'}
                  onMouseLeave={e => e.currentTarget.style.borderColor='rgba(255,255,255,0.07)'}>
                  <div style={{ fontSize:22, marginBottom:8 }}>{icon}</div>
                  <div style={{ fontSize:11, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase',
                    color:'var(--gold)', marginBottom:7 }}>{title}</div>
                  <div style={{ fontSize:12, color:'var(--white-soft)', lineHeight:1.65 }}>{text}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0%   { background-position: -200% 0; }
          100% { background-position:  200% 0; }
        }
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: start;
        }
        @media (max-width: 960px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 56px !important; }
          #about .container > div:first-child { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 520px) {
          #about .container > div:first-child { grid-template-columns: 1fr 1fr !important; padding: 20px 16px !important; }
        }
      `}</style>
    </section>
  );
}
