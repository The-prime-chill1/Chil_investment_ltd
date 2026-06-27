import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ESTATES, FARMLANDS, PREMIUM_PROPERTY } from '../data';
import { RiMapPin2Line, RiPhoneLine, RiEyeLine, RiWhatsappLine, RiVipCrownLine, RiLeafLine, RiBuilding2Line } from 'react-icons/ri';

const BADGE_COLORS = {
  Featured: { bg:'rgba(212,175,55,0.18)', text:'#F2CA50',  border:'rgba(212,175,55,0.45)' },
  Hot:      { bg:'rgba(220,60,60,0.2)',   text:'#FF7070',  border:'rgba(220,60,60,0.45)'  },
  New:      { bg:'rgba(74,222,128,0.18)', text:'#4ADE80',  border:'rgba(74,222,128,0.4)'  },
  Premium:  { bg:'rgba(160,120,220,0.2)', text:'#C4A8FF',  border:'rgba(160,120,220,0.4)' },
  Farmland: { bg:'rgba(74,160,74,0.2)',   text:'#6EDB6E',  border:'rgba(74,160,74,0.4)'   },
  Exclusive:{ bg:'rgba(212,175,55,0.25)', text:'#FFD700',  border:'rgba(212,175,55,0.6)'  },
};

const fmt = (n) => '₦' + n.toLocaleString('en-NG');

// ── Shared CTA row ──────────────────────────────────────────
function CTARow({ name, price }) {
  const msg = encodeURIComponent(`Hello CHIL Investment, I am interested in ${name} (${price}). Please send me more details.`);
  return (
    <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
      <a href="tel:+2348156309666"
        style={{ flex:'1 1 auto', display:'flex', alignItems:'center', justifyContent:'center', gap:6,
          padding:'10px 12px', borderRadius:'var(--radius)', background:'linear-gradient(135deg,var(--gold),var(--gold-dim))',
          color:'#0A0A0A', fontSize:12, fontWeight:700, textDecoration:'none', whiteSpace:'nowrap' }}>
        <RiPhoneLine size={13}/> Book Inspection
      </a>
      <a href={`https://maps.google.com/?q=${encodeURIComponent(name)}`} target="_blank" rel="noreferrer"
        style={{ flex:'1 1 auto', display:'flex', alignItems:'center', justifyContent:'center', gap:6,
          padding:'10px 12px', borderRadius:'var(--radius)', background:'rgba(255,255,255,0.06)',
          border:'1px solid rgba(255,255,255,0.12)', color:'var(--white)', fontSize:12, fontWeight:600,
          textDecoration:'none', whiteSpace:'nowrap' }}>
        <RiEyeLine size={13}/> View Location
      </a>
      <a href={`https://wa.me/2348156309666?text=${msg}`} target="_blank" rel="noreferrer"
        style={{ flex:'0 0 38px', display:'flex', alignItems:'center', justifyContent:'center',
          padding:'10px', borderRadius:'var(--radius)', background:'rgba(37,211,102,0.12)',
          border:'1px solid rgba(37,211,102,0.3)', color:'#25D366', textDecoration:'none' }}>
        <RiWhatsappLine size={15}/>
      </a>
    </div>
  );
}

// ── Estate card ──────────────────────────────────────────────
function EstateCard({ item, index, inView }) {
  const [hovered, setHovered] = useState(false);
  const badge = BADGE_COLORS[item.badge] || BADGE_COLORS.Featured;
  return (
    <motion.div
      initial={{ opacity:0, y:56 }} animate={inView ? { opacity:1, y:0 } : {}}
      transition={{ delay:index*0.08, duration:0.75, ease:[0.16,1,0.3,1] }}
      onHoverStart={() => setHovered(true)} onHoverEnd={() => setHovered(false)}
      style={{ borderRadius:'var(--radius-xl)', overflow:'hidden', display:'flex', flexDirection:'column',
        border:'1px solid rgba(255,255,255,0.07)', background:'var(--surface)',
        transform: hovered ? 'translateY(-8px)' : 'translateY(0)',
        boxShadow: hovered ? '0 32px 80px rgba(0,0,0,0.55), 0 0 40px rgba(212,175,55,0.07)' : '0 8px 32px rgba(0,0,0,0.3)',
        transition:'transform 0.4s var(--ease-inout), box-shadow 0.4s var(--ease-inout)' }}>
      {/* Visual */}
      <div style={{ height:180, position:'relative', overflow:'hidden',
        background:`linear-gradient(145deg, ${item.color} 0%, #0A0A0A 100%)` }}>
        <svg viewBox="0 0 400 180" style={{ position:'absolute', inset:0, width:'100%', height:'100%' }}>
          <defs><linearGradient id={`g${item.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a2a3a" stopOpacity="0.7"/>
            <stop offset="100%" stopColor="#0a0a0a" stopOpacity="0.4"/>
          </linearGradient></defs>
          <rect width="400" height="180" fill={`url(#g${item.id})`}/>
          <rect y="125" width="400" height="55" fill="rgba(20,40,20,0.5)"/>
          {item.category === 'Farmland' ? (
            <>
              {[0,1,2,3,4,5,6,7].map(i=><rect key={i} x={40+i*44} y="90" width="32" height="35" rx="2" fill="rgba(74,160,74,0.4)"/>)}
              {[0,1,2,3,4,5,6,7].map(i=><rect key={i} x={44+i*44} y="55" width="6" height="38" fill="rgba(100,60,20,0.6)"/>)}
              <rect x="0" y="123" width="400" height="4" fill="rgba(139,100,40,0.5)"/>
            </>
          ) : (
            <>
              <polygon points="160,65 200,38 240,65" fill="rgba(212,175,55,0.55)"/>
              <rect x="165" y="65" width="70" height="60" fill="rgba(212,175,55,0.28)"/>
              <rect x="185" y="85" width="30" height="40" fill="rgba(212,175,55,0.45)"/>
              <rect x="170" y="75" width="15" height="14" fill="rgba(212,175,55,0.9)"/>
              <rect x="215" y="75" width="15" height="14" fill="rgba(212,175,55,0.9)"/>
              <rect x="122" y="98" width="5" height="27" fill="rgba(100,70,30,0.6)"/>
              <polygon points="124.5,72 113,100 136,100" fill="rgba(30,80,30,0.75)"/>
              <rect x="268" y="98" width="5" height="27" fill="rgba(100,70,30,0.6)"/>
              <polygon points="270.5,72 259,100 282,100" fill="rgba(30,80,30,0.75)"/>
            </>
          )}
          {[40,90,180,290,350].map((x,i)=>(
            <circle key={i} cx={x} cy={[14,28,10,22,8][i]} r="1.5" fill="white" opacity="0.5"/>
          ))}
        </svg>
        {/* Badges */}
        <div style={{ position:'absolute', top:12, left:12, padding:'3px 10px', borderRadius:99,
          background:badge.bg, border:`1px solid ${badge.border}`, color:badge.text,
          fontSize:9, fontWeight:700, letterSpacing:'0.14em', textTransform:'uppercase' }}>{item.badge}</div>
        <div style={{ position:'absolute', top:12, right:12, padding:'3px 10px', borderRadius:99,
          background:'rgba(0,0,0,0.55)', backdropFilter:'blur(8px)', color:'var(--white-soft)',
          fontSize:9, fontWeight:600, letterSpacing:'0.1em', border:'1px solid rgba(255,255,255,0.1)' }}>{item.category}</div>
        {/* Price reveal on hover */}
        <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:hovered?1:0, y:hovered?0:8 }}
          transition={{ duration:0.25 }}
          style={{ position:'absolute', bottom:0, left:0, right:0, padding:'14px 16px',
            background:'linear-gradient(to top, rgba(0,0,0,0.92) 0%, transparent 100%)' }}>
          <div style={{ fontFamily:'var(--font-display)', fontSize:20, fontWeight:700, color:'var(--gold)', lineHeight:1 }}>{item.priceLabel}</div>
          <div style={{ fontSize:10, color:'var(--white-soft)' }}>{item.priceNote}</div>
        </motion.div>
      </div>

      {/* Content */}
      <div style={{ padding:'22px 20px', display:'flex', flexDirection:'column', flex:1, gap:10 }}>
        <div>
          <h3 style={{ fontFamily:'var(--font-display)', fontSize:17, fontWeight:700, marginBottom:5, color:'var(--white)', lineHeight:1.2 }}>{item.name}</h3>
          <div style={{ display:'flex', alignItems:'center', gap:5, color:'var(--white-soft)', fontSize:12 }}>
            <RiMapPin2Line size={12} color="var(--gold)"/>{item.location}
          </div>
        </div>
        <p style={{ fontSize:12, color:'var(--white-soft)', lineHeight:1.65, flex:1 }}>{item.description}</p>
        {/* Meta chips */}
        <div style={{ display:'flex', gap:6, flexWrap:'wrap' }}>
          {[
            ['💰', item.priceLabel, item.priceNote],
            item.size ? ['📐', item.size, 'per '+item.unit.toLowerCase()] : null,
            ['📜', item.doc, 'documentation'],
            ['✅', item.availability, 'status'],
          ].filter(Boolean).map(([icon,val,sub]) => (
            <div key={sub} style={{ padding:'6px 10px', borderRadius:4, background:'rgba(255,255,255,0.04)',
              border:'1px solid rgba(255,255,255,0.07)', fontSize:10 }}>
              <span>{icon} </span><span style={{ color:'var(--gold)', fontWeight:700 }}>{val}</span>
              <span style={{ color:'var(--outline)', marginLeft:3 }}>· {sub}</span>
            </div>
          ))}
        </div>
        <CTARow name={item.name} price={item.priceLabel + ' ' + item.priceNote}/>
      </div>
    </motion.div>
  );
}

// ── Premium 24-Acre block ────────────────────────────────────
function PremiumBlock({ inView }) {
  const p = PREMIUM_PROPERTY;
  const msg = encodeURIComponent(`Hello CHIL Investment, I am interested in the Premium 24 Acres in ${p.location} at ${p.priceLabel} per acre. Please send more details.`);
  return (
    <motion.div initial={{ opacity:0, y:60 }} animate={inView ? { opacity:1, y:0 } : {}}
      transition={{ duration:0.9, ease:[0.16,1,0.3,1] }}
      style={{ gridColumn:'1 / -1', position:'relative', borderRadius:'var(--radius-xl)', overflow:'hidden',
        background:'linear-gradient(135deg, #0D1A0D 0%, #0A0A14 50%, #1A0D0D 100%)',
        border:'1px solid rgba(212,175,55,0.25)', padding:'0' }}>
      {/* Gold top stripe */}
      <div style={{ height:3, background:'linear-gradient(90deg, transparent, var(--gold), transparent)'}}/>
      <div style={{ padding:'48px 52px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:48, alignItems:'center' }}>
          {/* Left */}
          <div>
            <div style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'5px 14px', borderRadius:99,
              background:'rgba(212,175,55,0.12)', border:'1px solid rgba(212,175,55,0.35)',
              marginBottom:20 }}>
              <RiVipCrownLine size={13} color="var(--gold)"/>
              <span style={{ fontSize:10, fontWeight:700, letterSpacing:'0.18em', textTransform:'uppercase', color:'var(--gold)' }}>Exclusive Opportunity</span>
            </div>
            <h3 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(26px,3.5vw,42px)', fontWeight:700,
              marginBottom:12, lineHeight:1.1 }}>
              24 Acres of Land
            </h3>
            <div style={{ display:'flex', alignItems:'center', gap:6, color:'var(--white-soft)', fontSize:14, marginBottom:20 }}>
              <RiMapPin2Line size={14} color="var(--gold)"/>{p.location}
            </div>
            <p style={{ fontSize:15, color:'var(--white-soft)', lineHeight:1.8, marginBottom:28, maxWidth:480 }}>
              {p.description}
            </p>
            {/* Suitable for */}
            <div style={{ marginBottom:32 }}>
              <div style={{ fontSize:11, fontWeight:700, letterSpacing:'0.12em', textTransform:'uppercase',
                color:'var(--gold)', marginBottom:12 }}>Suitable For</div>
              <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
                {p.suitableFor.map(s => (
                  <div key={s} style={{ display:'flex', alignItems:'center', gap:6, padding:'7px 14px',
                    borderRadius:99, background:'rgba(255,255,255,0.05)',
                    border:'1px solid rgba(255,255,255,0.1)', fontSize:12, color:'var(--white)' }}>
                    <RiBuilding2Line size={12} color="var(--gold)"/>{s}
                  </div>
                ))}
              </div>
            </div>
            {/* CTAs */}
            <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
              <a href="tel:+2348156309666" className="btn btn-primary" style={{ gap:6 }}>
                <RiPhoneLine size={14}/> Book Inspection
              </a>
              <a href={`https://wa.me/2348156309666?text=${msg}`} target="_blank" rel="noreferrer"
                className="btn btn-secondary" style={{ gap:6 }}>
                <RiWhatsappLine size={14}/> Contact Sales
              </a>
              <a href="tel:+2348156309666" style={{ display:'flex', alignItems:'center', gap:6,
                padding:'13px 24px', borderRadius:'var(--radius)', background:'rgba(212,175,55,0.08)',
                border:'1px solid rgba(212,175,55,0.25)', color:'var(--gold)', fontSize:14, fontWeight:600,
                textDecoration:'none' }}>
                Request Analysis
              </a>
            </div>
          </div>
          {/* Right — stats */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
            {[
              ['🏞️','Total Land','24 Acres'],
              ['📐','Acre Size','4,000 SQM'],
              ['💰','Price / Acre',p.priceLabel],
              ['💎','Total Value','₦360,000,000'],
              ['📜','Documentation',p.doc],
              ['⚡','Status','Premium Inv.'],
            ].map(([icon, label, val]) => (
              <div key={label} style={{ padding:'20px', borderRadius:'var(--radius-lg)',
                background:'rgba(212,175,55,0.05)', border:'1px solid rgba(212,175,55,0.15)',
                transition:'all 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.background='rgba(212,175,55,0.1)'; e.currentTarget.style.borderColor='rgba(212,175,55,0.3)'; }}
                onMouseLeave={e => { e.currentTarget.style.background='rgba(212,175,55,0.05)'; e.currentTarget.style.borderColor='rgba(212,175,55,0.15)'; }}>
                <div style={{ fontSize:22, marginBottom:8 }}>{icon}</div>
                <div style={{ fontSize:10, letterSpacing:'0.1em', textTransform:'uppercase', color:'var(--outline)', marginBottom:4 }}>{label}</div>
                <div style={{ fontFamily:'var(--font-display)', fontSize:15, fontWeight:700, color:'var(--gold)' }}>{val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ── Main export ──────────────────────────────────────────────
export default function Estates() {
  const ref   = useRef();
  const inView = useInView(ref, { once:true, margin:'-80px' });
  const [tab, setTab] = useState('estates'); // estates | farmlands

  return (
    <section id="estates" className="section" style={{ background:'var(--charcoal)', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', top:0, left:0, right:0, height:1, background:'linear-gradient(90deg,transparent,rgba(212,175,55,0.18),transparent)'}}/>
      <div className="container" ref={ref}>
        {/* Header */}
        <motion.div initial={{ opacity:0, y:40 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.8 }} style={{ textAlign:'center', marginBottom:56 }}>
          <div className="eyebrow">CHIL Commonwealth Homes</div>
          <div className="gold-line" style={{ margin:'16px auto 24px' }}/>
          <h2 className="headline-xl">Our Properties</h2>
          <p style={{ maxWidth:520, margin:'16px auto 0', color:'var(--white-soft)', fontSize:15, lineHeight:1.75 }}>
            Fully documented, legally verified, high-yield investment properties across Oyo and Lagos States.
          </p>
        </motion.div>

        {/* Tab switcher */}
        <motion.div initial={{ opacity:0 }} animate={inView ? { opacity:1 } : {}} transition={{ delay:0.2 }}
          style={{ display:'flex', gap:8, justifyContent:'center', marginBottom:52 }}>
          {[['estates','🏘️ Estates'],['farmlands','🌾 Farm Lands']].map(([key,label]) => (
            <button key={key} onClick={() => setTab(key)}
              style={{ padding:'11px 28px', borderRadius:99, fontSize:13, fontWeight:600,
                cursor:'pointer', border:'1px solid',
                borderColor: tab===key ? 'var(--gold)' : 'rgba(255,255,255,0.12)',
                background: tab===key ? 'linear-gradient(135deg,var(--gold),var(--gold-dim))' : 'rgba(255,255,255,0.04)',
                color: tab===key ? '#0A0A0A' : 'var(--white-soft)',
                transition:'all 0.3s var(--ease-inout)' }}>
              {label}
            </button>
          ))}
        </motion.div>

        {/* Cards grid */}
        <AnimatePresence mode="wait">
          {tab === 'estates' && (
            <motion.div key="estates" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
              style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:24 }}>
              {ESTATES.map((e,i) => <EstateCard key={e.id} item={e} index={i} inView={inView}/>)}
            </motion.div>
          )}
          {tab === 'farmlands' && (
            <motion.div key="farmlands" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
              style={{ display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:24, maxWidth:900, margin:'0 auto' }}>
              {FARMLANDS.map((f,i) => <EstateCard key={f.id} item={f} index={i} inView={inView}/>)}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Premium 24-acre block */}
        <div style={{ marginTop:32, display:'grid' }}>
          <PremiumBlock inView={inView}/>
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          #estates .container > div:nth-of-type(3) > div:first-child { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 700px) {
          #estates .container > div:nth-of-type(3) > div:first-child { grid-template-columns: 1fr !important; }
          #estates .container > div:nth-of-type(4) > div > div > div:first-child { grid-template-columns: 1fr !important; }
          #estates .container > div:nth-of-type(4) > div > div { padding: 32px 24px !important; }
        }
      `}</style>
    </section>
  );
}
