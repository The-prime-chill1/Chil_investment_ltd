import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { SERVICES } from '../data';

export default function Services() {
  const ref = useRef();
  const inView = useInView(ref, { once:true, margin:'-80px' });

  return (
    <section id="services" className="section" style={{ background:'var(--obsidian)', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)',
        width:800, height:800, background:'radial-gradient(circle, rgba(27,94,58,0.05) 0%, transparent 70%)', pointerEvents:'none' }}/>

      <div className="container" ref={ref}>
        <motion.div initial={{ opacity:0, y:40 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.8 }} style={{ textAlign:'center', marginBottom:72 }}>
          <div className="eyebrow">What We Offer</div>
          <div className="gold-line" style={{ margin:'16px auto 24px' }}/>
          <h2 className="headline-xl">Investment Services</h2>
          <p style={{ maxWidth:520, margin:'16px auto 0', color:'var(--white-soft)', fontSize:15, lineHeight:1.7 }}>
            From land banking to commercial developments, every service is designed to maximize your return and minimize friction.
          </p>
        </motion.div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:20 }}>
          {SERVICES.map((svc, i) => (
            <motion.div key={svc.title}
              initial={{ opacity:0, y:40 }} animate={inView ? { opacity:1, y:0 } : {}}
              transition={{ delay:i*0.07, duration:0.7, ease:[0.16,1,0.3,1] }}
              style={{ padding:'32px 24px', borderRadius:'var(--radius-lg)',
                background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.06)',
                cursor:'default', transition:'all 0.4s var(--ease-inout)', position:'relative', overflow:'hidden' }}
              whileHover={{ y:-6, transition:{ duration:0.3 } }}
              onMouseEnter={e => {
                e.currentTarget.style.background='rgba(212,175,55,0.06)';
                e.currentTarget.style.borderColor='rgba(212,175,55,0.3)';
                e.currentTarget.style.boxShadow='0 20px 60px rgba(0,0,0,0.4), 0 0 30px rgba(212,175,55,0.08)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background='rgba(255,255,255,0.03)';
                e.currentTarget.style.borderColor='rgba(255,255,255,0.06)';
                e.currentTarget.style.boxShadow='none';
              }}>
              {/* Corner accent */}
              <div style={{ position:'absolute', top:0, right:0, width:60, height:60,
                background:'linear-gradient(225deg, rgba(212,175,55,0.1) 0%, transparent 60%)',
                borderBottomLeftRadius:'var(--radius-lg)' }}/>
              <div style={{ fontSize:36, marginBottom:16 }}>{svc.icon}</div>
              <h3 style={{ fontFamily:'var(--font-display)', fontSize:17, fontWeight:600, marginBottom:10, color:'var(--white)' }}>{svc.title}</h3>
              <p style={{ fontSize:13, color:'var(--white-soft)', lineHeight:1.7 }}>{svc.desc}</p>
              {/* Hover line */}
              <div style={{ position:'absolute', bottom:0, left:0, right:0, height:2,
                background:'linear-gradient(90deg, var(--gold), transparent)', transform:'scaleX(0)', transformOrigin:'left',
                transition:'transform 0.4s var(--ease-inout)' }} className="svc-line"/>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) { #services .container > div:last-child { grid-template-columns: repeat(3,1fr) !important; } }
        @media (max-width: 768px) { #services .container > div:last-child { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 480px) { #services .container > div:last-child { grid-template-columns: 1fr !important; } }
        div:hover > .svc-line { transform: scaleX(1) !important; }
      `}</style>
    </section>
  );
}
