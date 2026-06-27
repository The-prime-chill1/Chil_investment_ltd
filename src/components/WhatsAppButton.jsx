import { motion } from 'framer-motion';
import { RiWhatsappLine } from 'react-icons/ri';

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/2348156309666?text=Hello%2C%20I%20am%20interested%20in%20CHIL%20Investment%20properties."
      target="_blank" rel="noreferrer"
      initial={{ scale:0, opacity:0 }} animate={{ scale:1, opacity:1 }}
      transition={{ delay:2, type:'spring', stiffness:200 }}
      whileHover={{ scale:1.1 }} whileTap={{ scale:0.95 }}
      style={{ position:'fixed', bottom:32, right:32, zIndex:900, width:56, height:56,
        borderRadius:'50%', background:'linear-gradient(135deg, #25D366, #128C7E)',
        display:'flex', alignItems:'center', justifyContent:'center',
        boxShadow:'0 8px 32px rgba(37,211,102,0.4)', textDecoration:'none', color:'white' }}>
      <RiWhatsappLine size={26}/>
      <motion.div
        animate={{ scale:[1,1.4,1], opacity:[0.6,0,0.6] }}
        transition={{ repeat:Infinity, duration:2 }}
        style={{ position:'absolute', inset:-4, borderRadius:'50%',
          border:'2px solid rgba(37,211,102,0.5)', pointerEvents:'none' }}/>
    </motion.a>
  );
}
