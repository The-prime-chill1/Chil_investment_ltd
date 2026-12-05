import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ACESFilmicToneMapping, Color, Vector3 } from 'three';
import { Estate, Infrastructure, Pavilion, Survey, Terrain, Trees, Wildlife } from './model.jsx';

const Interiors = lazy(() => import('./Interiors.jsx'));

const shots = [
  [0, [21, 6.7, 27], [4, 2.66, -2.6], 43],
  [0.37, [18.5, 7.4, 25], [4, 2.55, -3.8], 44],
  [0.68, [-15, 24, 35], [-8, 0, 9], 47],
  [1.05, [-43, 37, 46], [-2, 0, -3], 43],
  [1.47, [-25, 25, 34], [6, 1.2, -10], 46],
  [1.88, [-2.8, 7, 24], [4.6, 1.55, 1], 47],
  [2.15, [2.25, 4.1, 12.6], [11.6, 2.45, -0.13], 50],
  [2.49, [6.75, 2.42, 6.93], [10.45, 1.57, 1], 53],
  [2.78, [10.35, 1.65, 3.75], [11.98, 1.41, -1.06], 57],
  [2.93, [10.76, 1.63, 1.46], [12.95, 1.16, 2.13], 68],
  [3.02, [10.48, 1.55, 1.09], [12.45, 1.34, -1.44], 69],
  [3.13, [10.36, 1.56, 0.84], [12.28, 1.18, -2.73], 67],
  [3.27, [9.48, 1.6, 0.61], [7.59, 1.02, -0.22], 69],
  [3.4, [8.22, 1.58, -0.98], [7.57, 1.58, -2.94], 72],
  [3.49, [8.19, 1.56, -1.88], [7.58, 1.43, -3.06], 70],
  [3.62, [9.63, 1.61, 1.59], [10.53, 1.68, 6], 61],
  [3.77, [10.31, 2, 6.2], [14, 1.2, 11], 52],
  [4.09, [34, 24, 30], [8, 0.6, -14], 48],
  [4.55, [43, 43, 52], [3, 0, -9], 42],
  [5, [32, 52, 58], [1, 0, -9], 44],
];

const stills = {
  opening: [0.08, [21, 6.75, 26], [9, 2.1, 0], 45],
  land: [1.06, [-44, 46, 46], [0, 0, -3], 46],
  estate: [2.02, [-2.7, 6.8, 26], [3.9, 2.1, -4], 49],
  exterior: [2.2, [18.2, 4.4, 9.5], [10.8, 2.08, 0.4], 44],
  interior: [3.03, [10.37, 1.62, 3.01], [12.6, 1.32, -1.44], 73],
  living: [2.93, [10.85, 1.65, 0.62], [13.16, 1.18, 2.04], 68],
  bedroom: [3.27, [9.45, 1.62, 1.66], [7.61, 1.06, -0.16], 76],
  bath: [3.49, [8.2, 1.55, -1.74], [7.54, 1.53, -3.07], 83],
  outlook: [5, [35, 53, 61], [1, 0, -8], 45],
};

const skyVertex = `varying vec3 worldDirection;
void main(){ worldDirection = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const skyFragment = `varying vec3 worldDirection;
uniform vec3 horizon; uniform vec3 zenith;
void main() {
  vec3 ray = normalize(worldDirection);
  vec3 color = mix(horizon, zenith, pow(max(0.0, ray.y), 0.54));
  vec3 sun = normalize(vec3(-0.63,0.24,-0.74));
  color += vec3(0.19, 0.11, 0.04) * pow(max(0.0, dot(ray, sun)), 10.0);
  color += vec3(0.9,0.63,0.34) * smoothstep(0.99955, 0.99982, dot(ray, sun));
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}`;

function Atmosphere() {
  const uniforms = useMemo(() => ({ horizon: { value: new Color('#dfcbb1') }, zenith: { value: new Color('#839fa8') } }), []);
  return <mesh scale={375} frustumCulled={false}>
    <sphereGeometry args={[1, 28, 16]} />
    <shaderMaterial vertexShader={skyVertex} fragmentShader={skyFragment} uniforms={uniforms} side={1} depthWrite={false} />
  </mesh>;
}

function CameraRig({ progress, lite, capture }) {
  const sight = useMemo(() => new Vector3(), []);
  useFrame(({ camera, clock }) => {
    const time = progress.current;
    const finalIndex = shots.findIndex((shot, index) => index > 0 && time <= shot[0]);
    const end = finalIndex < 0 ? shots.at(-1) : shots[finalIndex];
    const start = finalIndex < 0 ? end : shots[finalIndex - 1];
    const fraction = start === end ? 0 : (time - start[0]) / (end[0] - start[0]);
    const mix = fraction * fraction * (3 - 2 * fraction);
    const sample = (entry, axis) => start[entry][axis] + (end[entry][axis] - start[entry][axis]) * mix;
    const frame = capture && stills[capture];
    const drift = !capture && time < 0.36 ? Math.sin(clock.elapsedTime * 0.27) * 0.46 * (1 - time / 0.36) : 0;
    camera.position.set(...(frame ? frame[1] : [sample(1, 0) + drift, sample(1, 1) + drift * 0.36, sample(1, 2)]));
    sight.set(...(frame ? frame[2] : [sample(2, 0), sample(2, 1), sample(2, 2)]));
    const fov = frame ? frame[3] : start[3] + (end[3] - start[3]) * mix + (lite ? 13 : 0);
    if (camera.fov !== fov) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    camera.lookAt(sight);
  });
  return null;
}

function WorldLayers({ progress, lite, capture, captureInterior }) {
  const [stage, setStage] = useState(capture ? 3 : 0);
  const stageRef = useRef(stage);
  useFrame(() => {
    const time = progress.current;
    const next = time > 1.78 ? 3 : time > 0.82 ? 2 : time > 0.27 ? 1 : 0;
    if (next <= stageRef.current) return;
    stageRef.current = next;
    setStage(next);
  });
  return <>
    <CameraRig progress={progress} lite={lite} capture={capture} />
    <color attach="background" args={['#c4b79f']} />
    <fogExp2 attach="fog" args={['#cdbfa9', 0.0087]} />
    <Atmosphere />
    <hemisphereLight args={['#eaf0e8', '#828069', 1.68]} />
    <directionalLight position={[-39, 46, 33]} color="#ffe4b7" intensity={2.35} castShadow
      shadow-mapSize={[lite ? 768 : 2048, lite ? 768 : 2048]} shadow-camera-left={-40} shadow-camera-right={45} shadow-camera-top={41} shadow-camera-bottom={-43} shadow-camera-far={145} shadow-bias={-0.0002} shadow-normalBias={0.045} />
    <Terrain lite={lite} />
    <Trees lite={lite} progress={progress} />
    <Pavilion progress={progress} />
    <Wildlife progress={progress} capture={capture} />
    {stage >= 1 && <Survey progress={progress} />}
    {stage >= 2 && <><Infrastructure progress={progress} lite={lite} /><Trees progress={progress} lite={lite} garden /></>}
    {stage >= 2 && <Estate progress={progress} lite={lite} interior={captureInterior || (stage >= 3 && <Suspense fallback={null}><Interiors /></Suspense>)} />}
  </>;
}

export default function World({ progress, lite = false, running = true, onReady, onUnavailable, capture, captureInterior }) {
  const canvas = useRef(null);
  useEffect(() => {
    const element = canvas.current;
    if (!element || !onUnavailable) return;
    const onLoss = (event) => { event.preventDefault(); onUnavailable(); };
    element.addEventListener('webglcontextlost', onLoss);
    return () => element.removeEventListener('webglcontextlost', onLoss);
  }, [onUnavailable]);
  return <Canvas ref={canvas} camera={{ near: 0.09, far: 460 }} dpr={capture ? 1 : lite ? [1, 1.2] : [1, 1.5]}
    frameloop={running ? 'always' : 'never'} shadows="percentage" gl={{ antialias: !lite, powerPreference: lite ? 'low-power' : 'high-performance', preserveDrawingBuffer: Boolean(capture) }}
    onCreated={({ gl }) => { gl.toneMapping = ACESFilmicToneMapping; gl.toneMappingExposure = 1.11; if (onReady) onReady(); }}
    fallback={<span hidden />}
  ><WorldLayers progress={progress} lite={lite} capture={capture} captureInterior={captureInterior} /></Canvas>;
}

export function RenderPreview({ frame, interior }) {
  const progress = useRef(stills[frame]?.[0] ?? 0);
  return <div style={{ height: '100vh' }}><World progress={progress} capture={frame} captureInterior={interior} /></div>;
}
