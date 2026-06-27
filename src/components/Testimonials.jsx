import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectCoverflow } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';
import { TESTIMONIALS } from '../data';
import { RiStarFill } from 'react-icons/ri';

const AVATAR_COLORS = ['#1B5E3A','#5C3A1E','#1A3A5C','#5C1A3A','#3A5C1A','#3A1A5C'];

export default function Testimonials() {
  const ref = useRef();
  const inView = useInView(ref, { once:true, margin:'-80px' });

  return (
    <section id="testimonials" className="section" style={{ background:'var(--charcoal)', position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', top:0, left:0, right:0, height:1, background:'linear-gradient(90deg, transparent, rgba(212,175,55,0.15), transparent)'}}/>
      <div style={{ position:'absolute', bottom:0, left:0, right:0, height:1, background:'linear-gradient(90deg, transparent, rgba(212,175,55,0.15), transparent)'}}/>
      <div className="container" ref={ref}>
        <motion.div initial={{ opacity:0, y:40 }} animate={inView ? { opacity:1, y:0 } : {}}
          style={{ textAlign:'center', marginBottom:64 }}>
          <div className="eyebrow">Investor Stories</div>
          <div className="gold-line" style={{ margin:'16px auto 24px' }}/>
          <h2 className="headline-xl">What Our Investors Say</h2>
          <p style={{ maxWidth:480, margin:'16px auto 0', color:'var(--white-soft)', fontSize:15, lineHeight:1.7 }}>
            Over 500 investors across Nigeria and the diaspora trust CHIL for their real estate portfolio.
          </p>
        </motion.div>

        <motion.div initial={{ opacity:0 }} animate={inView ? { opacity:1 } : {}} transition={{ delay:0.3 }}>
          <Swiper
            modules={[Autoplay, Pagination, EffectCoverflow]}
            effect="coverflow"
            coverflowEffect={{ rotate:25, stretch:0, depth:100, modifier:1, slideShadows:false }}
            centeredSlides
            slidesPerView={1.3}
            spaceBetween={24}
            loop
            autoplay={{ delay:4000, disableOnInteraction:false }}
            pagination={{ clickable:true }}
            breakpoints={{ 768:{ slidesPerView:2.2 }, 1100:{ slidesPerView:3 } }}
            style={{ paddingBottom:48 }}>
            {TESTIMONIALS.map((t, i) => (
              <SwiperSlide key={t.id}>
                <div style={{ padding:'36px 32px', borderRadius:'var(--radius-xl)',
                  background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.07)',
                  backdropFilter:'blur(16px)', height:'100%', display:'flex', flexDirection:'column' }}>
                  {/* Stars */}
                  <div style={{ display:'flex', gap:3, marginBottom:20 }}>
                    {Array(5).fill(0).map((_,j) => <RiStarFill key={j} size={14} color="var(--gold)"/>)}
                  </div>

                  {/* Quote */}
                  <div style={{ fontSize:40, fontFamily:'var(--font-display)', color:'var(--gold)', lineHeight:1, marginBottom:8, opacity:0.4 }}>"</div>
                  <p style={{ fontSize:14, color:'var(--white-soft)', lineHeight:1.8, flex:1, marginBottom:28, fontStyle:'italic' }}>
                    {t.text}
                  </p>

                  {/* Author */}
                  <div style={{ display:'flex', alignItems:'center', gap:14, paddingTop:20,
                    borderTop:'1px solid rgba(255,255,255,0.07)' }}>
                    <div style={{ width:48, height:48, borderRadius:'50%', flexShrink:0,
                      background:AVATAR_COLORS[i % AVATAR_COLORS.length],
                      display:'flex', alignItems:'center', justifyContent:'center',
                      fontFamily:'var(--font-display)', fontSize:18, fontWeight:700, color:'var(--gold)',
                      border:'2px solid rgba(212,175,55,0.3)' }}>
                      {t.initials}
                    </div>
                    <div>
                      <div style={{ fontWeight:600, fontSize:14, color:'var(--white)', marginBottom:2 }}>{t.name}</div>
                      <div style={{ fontSize:11, color:'var(--outline)', letterSpacing:'0.05em' }}>{t.role}</div>
                    </div>
                    {/* Verified badge */}
                    <div style={{ marginLeft:'auto', background:'rgba(74,222,128,0.1)', border:'1px solid rgba(74,222,128,0.3)',
                      borderRadius:99, padding:'3px 10px', fontSize:9, fontWeight:700,
                      letterSpacing:'0.1em', textTransform:'uppercase', color:'#4ADE80' }}>✓ Verified</div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>

      <style>{`
        .swiper-pagination-bullet { background: var(--outline) !important; opacity: 1 !important; width: 6px !important; height: 6px !important; }
        .swiper-pagination-bullet-active { background: var(--gold) !important; width: 24px !important; border-radius: 3px !important; }
      `}</style>
    </section>
  );
}
