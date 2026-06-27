import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const LOCATIONS = [
  { id:'lagos', name:'Lagos State', x:'18%', y:'75%', estates:4, desc:'Awoyaya, Ibeju-Lekki, Lekki Phase 1', highlight:true },
  { id:'ogun', name:'Ogun State', x:'14%', y:'60%', estates:2, desc:'Sagamu Road, Itori', highlight:true },
  { id:'oyo', name:'Oyo State', x:'22%', y:'45%', estates:2, desc:'Eleyele, Ibadan North', highlight:true },
  { id:'abuja', name:'FCT Abuja', x:'55%', y:'35%', estates:0, desc:'Coming Soon', highlight:false },
  { id:'rivers', name:'Rivers State', x:'60%', y:'75%', estates:0, desc:'Coming Soon', highlight:false },
];

export default function Locations() {
  const ref = useRef();
  const inView = useInView(ref, { once:true, margin:'-80px' });
  const [active, setActive] = useState('lagos');
  const activeLocation = LOCATIONS.find(l => l.id === active);

  return (
    <section id="locations" className="section" style={{ background:'var(--charcoal)', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', top:0, left:0, right:0, height:1, background:'linear-gradient(90deg, transparent, rgba(212,175,55,0.15), transparent)'}}/>
      <div className="container" ref={ref}>
        <motion.div initial={{ opacity:0, y:40 }} animate={inView ? { opacity:1, y:0 } : {}}
          style={{ textAlign:'center', marginBottom:72 }}>
          <div className="eyebrow">Where We Operate</div>
          <div className="gold-line" style={{ margin:'16px auto 24px' }}/>
          <h2 className="headline-xl">Estate Locations</h2>
          <p style={{ maxWidth:480, margin:'16px auto 0', color:'var(--white-soft)', fontSize:15, lineHeight:1.7 }}>
            Strategically positioned in Nigeria's highest-growth real estate corridors.
          </p>
        </motion.div>

        <div style={{ display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:60, alignItems:'center' }}>
          {/* Map */}
          <motion.div initial={{ opacity:0, x:-40 }} animate={inView ? { opacity:1, x:0 } : {}}
            transition={{ delay:0.2 }}
            style={{ position:'relative', borderRadius:'var(--radius-xl)', overflow:'hidden',
              border:'1px solid rgba(212,175,55,0.12)', background:'rgba(255,255,255,0.02)' }}>
            {/* Nigeria SVG outline - simplified */}
            <svg viewBox="0 0 400 400" style={{ width:'100%', display:'block', padding:24 }}>
              {/* Simplified Nigeria shape */}
              <path d="M 60 80 L 80 60 L 140 55 L 200 50 L 260 60 L 310 80 L 340 120 L 350 160 L 340 200 L 320 240 L 310 280 L 280 310 L 250 330 L 220 340 L 180 345 L 140 340 L 110 320 L 80 290 L 60 250 L 50 200 L 45 150 L 60 80 Z"
                fill="rgba(27,94,58,0.08)" stroke="rgba(27,94,58,0.3)" strokeWidth="1.5"/>

              {/* Niger Delta region */}
              <path d="M 200 320 L 220 340 L 240 350 L 260 340 L 270 320 L 250 330 L 230 335 Z"
                fill="rgba(27,94,58,0.15)" stroke="rgba(27,94,58,0.2)" strokeWidth="1"/>

              {/* Grid lines */}
              {[0,1,2,3,4].map(i => (
                <line key={i} x1="0" y1={80*i+40} x2="400" y2={80*i+40} stroke="rgba(255,255,255,0.03)" strokeWidth="1"/>
              ))}
              {[0,1,2,3,4].map(i => (
                <line key={i} x1={80*i+40} y1="0" x2={80*i+40} y2="400" stroke="rgba(255,255,255,0.03)" strokeWidth="1"/>
              ))}

              {/* Location pins */}
              {LOCATIONS.map(loc => {
                const cx = (parseFloat(loc.x) / 100) * 400;
                const cy = (parseFloat(loc.y) / 100) * 400;
                const isActive = active === loc.id;
                return (
                  <g key={loc.id} onClick={() => setActive(loc.id)} style={{ cursor:'pointer' }}>
                    {/* Pulse ring */}
                    {(loc.highlight || isActive) && (
                      <>
                        <circle cx={cx} cy={cy} r={isActive ? 20 : 14} fill="none"
                          stroke={loc.highlight ? 'rgba(212,175,55,0.3)' : 'rgba(100,100,100,0.2)'} strokeWidth="1">
                          <animate attributeName="r" from={isActive ? 14 : 10} to={isActive ? 28 : 18}
                            dur="2s" repeatCount="indefinite"/>
                          <animate attributeName="opacity" from="0.6" to="0" dur="2s" repeatCount="indefinite"/>
                        </circle>
                      </>
                    )}
                    <circle cx={cx} cy={cy} r={isActive ? 10 : 7}
                      fill={isActive ? 'var(--gold)' : loc.highlight ? 'rgba(212,175,55,0.7)' : 'rgba(100,100,100,0.5)'}
                      stroke={isActive ? 'var(--obsidian)' : 'transparent'} strokeWidth="2"/>
                    <text x={cx+14} y={cy+4} fill={isActive ? 'var(--gold)' : loc.highlight ? 'rgba(229,226,225,0.8)' : 'rgba(153,144,124,0.6)'}
                      fontSize="11" fontFamily="Inter, sans-serif" fontWeight={isActive ? '700' : '500'}>
                      {loc.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </motion.div>

          {/* Location details */}
          <motion.div initial={{ opacity:0, x:40 }} animate={inView ? { opacity:1, x:0 } : {}}
            transition={{ delay:0.3 }} style={{ display:'flex', flexDirection:'column', gap:16 }}>
            {LOCATIONS.map((loc, i) => (
              <motion.div key={loc.id}
                initial={{ opacity:0, y:20 }} animate={inView ? { opacity:1, y:0 } : {}}
                transition={{ delay:0.3 + i*0.08 }}
                onClick={() => setActive(loc.id)}
                style={{ padding:'20px 24px', borderRadius:'var(--radius-lg)', cursor:'pointer',
                  background: active === loc.id ? 'rgba(212,175,55,0.08)' : 'rgba(255,255,255,0.03)',
                  border:`1px solid ${active === loc.id ? 'rgba(212,175,55,0.3)' : 'rgba(255,255,255,0.06)'}`,
                  transition:'all 0.3s' }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: active===loc.id ? 10 : 0 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                    <div style={{ width:8, height:8, borderRadius:'50%',
                      background: active===loc.id ? 'var(--gold)' : loc.highlight ? 'rgba(212,175,55,0.5)' : 'rgba(100,100,100,0.4)' }}/>
                    <span style={{ fontFamily:'var(--font-display)', fontSize:16, fontWeight:600,
                      color: active===loc.id ? 'var(--gold)' : 'var(--white)' }}>{loc.name}</span>
                  </div>
                  {loc.estates > 0 && (
                    <div style={{ padding:'3px 10px', borderRadius:99, fontSize:10, fontWeight:700,
                      background:'rgba(212,175,55,0.15)', color:'var(--gold)', border:'1px solid rgba(212,175,55,0.25)' }}>
                      {loc.estates} Estates
                    </div>
                  )}
                </div>
                {active === loc.id && (
                  <motion.p initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:'auto' }}
                    style={{ fontSize:13, color:'var(--white-soft)', paddingLeft:18 }}>{loc.desc}</motion.p>
                )}
              </motion.div>
            ))}

            <a href="tel:+2348156309666" className="btn btn-primary" style={{ justifyContent:'center', marginTop:8 }}>
              View {activeLocation?.name} Properties
            </a>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #locations .container > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
