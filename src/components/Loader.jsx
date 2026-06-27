import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Loader() {
  const [done, setDone] = useState(false);
  const [pct, setPct]   = useState(0);

  useEffect(() => {
    let frame;
    let val = 0;
    const tick = () => {
      val += Math.random() * 4 + 1;
      if (val >= 100) { val = 100; setPct(100); setTimeout(() => setDone(true), 500); return; }
      setPct(Math.floor(val));
      frame = setTimeout(tick, 30);
    };
    tick();
    return () => clearTimeout(frame);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div key="loader"
          exit={{ opacity:0, scale:1.04 }}
          transition={{ duration:0.7, ease:[0.4,0,0.2,1] }}
          style={{ position:'fixed', inset:0, zIndex:9999, background:'var(--obsidian)',
            display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:32 }}>

          {/* Logo */}
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}
            style={{ display:'flex', alignItems:'center', gap:14 }}>
            <img src="/logo.jpeg" alt="CHIL"
              style={{ width:64, height:64, borderRadius:'50%', objectFit:'cover',
                border:'2px solid rgba(212,175,55,0.5)', boxShadow:'0 0 32px rgba(212,175,55,0.25)' }}/>
            <div>
              <div style={{ fontFamily:'var(--font-display)', fontSize:28, fontWeight:700, color:'var(--gold)', lineHeight:1 }}>CHIL</div>
              <div style={{ fontFamily:'var(--font-display)', fontSize:14, fontWeight:400, color:'var(--white-soft)', letterSpacing:'0.08em' }}>Investment Ltd</div>
            </div>
          </motion.div>

          {/* Progress bar */}
          <div style={{ width:220, height:2, background:'rgba(255,255,255,0.08)', borderRadius:1, overflow:'hidden' }}>
            <motion.div style={{ height:'100%', background:'linear-gradient(90deg, var(--gold-dim), var(--gold))',
              borderRadius:1, width:`${pct}%`, transition:'width 0.1s linear' }}/>
          </div>

          {/* Tagline */}
          <motion.div initial={{ opacity:0 }} animate={{ opacity:0.5 }} transition={{ delay:0.4 }}
            style={{ fontSize:11, letterSpacing:'0.2em', textTransform:'uppercase', color:'var(--outline)' }}>
            Smart Investment. Great ROI.
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
