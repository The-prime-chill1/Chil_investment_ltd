import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  RiMapPin2Line, RiPhoneLine, RiMailLine,
  RiWhatsappLine, RiSendPlane2Line, RiCheckLine,
  RiErrorWarningLine, RiLoader4Line
} from 'react-icons/ri';

// ── EmailJS config ──────────────────────────────────────────
const EJS_SERVICE  = 'chil_investment_ltd';
const EJS_TEMPLATE = 'template_ng1uh2h';
const EJS_KEY      = import.meta.env.VITE_EMAILJS_KEY || '53pRO7IlSllzqoRwm';

const INTERESTS = [
  'Residential Land',
  'Commercial Land',
  'Land Banking',
  'Agricultural Investment',
  'Property Development',
  'General Enquiry',
];

const OFFICES = [
  {
    label: 'Head Office',
    icon: '🏙️',
    address: 'Suite G14/21, Yomade (Awoyaya) Shopping Complex, Awoyaya, Ibeju-Lekki, Lagos State',
    mapUrl: 'https://maps.google.com/?q=Awoyaya+Shopping+Complex+Ibeju-Lekki+Lagos',
  },
  {
    label: 'Regional Office',
    icon: '🏢',
    address: 'Suite 68, Nigerian Army Shopping Complex Phase II, Mobile Gate Bus Stop, Eleyele, Ibadan, Oyo State',
    mapUrl: 'https://maps.google.com/?q=Nigerian+Army+Shopping+Complex+Eleyele+Ibadan',
  },
];

const CONTACTS = [
  { icon: RiMailLine,  label: 'Email',   val: 'chilinvestmentltd@gmail.com', href: 'mailto:chilinvestmentltd@gmail.com' },
  { icon: RiPhoneLine, label: 'Phone 1', val: '+234 815 630 9666',            href: 'tel:+2348156309666' },
  { icon: RiPhoneLine, label: 'Phone 2', val: '+234 806 470 2277',            href: 'tel:+2348064702277' },
  { icon: RiPhoneLine, label: 'Phone 3', val: '+234 905 477 7770',            href: 'tel:+2349054777770' },
];

// ── tiny reusable input styles ──────────────────────────────
const fieldStyle = {
  width: '100%',
  padding: '14px 16px',
  borderRadius: 'var(--radius)',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.1)',
  color: 'var(--white)',
  fontSize: 14,
  fontFamily: 'var(--font-body)',
  outline: 'none',
  transition: 'border-color 0.3s, box-shadow 0.3s',
  boxSizing: 'border-box',
};

function Field({ label, children }) {
  return (
    <div>
      <label style={{ display:'block', fontSize:11, fontWeight:600,
        letterSpacing:'0.12em', textTransform:'uppercase',
        color:'var(--white-soft)', marginBottom:8 }}>
        {label}
      </label>
      {children}
    </div>
  );
}

// ── main component ──────────────────────────────────────────
export default function Contact() {
  const ref    = useRef();
  const formRef = useRef();
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const [form, setForm]       = useState({ name:'', phone:'', email:'', interest: INTERESTS[0], message:'' });
  const [status, setStatus]   = useState('idle'); // idle | sending | success | error
  const [errMsg, setErrMsg]   = useState('');

  const set = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.value }));

  const handleFocus = (e) => {
    e.target.style.borderColor  = 'var(--gold)';
    e.target.style.boxShadow    = '0 0 0 3px rgba(212,175,55,0.1)';
  };
  const handleBlur  = (e) => {
    e.target.style.borderColor  = 'rgba(255,255,255,0.1)';
    e.target.style.boxShadow    = 'none';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrMsg('');

    // ✅ Get current date/time
    const now = new Date();
    const dateTime = now.toLocaleString('en-NG', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Africa/Lagos'
    });

    // ✅ FIXED: Use EXACT variable names that match your template
    const templateParams = {
      name: form.name,        // ✅ Matches {{name}} in template
      phone: form.phone,      // ✅ Matches {{phone}} in template
      email: form.email,      // ✅ Matches {{email}} in template
      title: form.interest,   // ✅ Matches {{title}} in template
      message: form.message,  // ✅ Matches {{message}} in template
      time: dateTime,         // ✅ Matches {{time}} in template
    };

    console.log('📤 Sending:', templateParams); // Debug

    try {
      await emailjs.send(EJS_SERVICE, EJS_TEMPLATE, templateParams, EJS_KEY);
      setStatus('success');
      setForm({ name:'', phone:'', email:'', interest: INTERESTS[0], message:'' });
    } catch (err) {
      console.error('EmailJS error:', err);
      setErrMsg('Something went wrong. Please call us directly or try again.');
      setStatus('error');
    }
  };

  // ... rest of your component (the JSX remains the same) ...

  return (
    <section id="contact" className="section"
      style={{ background:'var(--obsidian)', position:'relative', overflow:'hidden' }}>

      {/* top rule */}
      <div style={{ position:'absolute', top:0, left:0, right:0, height:1,
        background:'linear-gradient(90deg, transparent, rgba(212,175,55,0.22), transparent)' }}/>

      {/* ambient glow */}
      <div style={{ position:'absolute', bottom:-200, right:-200, width:700, height:700,
        background:'radial-gradient(circle, rgba(212,175,55,0.04) 0%, transparent 65%)', pointerEvents:'none' }}/>

      <div className="container" ref={ref}>

        {/* ── section header ── */}
        <motion.div initial={{ opacity:0, y:40 }} animate={inView ? { opacity:1, y:0 } : {}}
          transition={{ duration:0.8 }} style={{ textAlign:'center', marginBottom:72 }}>
          <div className="eyebrow">Get In Touch</div>
          <div className="gold-line" style={{ margin:'16px auto 24px' }}/>
          <h2 className="headline-xl">Begin Your Investment Journey</h2>
          <p style={{ maxWidth:480, margin:'16px auto 0', color:'var(--white-soft)', fontSize:15, lineHeight:1.75 }}>
            Our team of investment advisors is ready to guide you from enquiry to allocation.
          </p>
        </motion.div>

        <div className="contact-grid">

          {/* ── LEFT — info panel ── */}
          <motion.div initial={{ opacity:0, x:-40 }} animate={inView ? { opacity:1, x:0 } : {}}
            transition={{ delay:0.2, duration:0.8 }}>

            {/* Offices */}
            <h3 style={{ fontFamily:'var(--font-display)', fontSize:18, fontWeight:600,
              marginBottom:20, color:'var(--gold)' }}>Our Offices</h3>
            {OFFICES.map((o) => (
              <div key={o.label}
                style={{ padding:'22px 24px', borderRadius:'var(--radius-lg)', marginBottom:14,
                  background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)',
                  transition:'border-color 0.3s, background 0.3s', cursor:'default' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(212,175,55,0.3)'; e.currentTarget.style.background='rgba(212,175,55,0.04)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(255,255,255,0.07)'; e.currentTarget.style.background='rgba(255,255,255,0.03)'; }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:10 }}>
                  <span style={{ fontSize:16 }}>{o.icon}</span>
                  <span style={{ fontSize:11, fontWeight:700, letterSpacing:'0.15em',
                    textTransform:'uppercase', color:'var(--gold)' }}>{o.label}</span>
                </div>
                <div style={{ display:'flex', gap:10, alignItems:'flex-start', marginBottom:12 }}>
                  <RiMapPin2Line size={15} color="var(--gold)" style={{ flexShrink:0, marginTop:2 }}/>
                  <p style={{ fontSize:13, color:'var(--white-soft)', lineHeight:1.75, margin:0 }}>{o.address}</p>
                </div>
                <a href={o.mapUrl} target="_blank" rel="noreferrer"
                  style={{ display:'inline-flex', alignItems:'center', gap:4,
                    fontSize:12, color:'var(--gold)', textDecoration:'none',
                    borderBottom:'1px solid rgba(212,175,55,0.3)', paddingBottom:1 }}>
                  View on Google Maps →
                </a>
              </div>
            ))}

            {/* Direct contact */}
            <div style={{ padding:'24px', borderRadius:'var(--radius-lg)', marginTop:8,
              background:'rgba(212,175,55,0.05)', border:'1px solid rgba(212,175,55,0.14)' }}>
              <h3 style={{ fontFamily:'var(--font-display)', fontSize:16, fontWeight:600,
                marginBottom:18, color:'var(--gold)' }}>Direct Contact</h3>

              {CONTACTS.map(({ icon: Icon, label, val, href }) => (
                <a key={label} href={href}
                  style={{ display:'flex', alignItems:'center', gap:14, padding:'11px 0',
                    borderBottom:'1px solid rgba(255,255,255,0.05)', textDecoration:'none',
                    color:'var(--white)', transition:'color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.color='var(--gold)'}
                  onMouseLeave={e => e.currentTarget.style.color='var(--white)'}>
                  <div style={{ width:32, height:32, borderRadius:6, flexShrink:0,
                    background:'rgba(212,175,55,0.1)', border:'1px solid rgba(212,175,55,0.2)',
                    display:'flex', alignItems:'center', justifyContent:'center', color:'var(--gold)' }}>
                    <Icon size={15}/>
                  </div>
                  <div>
                    <div style={{ fontSize:10, letterSpacing:'0.1em', textTransform:'uppercase',
                      color:'var(--outline)', marginBottom:2 }}>{label}</div>
                    <div style={{ fontSize:13, fontWeight:500 }}>{val}</div>
                  </div>
                </a>
              ))}

              <a href="https://wa.me/2348156309666?text=Hello%2C%20I%20am%20interested%20in%20CHIL%20Investment%20properties."
                target="_blank" rel="noreferrer"
                className="btn btn-primary"
                style={{ width:'100%', justifyContent:'center', marginTop:20, gap:8 }}>
                <RiWhatsappLine size={17}/> Chat on WhatsApp
              </a>
            </div>
          </motion.div>

          {/* ── RIGHT — form ── */}
          <motion.div initial={{ opacity:0, x:40 }} animate={inView ? { opacity:1, x:0 } : {}}
            transition={{ delay:0.3, duration:0.8 }}>
            <div style={{ padding:'48px 44px', borderRadius:'var(--radius-xl)',
              background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.08)' }}>

              <AnimatePresence mode="wait">

                {/* ── SUCCESS STATE ── */}
                {status === 'success' && (
                  <motion.div key="success"
                    initial={{ opacity:0, scale:0.88 }} animate={{ opacity:1, scale:1 }}
                    exit={{ opacity:0 }} transition={{ duration:0.5, ease:[0.16,1,0.3,1] }}
                    style={{ textAlign:'center', padding:'48px 0' }}>
                    <motion.div
                      initial={{ scale:0 }} animate={{ scale:1 }}
                      transition={{ delay:0.15, type:'spring', stiffness:220 }}
                      style={{ width:80, height:80, borderRadius:'50%', margin:'0 auto 28px',
                        background:'linear-gradient(135deg, rgba(74,222,128,0.2), rgba(74,222,128,0.08))',
                        border:'2px solid rgba(74,222,128,0.4)',
                        display:'flex', alignItems:'center', justifyContent:'center' }}>
                      <RiCheckLine size={36} color="#4ADE80"/>
                    </motion.div>
                    <h3 style={{ fontFamily:'var(--font-display)', fontSize:26,
                      fontWeight:700, color:'var(--gold)', marginBottom:14 }}>
                      Message Received!
                    </h3>
                    <p style={{ color:'var(--white-soft)', fontSize:15, lineHeight:1.8, maxWidth:340, margin:'0 auto 32px' }}>
                      Thank you, <strong style={{ color:'var(--white)' }}>{form.name || 'valued investor'}</strong>. Our advisors will reach you within <strong style={{ color:'var(--gold)' }}>24 hours</strong>.
                    </p>
                    <a href="https://wa.me/2348156309666" target="_blank" rel="noreferrer"
                      className="btn btn-secondary" style={{ justifyContent:'center' }}>
                      <RiWhatsappLine size={15}/> Need immediate help?
                    </a>
                    <div style={{ marginTop:16 }}>
                      <button onClick={() => setStatus('idle')}
                        style={{ background:'none', border:'none', color:'var(--outline)',
                          fontSize:12, cursor:'pointer', letterSpacing:'0.05em' }}>
                        Send another message
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* ── FORM STATE ── */}
                {status !== 'success' && (
                  <motion.form key="form" ref={formRef} onSubmit={handleSubmit}
                    initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
                    style={{ display:'flex', flexDirection:'column', gap:22 }}>
                    <div style={{ marginBottom:8 }}>
                      <h3 style={{ fontFamily:'var(--font-display)', fontSize:23,
                        fontWeight:700, color:'var(--gold)', marginBottom:6 }}>
                        Request a Consultation
                      </h3>
                      <p style={{ fontSize:13, color:'var(--outline)' }}>
                        Fill in your details and an advisor will call you back.
                      </p>
                    </div>

                    {/* Name + Phone row */}
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                      <Field label="Full Name">
                        <input type="text" required placeholder="Your full name"
                          value={form.name} onChange={set('name')}
                          style={fieldStyle} onFocus={handleFocus} onBlur={handleBlur}/>
                      </Field>
                      <Field label="Phone Number">
                        <input type="tel" required placeholder="+234 800 000 0000"
                          value={form.phone} onChange={set('phone')}
                          style={fieldStyle} onFocus={handleFocus} onBlur={handleBlur}/>
                      </Field>
                    </div>

                    {/* Email */}
                    <Field label="Email Address">
                      <input type="email" required placeholder="you@example.com"
                        value={form.email} onChange={set('email')}
                        style={fieldStyle} onFocus={handleFocus} onBlur={handleBlur}/>
                    </Field>

                    {/* Interest */}
                    <Field label="Investment Interest">
                      <select value={form.interest} onChange={set('interest')}
                        style={{ ...fieldStyle, background:'rgba(18,18,18,0.95)', cursor:'pointer' }}
                        onFocus={handleFocus} onBlur={handleBlur}>
                        {INTERESTS.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </Field>

                    {/* Message */}
                    <Field label="Message (optional)">
                      <textarea rows={4} placeholder="Tell us about your investment goals or budget…"
                        value={form.message} onChange={set('message')}
                        style={{ ...fieldStyle, resize:'vertical', minHeight:100 }}
                        onFocus={handleFocus} onBlur={handleBlur}/>
                    </Field>

                    {/* Error banner */}
                    <AnimatePresence>
                      {status === 'error' && (
                        <motion.div initial={{ opacity:0, y:-8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
                          style={{ display:'flex', alignItems:'flex-start', gap:10, padding:'14px 16px',
                            borderRadius:'var(--radius)', background:'rgba(220,50,50,0.1)',
                            border:'1px solid rgba(220,50,50,0.3)', color:'#FF8080', fontSize:13 }}>
                          <RiErrorWarningLine size={16} style={{ flexShrink:0, marginTop:1 }}/>
                          <span>{errMsg}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Submit */}
                    <motion.button type="submit" disabled={status === 'sending'}
                      whileHover={status !== 'sending' ? { scale:1.02 } : {}}
                      whileTap={status !== 'sending' ? { scale:0.98 } : {}}
                      className="btn btn-primary"
                      style={{ justifyContent:'center', padding:'16px', fontSize:15,
                        opacity: status === 'sending' ? 0.75 : 1, cursor: status === 'sending' ? 'wait' : 'pointer' }}>
                      {status === 'sending'
                        ? <><RiLoader4Line size={17} style={{ animation:'spin 0.8s linear infinite' }}/> Sending…</>
                        : <><RiSendPlane2Line size={16}/> Send Message</>
                      }
                    </motion.button>

                    <p style={{ fontSize:11, color:'var(--outline)', textAlign:'center', lineHeight:1.6 }}>
                      By submitting, you agree to be contacted by CHIL Investment Ltd regarding your enquiry.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.35fr;
          gap: 60px;
          align-items: start;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (max-width: 960px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
        @media (max-width: 500px) {
          .contact-grid > div:last-child > div { padding: 32px 20px !important; }
          .contact-grid > div:last-child form > div:first-of-type { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}