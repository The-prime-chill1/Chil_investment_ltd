import { useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Float, MeshDistortMaterial, Sphere, Box, Cylinder, Cone } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { motion } from 'framer-motion';
import * as THREE from 'three';
import { RiArrowDownLine } from 'react-icons/ri';

// Luxury villa building
function Villa({ position, scale = 1, color = '#2A4A3A' }) {
  return (
    <group position={position} scale={scale}>
      {/* Main body */}
      <Box args={[3, 2, 2.5]} position={[0, 1, 0]}>
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.1}/>
      </Box>
      {/* Second floor */}
      <Box args={[2.2, 1.2, 2]} position={[0, 2.6, 0]}>
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.1}/>
      </Box>
      {/* Roof */}
      <Cone args={[1.8, 1.2, 4]} position={[0, 3.8, 0]} rotation={[0, Math.PI/4, 0]}>
        <meshStandardMaterial color="#1A1A1A" roughness={0.5}/>
      </Cone>
      {/* Windows - gold glow */}
      {[-0.9, 0.9].map((x, i) => (
        <Box key={i} args={[0.5, 0.6, 0.05]} position={[x, 1.1, 1.28]}>
          <meshStandardMaterial color="#D4AF37" emissive="#D4AF37" emissiveIntensity={0.8} roughness={0}/>
        </Box>
      ))}
      {/* Door */}
      <Box args={[0.6, 1, 0.05]} position={[0, 0.5, 1.28]}>
        <meshStandardMaterial color="#8B6914" roughness={0.4}/>
      </Box>
    </group>
  );
}

// Palm tree
function Palm({ position }) {
  return (
    <group position={position}>
      <Cylinder args={[0.08, 0.12, 4, 8]} position={[0, 2, 0]}>
        <meshStandardMaterial color="#8B6914" roughness={0.8}/>
      </Cylinder>
      {[0,1,2,3,4,5].map(i => {
        const angle = (i / 6) * Math.PI * 2;
        return (
          <Box key={i} args={[1.5, 0.05, 0.3]} position={[Math.cos(angle)*0.8, 4.2, Math.sin(angle)*0.8]}
            rotation={[Math.sin(angle)*0.3, angle, -0.4]}>
            <meshStandardMaterial color="#2D5A27" roughness={0.6}/>
          </Box>
        );
      })}
    </group>
  );
}

// Street light
function StreetLight({ position }) {
  return (
    <group position={position}>
      <Cylinder args={[0.04, 0.06, 3.5, 6]} position={[0, 1.75, 0]}>
        <meshStandardMaterial color="#333" metalness={0.8} roughness={0.2}/>
      </Cylinder>
      <Sphere args={[0.15, 8, 8]} position={[0, 3.6, 0]}>
        <meshStandardMaterial color="#FFE566" emissive="#FFD700" emissiveIntensity={2} roughness={0}/>
      </Sphere>
    </group>
  );
}

// Moving car
function Car({ startX, speed, z }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.x = startX + ((state.clock.elapsedTime * speed) % 40) - 20;
    }
  });
  return (
    <group ref={ref} position={[startX, 0.2, z]}>
      <Box args={[1.2, 0.35, 0.6]} position={[0, 0.18, 0]}>
        <meshStandardMaterial color="#1A1A2E" metalness={0.9} roughness={0.1}/>
      </Box>
      <Box args={[0.8, 0.25, 0.55]} position={[0, 0.45, 0]}>
        <meshStandardMaterial color="#0D0D1A" metalness={0.7} roughness={0.2}/>
      </Box>
      {/* Headlights */}
      <Sphere args={[0.07]} position={[0.62, 0.18, 0.2]}>
        <meshStandardMaterial color="#FFFFFF" emissive="#FFE0A0" emissiveIntensity={3}/>
      </Sphere>
      <Sphere args={[0.07]} position={[0.62, 0.18, -0.2]}>
        <meshStandardMaterial color="#FFFFFF" emissive="#FFE0A0" emissiveIntensity={3}/>
      </Sphere>
    </group>
  );
}

// Fountain
function Fountain({ position }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.5;
  });
  return (
    <group position={position}>
      <Cylinder args={[1.5, 1.6, 0.3, 32]} position={[0, 0.15, 0]}>
        <meshStandardMaterial color="#888" metalness={0.5} roughness={0.3}/>
      </Cylinder>
      <Cylinder args={[0.1, 0.1, 1.2, 8]} position={[0, 0.9, 0]}>
        <meshStandardMaterial color="#666" metalness={0.8}/>
      </Cylinder>
      <group ref={ref}>
        {[0,1,2,3].map(i => {
          const a = (i/4)*Math.PI*2;
          return (
            <Sphere key={i} args={[0.08, 6, 6]} position={[Math.cos(a)*0.3, 1.4, Math.sin(a)*0.3]}>
              <meshStandardMaterial color="#88CCFF" emissive="#4499FF" emissiveIntensity={1.5} transparent opacity={0.8}/>
            </Sphere>
          );
        })}
      </group>
    </group>
  );
}

// Bird
function Bird({ offset }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 0.4 + offset;
    if (ref.current) {
      ref.current.position.x = Math.sin(t) * 12;
      ref.current.position.y = 8 + Math.sin(t * 2) * 0.5;
      ref.current.position.z = Math.cos(t) * 8;
      ref.current.rotation.y = -t + Math.PI/2;
    }
  });
  return (
    <group ref={ref}>
      <Box args={[0.6, 0.05, 0.12]}>
        <meshStandardMaterial color="#1A1A1A"/>
      </Box>
      <Box args={[0.25, 0.04, 0.08]} position={[-0.2, 0.06, 0]} rotation={[0, 0, 0.3]}>
        <meshStandardMaterial color="#1A1A1A"/>
      </Box>
      <Box args={[0.25, 0.04, 0.08]} position={[0.2, 0.06, 0]} rotation={[0, 0, -0.3]}>
        <meshStandardMaterial color="#1A1A1A"/>
      </Box>
    </group>
  );
}

// Estate gate
function Gate({ position }) {
  return (
    <group position={position}>
      {[-2, 2].map((x, i) => (
        <group key={i} position={[x, 0, 0]}>
          <Box args={[0.4, 4, 0.4]} position={[0, 2, 0]}>
            <meshStandardMaterial color="#2A2A2A" metalness={0.6} roughness={0.3}/>
          </Box>
          <Sphere args={[0.3, 8, 8]} position={[0, 4.3, 0]}>
            <meshStandardMaterial color="#D4AF37" emissive="#D4AF37" emissiveIntensity={0.6}/>
          </Sphere>
        </group>
      ))}
      <Box args={[3.5, 0.1, 0.2]} position={[0, 4, 0]}>
        <meshStandardMaterial color="#D4AF37" emissive="#D4AF37" emissiveIntensity={0.3}/>
      </Box>
    </group>
  );
}

// Camera animation
function CameraRig() {
  const { camera } = useThree();
  const t = useRef(0);
  useFrame((state, delta) => {
    t.current += delta * 0.08;
    const mx = (state.mouse.x * 0.5);
    const my = (state.mouse.y * 0.3);
    camera.position.x += (Math.sin(t.current) * 6 + mx * 2 - camera.position.x) * 0.02;
    camera.position.y += (6 + Math.cos(t.current * 0.7) * 1.5 + my - camera.position.y) * 0.02;
    camera.position.z += (14 + Math.cos(t.current) * 3 - camera.position.z) * 0.02;
    camera.lookAt(0, 1, 0);
  });
  return null;
}

// Full 3D scene
function EstatScene() {
  return (
    <>
      <CameraRig/>
      <ambientLight intensity={0.4} color="#E0C87A"/>
      <directionalLight position={[10, 15, 8]} intensity={2.5} color="#FFF5E0" castShadow/>
      <pointLight position={[0, 5, 0]} intensity={1} color="#D4AF37" distance={20}/>
      <pointLight position={[-8, 3, -5]} intensity={0.8} color="#4499FF" distance={15}/>
      <fog attach="fog" args={['#0A0A12', 18, 55]}/>

      {/* Ground */}
      <Box args={[80, 0.1, 60]} position={[0, -0.05, 0]} receiveShadow>
        <meshStandardMaterial color="#1A2A1A" roughness={0.8}/>
      </Box>

      {/* Roads */}
      <Box args={[60, 0.12, 2.5]} position={[0, 0, 2]}>
        <meshStandardMaterial color="#222" roughness={0.9}/>
      </Box>
      <Box args={[2.5, 0.12, 40]} position={[-8, 0, 0]}>
        <meshStandardMaterial color="#222" roughness={0.9}/>
      </Box>

      {/* Villas */}
      <Villa position={[-4, 0, -3]} scale={1} color="#2A3A2A"/>
      <Villa position={[4, 0, -3]} scale={0.9} color="#1E3328"/>
      <Villa position={[-12, 0, -5]} scale={1.1} color="#243020"/>
      <Villa position={[12, 0, -5]} scale={0.85} color="#2A2A3A"/>
      <Villa position={[-16, 0, 5]} scale={0.8} color="#1E2A2A"/>
      <Villa position={[16, 0, 5]} scale={1} color="#2A1E30"/>

      {/* Palms */}
      {[[-5,-4],[-2,-8],[3,-6],[7,-4],[-10,-3],[10,-2],[0,-10],[-6,5],[6,5]].map(([x,z],i) => (
        <Palm key={i} position={[x, 0, z]}/>
      ))}

      {/* Street lights */}
      {[[-3,2],[3,2],[-3,-2],[3,-2],[-7,2],[7,2]].map(([x,z],i) => (
        <StreetLight key={i} position={[x, 0, z]}/>
      ))}

      {/* Cars */}
      <Car startX={-20} speed={2} z={1}/>
      <Car startX={5} speed={1.5} z={3}/>
      <Car startX={-10} speed={3} z={-1}/>

      {/* Gate */}
      <Gate position={[-8, 0, 8]}/>

      {/* Fountain */}
      <Fountain position={[0, 0, -7]}/>

      {/* Birds */}
      {[0, 2.1, 4.2].map(offset => <Bird key={offset} offset={offset}/>)}

      {/* Stars */}
      <Stars radius={60} depth={30} count={800} factor={2} saturation={0} fade speed={0.5}/>

      <EffectComposer>
        <Bloom luminanceThreshold={0.4} luminanceSmoothing={0.9} height={300} intensity={0.6}/>
      </EffectComposer>
    </>
  );
}

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" style={{ position:'relative', height:'100vh', minHeight:700, overflow:'hidden' }}>
      {/* 3D Canvas */}
      <div style={{ position:'absolute', inset:0 }}>
        <Canvas camera={{ position:[0, 6, 14], fov:55 }} shadows gl={{ antialias:true, alpha:false }}>
          <Suspense fallback={null}>
            <EstatScene/>
          </Suspense>
        </Canvas>
      </div>

      {/* Gradient overlay */}
      <div style={{ position:'absolute', inset:0, background:'linear-gradient(to bottom, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.1) 40%, rgba(10,10,10,0.7) 80%, rgba(10,10,10,0.98) 100%)'}}/>

      {/* Left gradient */}
      <div style={{ position:'absolute', inset:0, background:'linear-gradient(to right, rgba(10,10,10,0.6) 0%, transparent 60%)'}}/>

      {/* Hero text */}
      <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:'0 0 80px' }}>
        <div className="container">
          <motion.div initial={{ opacity:0, y:60 }} animate={{ opacity:1, y:0 }} transition={{ duration:1, delay:0.5, ease:[0.16,1,0.3,1] }}>
            <div className="eyebrow" style={{ marginBottom:16 }}>Smart Investment. Great ROI.</div>
            <h1 className="display-xl" style={{ maxWidth:700, marginBottom:20 }}>
              Nigeria's Premier<br/>
              <span style={{ color:'var(--gold)' }}>Real Estate</span><br/>
              Investment Partner
            </h1>
            <p style={{ maxWidth:460, fontSize:16, color:'var(--white-soft)', lineHeight:1.7, marginBottom:36 }}>
              Trusted land banking, residential and commercial investments across Lagos, Ogun, and Oyo States. Fully documented, legally verified, high-yield opportunities.
            </p>
            <div style={{ display:'flex', gap:16, flexWrap:'wrap' }}>
              <motion.button whileHover={{ scale:1.03 }} whileTap={{ scale:0.97 }}
                className="btn btn-primary" style={{ fontSize:14 }}
                onClick={() => document.getElementById('estates')?.scrollIntoView({ behavior:'smooth' })}>
                Explore Estates
              </motion.button>
              <motion.button whileHover={{ scale:1.03 }} whileTap={{ scale:0.97 }}
                className="btn btn-secondary"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior:'smooth' })}>
                Book Inspection
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y:[0,8,0] }} transition={{ repeat:Infinity, duration:2 }}
        onClick={scrollToAbout}
        style={{ position:'absolute', bottom:28, left:'50%', transform:'translateX(-50%)',
          cursor:'pointer', color:'var(--gold)', opacity:0.7, display:'flex', flexDirection:'column', alignItems:'center', gap:4 }}>
        <div style={{ fontSize:10, letterSpacing:'0.15em', textTransform:'uppercase' }}>Scroll</div>
        <RiArrowDownLine size={18}/>
      </motion.div>
    </section>
  );
}
