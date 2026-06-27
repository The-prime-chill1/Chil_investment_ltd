import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { CALCULATOR_PROPERTIES } from '../data';
import { RiCalculatorLine, RiMapPin2Line, RiWhatsappLine, RiArrowDownSLine } from 'react-icons/ri';

const fmt = (n) => '₦' + Math.round(n).toLocaleString('en-NG');

// Appreciation rates per property type
const APPRECIATION = {
  oluyole:   0.40,
  porch:     0.38,
  royal:     0.50,
  victory:   0.52,
  alaseyori: 0.42,
  ibugbe:    0.45,
  alubarika: 0.35,
  omititun:  0.33,
  premium:   0.60,
};

export default function Calculator() {
  const ref    = useRef();
  const inView = useInView(ref, { once:true, margin:'-80px' });

  const [selectedId, setSelectedId] = useState('oluyole');
  const [qty, setQty]               = useState(1);
  const [dropOpen, setDropOpen]     = useState(false);

  const prop     = CALCULATOR_PROPERTIES.find(p => p.id === selectedId);
  const appRate  = APPRECIATION[selectedId] || 0.40;
  const total    = prop.price * qty;
  const val3yr   = total * (1 + appRate);
  const profit   = val3yr - total;
  const roiPct   = (appRate * 100).toFixed(0);

  const waMsg = encodeURIComponent(
    `Hello CHIL Investment,\n\nI am interested in purchasing:\n• Property: ${prop.name}\n• Location: ${prop.location}\n• Quantity: ${qty} ${prop.unit}${qty > 1 ? 's' : ''}\n• Total Cost: ${fmt(total)}\n\nPlease send me more details and payment plans.`
  );

  return (
    <section id="calculator" className="section"
      style={{ background:'var(--obsidian)', position:'relative', overflow:'hidden' }}>
      {/* Ambient glow */}
      <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)',
        width:800, height:800, background:'radial-gradient(circle, rgba(212,175,55,0.04) 0%, transparent 60%)', pointerEvents:'none' }}/>

      <div className="container" ref={ref}>
        {/* Header */}
        <motion.div initial={{ opacity:0, y:40 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.8 }} style={{ textAlign:'center', marginBottom:64 }}>
          <div className="eyebrow">Plan Your Investment</div>
          <div className="gold-line" style={{ margin:'16px auto 24px' }}/>
          <h2 className="headline-xl">Investment Calculator</h2>
          <p style={{ maxWidth:500, margin:'16px auto 0', color:'var(--white-soft)', fontSize:15, lineHeight:1.75 }}>
            Select any property, choose your quantity, and instantly see your total cost and projected returns.
          </p>
        </motion.div>

        <motion.div initial={{ opacity:0, y:50 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ delay:0.2, duration:0.9, ease:[0.16,1,0.3,1] }}
          style={{ maxWidth:1000, margin:'0 auto' }}>

          <div className="calc-grid">
            {/* ── LEFT — selector + qty ── */}
            <div style={{ display:'flex', flexDirection:'column', gap:28 }}>
              <div>
                <div style={{ fontSize:11, fontWeight:700, letterSpacing:'0.14em',
                  textTransform:'uppercase', color:'var(--white-soft)', marginBottom:10 }}>
                  <RiCalculatorLine style={{ verticalAlign:'middle', marginRight:6 }}/>
                  Select Property
                </div>

                {/* Custom dropdown */}
                <div style={{ position:'relative' }}>
                  <button onClick={() => setDropOpen(!dropOpen)}
                    style={{ width:'100%', padding:'14px 16px', borderRadius:'var(--radius)',
                      background:'rgba(255,255,255,0.05)', border:`1px solid ${dropOpen ? 'var(--gold)' : 'rgba(255,255,255,0.12)'}`,
                      color:'var(--white)', fontSize:14, fontFamily:'var(--font-body)',
                      cursor:'pointer', display:'flex', justifyContent:'space-between', alignItems:'center',
                      transition:'border-color 0.3s', boxShadow: dropOpen ? '0 0 0 3px rgba(212,175,55,0.1)' : 'none' }}>
                    <div style={{ textAlign:'left' }}>
                      <div style={{ fontWeight:600 }}>{prop.name}</div>
                      <div style={{ fontSize:11, color:'var(--outline)', marginTop:2 }}>
                        <RiMapPin2Line size={10} style={{ verticalAlign:'middle', marginRight:3 }}/>{prop.location}
                      </div>
                    </div>
                    <motion.div animate={{ rotate: dropOpen ? 180 : 0 }} transition={{ duration:0.25 }}>
                      <RiArrowDownSLine size={18} color="var(--gold)"/>
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {dropOpen && (
                      <motion.div initial={{ opacity:0, y:-8, scaleY:0.92 }}
                        animate={{ opacity:1, y:0, scaleY:1 }} exit={{ opacity:0, y:-8, scaleY:0.92 }}
                        transition={{ duration:0.22 }}
                        style={{ position:'absolute', top:'calc(100% + 6px)', left:0, right:0, zIndex:100,
                          borderRadius:'var(--radius-lg)', background:'#1C1C1C',
                          border:'1px solid rgba(212,175,55,0.2)', overflow:'hidden',
                          boxShadow:'0 24px 48px rgba(0,0,0,0.7)', maxHeight:360, overflowY:'auto' }}>
                        {CALCULATOR_PROPERTIES.map((p, idx) => (
                          <button key={p.id} onClick={() => { setSelectedId(p.id); setDropOpen(false); setQty(1); }}
                            style={{ width:'100%', padding:'13px 16px', background: p.id===selectedId ? 'rgba(212,175,55,0.1)' : 'transparent',
                              border:'none', borderBottom: idx < CALCULATOR_PROPERTIES.length-1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                              cursor:'pointer', textAlign:'left', display:'flex', justifyContent:'space-between',
                              alignItems:'center', transition:'background 0.2s' }}
                            onMouseEnter={e => { if(p.id!==selectedId) e.currentTarget.style.background='rgba(255,255,255,0.04)'; }}
                            onMouseLeave={e => { if(p.id!==selectedId) e.currentTarget.style.background='transparent'; }}>
                            <div>
                              <div style={{ fontSize:13, fontWeight:600,
                                color: p.id===selectedId ? 'var(--gold)' : 'var(--white)' }}>{p.name}</div>
                              <div style={{ fontSize:11, color:'var(--outline)', marginTop:2 }}>
                                <RiMapPin2Line size={10} style={{ verticalAlign:'middle', marginRight:3 }}/>{p.location}
                              </div>
                            </div>
                            <div style={{ textAlign:'right', flexShrink:0, marginLeft:12 }}>
                              <div style={{ fontSize:13, fontWeight:700, color:'var(--gold)' }}>{fmt(p.price)}</div>
                              <div style={{ fontSize:10, color:'var(--outline)' }}>per {p.unit.toLowerCase()}</div>
                            </div>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Selected property info card */}
              <motion.div key={selectedId} initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}
                transition={{ duration:0.35 }}
                style={{ padding:'22px', borderRadius:'var(--radius-lg)',
                  background:'rgba(212,175,55,0.06)', border:'1px solid rgba(212,175,55,0.18)' }}>
                <div style={{ fontSize:11, fontWeight:700, letterSpacing:'0.12em',
                  textTransform:'uppercase', color:'var(--gold)', marginBottom:14 }}>Property Details</div>
                {[
                  ['Property', prop.name],
                  ['Location', prop.location],
                  ['Price / '+prop.unit, fmt(prop.price)],
                  prop.size ? ['Land Size', prop.size+' per '+prop.unit.toLowerCase()] : null,
                  ['Est. ROI (3yr)', '+'+roiPct+'% appreciation'],
                ].filter(Boolean).map(([label,val]) => (
                  <div key={label} style={{ display:'flex', justifyContent:'space-between',
                    padding:'9px 0', borderBottom:'1px solid rgba(255,255,255,0.05)',
                    fontSize:13 }}>
                    <span style={{ color:'var(--outline)' }}>{label}</span>
                    <span style={{ fontWeight:600, color:'var(--white)' }}>{val}</span>
                  </div>
                ))}
              </motion.div>

              {/* Quantity */}
              <div>
                <div style={{ fontSize:11, fontWeight:700, letterSpacing:'0.14em',
                  textTransform:'uppercase', color:'var(--white-soft)', marginBottom:12 }}>
                  Quantity ({prop.unit}s)
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:0,
                  background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.12)',
                  borderRadius:'var(--radius)', overflow:'hidden' }}>
                  {[-1, null, 1].map((delta, i) => delta === null ? (
                    <div key="val" style={{ flex:1, textAlign:'center', fontFamily:'var(--font-display)',
                      fontSize:28, fontWeight:700, color:'var(--gold)', padding:'14px 0', userSelect:'none' }}>
                      {qty}
                    </div>
                  ) : (
                    <button key={delta} onClick={() => setQty(q => Math.max(1, Math.min(24, q + delta)))}
                      style={{ width:56, padding:'14px 0', background:'rgba(255,255,255,0.04)',
                        border:'none', borderLeft: delta===1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                        borderRight: delta===-1 ? '1px solid rgba(255,255,255,0.08)' : 'none',
                        color:'var(--gold)', fontSize:22, cursor:'pointer', transition:'background 0.2s',
                        fontWeight:300 }}
                      onMouseEnter={e => e.currentTarget.style.background='rgba(212,175,55,0.1)'}
                      onMouseLeave={e => e.currentTarget.style.background='rgba(255,255,255,0.04)'}>
                      {delta === -1 ? '−' : '+'}
                    </button>
                  ))}
                </div>
                <div style={{ fontSize:11, color:'var(--outline)', marginTop:8, textAlign:'center' }}>
                  Max 24 {prop.unit.toLowerCase()}s per transaction
                </div>
              </div>
            </div>

            {/* ── RIGHT — results ── */}
            <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
              <div style={{ fontSize:11, fontWeight:700, letterSpacing:'0.14em',
                textTransform:'uppercase', color:'var(--white-soft)', marginBottom:4 }}>
                Your Investment Summary
              </div>

              {/* Main total */}
              <motion.div key={`total-${total}`} initial={{ opacity:0, scale:0.97 }} animate={{ opacity:1, scale:1 }}
                transition={{ duration:0.3 }}
                style={{ padding:'28px 24px', borderRadius:'var(--radius-lg)',
                  background:'linear-gradient(135deg, rgba(212,175,55,0.1) 0%, rgba(212,175,55,0.04) 100%)',
                  border:'1px solid rgba(212,175,55,0.28)', textAlign:'center' }}>
                <div style={{ fontSize:11, letterSpacing:'0.12em', textTransform:'uppercase',
                  color:'var(--outline)', marginBottom:8 }}>Total Investment Cost</div>
                <div style={{ fontFamily:'var(--font-display)', fontSize:'clamp(28px,4vw,44px)',
                  fontWeight:700, color:'var(--gold)', lineHeight:1 }}>{fmt(total)}</div>
                <div style={{ fontSize:13, color:'var(--white-soft)', marginTop:8 }}>
                  {qty} {prop.unit}{qty>1?'s':''} × {fmt(prop.price)}
                </div>
              </motion.div>

              {/* Breakdown cards */}
              {[
                { label:'Price per '+prop.unit, value:fmt(prop.price), sub:'current market rate', highlight:false },
                { label:'Quantity Selected',    value:`${qty} ${prop.unit}${qty>1?'s':''}`, sub:prop.location, highlight:false },
                { label:'Total Purchase Cost',  value:fmt(total), sub:'full investment amount', highlight:true },
                { label:'Est. Value (3 years)', value:fmt(val3yr), sub:`~${roiPct}% appreciation`, highlight:false, info:true },
                { label:'Projected Profit',     value:fmt(profit), sub:'estimated return', highlight:true, positive:true },
              ].map(({ label, value, sub, highlight, positive, info }) => (
                <motion.div key={label+value} initial={{ opacity:0, x:10 }} animate={{ opacity:1, x:0 }}
                  transition={{ duration:0.3 }}
                  style={{ padding:'14px 18px', borderRadius:'var(--radius)',
                    background: highlight ? 'rgba(212,175,55,0.07)' : 'rgba(255,255,255,0.03)',
                    border:`1px solid ${highlight ? 'rgba(212,175,55,0.22)' : 'rgba(255,255,255,0.06)'}`,
                    display:'flex', justifyContent:'space-between', alignItems:'center', gap:12 }}>
                  <div>
                    <div style={{ fontSize:12, color:'var(--white-soft)' }}>{label}</div>
                    <div style={{ fontSize:10, color: info ? 'var(--gold)' : 'var(--outline)', marginTop:2 }}>{sub}</div>
                  </div>
                  <div style={{ fontFamily:'var(--font-display)', fontSize: highlight ? 18 : 15, fontWeight:700, flexShrink:0,
                    color: positive ? '#4ADE80' : highlight ? 'var(--gold)' : 'var(--white)' }}>
                    {value}
                  </div>
                </motion.div>
              ))}

              {/* Disclaimer */}
              <p style={{ fontSize:11, color:'var(--outline)', lineHeight:1.65, padding:'0 4px' }}>
                * Appreciation projections are based on historical market trends and are not guaranteed. Consult our team for a personalised analysis.
              </p>

              {/* WhatsApp CTA */}
              <a href={`https://wa.me/2348156309666?text=${waMsg}`} target="_blank" rel="noreferrer"
                className="btn btn-primary"
                style={{ justifyContent:'center', padding:'16px', fontSize:15, marginTop:4,
                  background:'linear-gradient(135deg, #25D366, #128C7E)',
                  boxShadow:'0 6px 24px rgba(37,211,102,0.3)' }}>
                <RiWhatsappLine size={18}/> Enquire on WhatsApp
              </a>
              <a href="tel:+2348156309666" className="btn btn-secondary"
                style={{ justifyContent:'center', fontSize:14 }}>
                📞 Speak to an Advisor
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .calc-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 48px;
          padding: 52px;
          border-radius: var(--radius-xl);
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(212,175,55,0.12);
        }
        @media (max-width: 860px) {
          .calc-grid { grid-template-columns: 1fr !important; padding: 32px 24px !important; gap: 32px !important; }
        }
        input[type='range'] { -webkit-appearance:none; appearance:none; height:4px; border-radius:2px; background:rgba(255,255,255,0.1); outline:none; width:100%; }
        input[type='range']::-webkit-slider-thumb { -webkit-appearance:none; width:18px; height:18px; border-radius:50%; background:var(--gold); cursor:pointer; border:2px solid var(--obsidian); box-shadow:0 0 8px rgba(212,175,55,0.4); }
      `}</style>
    </section>
  );
}
