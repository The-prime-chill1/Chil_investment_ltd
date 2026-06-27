import { motion } from 'framer-motion';
import { RiArrowUpLine, RiFacebookLine, RiInstagramLine, RiTwitterXLine, RiWhatsappLine, RiYoutubeLine } from 'react-icons/ri';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top:0, behavior:'smooth' });

  return (
    <footer style={{ background:'#050505', borderTop:'1px solid rgba(212,175,55,0.12)', paddingTop:80 }}>
      <div className="container">
        <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr', gap:60, marginBottom:64 }}>
          {/* Brand */}
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:20 }}>
              <img src="/logo.jpeg" alt="CHIL" style={{ width:52, height:52, borderRadius:'50%', objectFit:'cover', border:'2px solid rgba(212,175,55,0.4)' }}/>
              <div>
                <div style={{ fontFamily:'var(--font-display)', fontSize:22, fontWeight:700, color:'var(--gold)' }}>CHIL Investment Ltd</div>
                <div style={{ fontSize:10, letterSpacing:'0.15em', textTransform:'uppercase', color:'var(--outline)' }}>Smart Investment. Great ROI.</div>
              </div>
            </div>
            <p style={{ fontSize:13, color:'var(--white-soft)', lineHeight:1.8, maxWidth:300, marginBottom:24 }}>
              Nigeria's premier real estate investment company, delivering premium documented land investments across Lagos, Ogun, and Oyo States since 2016.
            </p>
            <div style={{ display:'flex', gap:12 }}>
              {[
                [RiFacebookLine, 'https://facebook.com'],
                [RiInstagramLine, 'https://instagram.com'],
                [RiTwitterXLine, 'https://twitter.com'],
                [RiWhatsappLine, 'https://wa.me/2348156309666'],
                [RiYoutubeLine, 'https://youtube.com'],
              ].map(([Icon, href], i) => (
                <a key={i} href={href} target="_blank" rel="noreferrer"
                  style={{ width:38, height:38, borderRadius:6, display:'flex', alignItems:'center', justifyContent:'center',
                    background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.08)',
                    color:'var(--white-soft)', textDecoration:'none', transition:'all 0.3s' }}
                  onMouseEnter={e => { e.currentTarget.style.background='rgba(212,175,55,0.15)'; e.currentTarget.style.color='var(--gold)'; e.currentTarget.style.borderColor='rgba(212,175,55,0.3)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,0.05)'; e.currentTarget.style.color='var(--white-soft)'; e.currentTarget.style.borderColor='rgba(255,255,255,0.08)'; }}>
                  <Icon size={16}/>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          {[
            ['Quick Links', ['Home','About Us','Services','Estates','Calculator','Contact']],
            ['Services', ['Residential Lands','Commercial Lands','Land Banking','Property Development','Agricultural Inv.','Consultation']],
            ['Contact', ['chilinvestmentltd@gmail.com','+234 815 630 9666','+234 806 470 2277','+234 905 477 7770','Awoyaya, Lagos','Eleyele, Ibadan']],
          ].map(([title, items]) => (
            <div key={title}>
              <h4 style={{ fontFamily:'var(--font-display)', fontSize:15, fontWeight:600, color:'var(--gold)', marginBottom:20, paddingBottom:12, borderBottom:'1px solid rgba(212,175,55,0.15)' }}>{title}</h4>
              <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:10 }}>
                {items.map(item => (
                  <li key={item}>
                    <span style={{ fontSize:13, color:'var(--white-soft)', cursor:'default', transition:'color 0.2s', lineHeight:1.5 }}
                      onMouseEnter={e => e.target.style.color='var(--gold)'}
                      onMouseLeave={e => e.target.style.color='var(--white-soft)'}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div style={{ padding:'32px 40px', borderRadius:'var(--radius-lg)', marginBottom:48,
          background:'rgba(212,175,55,0.05)', border:'1px solid rgba(212,175,55,0.12)',
          display:'flex', justifyContent:'space-between', alignItems:'center', gap:32, flexWrap:'wrap' }}>
          <div>
            <h4 style={{ fontFamily:'var(--font-display)', fontSize:18, fontWeight:600, marginBottom:4 }}>Stay Updated</h4>
            <p style={{ fontSize:13, color:'var(--white-soft)' }}>Get early access to new estate launches and investment opportunities.</p>
          </div>
          <div style={{ display:'flex', gap:12, flex:1, maxWidth:420 }}>
            <input type="email" placeholder="Your email address"
              style={{ flex:1, padding:'12px 16px', borderRadius:'var(--radius)',
                background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.12)',
                color:'var(--white)', fontSize:13, fontFamily:'var(--font-body)', outline:'none' }}/>
            <button className="btn btn-primary" style={{ whiteSpace:'nowrap', padding:'12px 24px', fontSize:13 }}>
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'24px 0',
          borderTop:'1px solid rgba(255,255,255,0.06)', flexWrap:'wrap', gap:16 }}>
          <div style={{ fontSize:12, color:'var(--outline)' }}>
            © {new Date().getFullYear()} CHIL Investment Ltd. All rights reserved. RC: 1234567
          </div>
          <div style={{ display:'flex', gap:24 }}>
            {['Privacy Policy','Terms of Use','Investment Disclaimer'].map(l => (
              <span key={l} style={{ fontSize:12, color:'var(--outline)', cursor:'pointer', transition:'color 0.2s' }}
                onMouseEnter={e => e.target.style.color='var(--gold)'}
                onMouseLeave={e => e.target.style.color='var(--outline)'}>{l}</span>
            ))}
          </div>
          <motion.button onClick={scrollTop} whileHover={{ scale:1.1, y:-2 }} whileTap={{ scale:0.95 }}
            style={{ width:40, height:40, borderRadius:6, display:'flex', alignItems:'center', justifyContent:'center',
              background:'rgba(212,175,55,0.15)', border:'1px solid rgba(212,175,55,0.3)',
              color:'var(--gold)', cursor:'pointer' }}>
            <RiArrowUpLine size={18}/>
          </motion.button>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          footer .container > div:first-child { grid-template-columns: 1fr 1fr !important; gap: 40px !important; }
        }
        @media (max-width: 520px) {
          footer .container > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
