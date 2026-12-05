import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { BoxGeometry, Color, ConeGeometry, CylinderGeometry, IcosahedronGeometry, MeshStandardMaterial, Object3D, PlaneGeometry } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { finishTexture, seeded } from './textures.js';

const box = new BoxGeometry();
const softBox = new RoundedBoxGeometry(1, 1, 1, 2, 0.095);
const cylinder = new CylinderGeometry(1, 1, 1, 18);
const foliage = new IcosahedronGeometry(1, 1);
const trunk = new CylinderGeometry(0.64, 1, 1, 6);
const leaf = new ConeGeometry(1, 1, 5);

const colors = {
  cement: '#b7a890', plaster: '#dbd2ba', limestone: '#d0bfa3', charcoal: '#242921', wood: '#754633',
  walnut: '#4c3227', floor: '#83553d', cloth: '#ded0b9', green: '#53634b', bronze: '#8b6444', tarmac: '#484b45', street: '#a79c83',
  line: '#d8c9a5', glass: '#36474a', shadow: '#28251e', water: '#627e77', clay: '#ad7058', tile: '#e1d6bc',
  white: '#efe7d3', dark: '#171c18', amber: '#ffcc83', survey: '#f7d798', turf: '#566344',
};

const plaster = finishTexture('stone');
const timber = finishTexture('wood');
const grass = finishTexture('grass', 72);
const surfaceMaps = { cement: plaster, plaster, limestone: plaster, tile: plaster, street: plaster, wood: timber, walnut: timber, floor: finishTexture('floor', 3), water: finishTexture('water', 4) };
const materials = Object.fromEntries(Object.entries(colors).map(([name, color]) => [name, new MeshStandardMaterial({
  color, map: surfaceMaps[name] ?? null, roughness: name === 'glass' || name === 'water' ? 0.28 : 0.8, metalness: name === 'bronze' ? 0.55 : 0,
  emissive: name === 'amber' || name === 'survey' ? color : '#000', emissiveIntensity: name === 'amber' ? 1.4 : 0.38,
})]));

export function Block({ at, size, finish = 'plaster', rotation, round = false, shadow = true }) {
  return <mesh geometry={round ? softBox : box} material={materials[finish]} position={at} scale={size} rotation={rotation} castShadow={shadow} receiveShadow />;
}

export function Tube({ at, size, finish = 'bronze', rotation }) {
  return <mesh geometry={cylinder} material={materials[finish]} position={at} scale={size} rotation={rotation} castShadow receiveShadow />;
}

function heightAt(across, depth) {
  const outside = Math.max(0, Math.min(1, (Math.max(Math.abs(across) - 31, Math.abs(depth) - 55) - 1) / 20));
  const ridge = 3.7 + 4.2 * Math.sin(across * 0.063 + depth * 0.044) + 2.3 * Math.cos(depth * 0.103 - across * 0.07) + 1.05 * Math.sin(across * 0.18 + depth * 0.13);
  return ridge * outside * (0.75 + outside * 0.6) - 0.055;
}

export function Terrain({ lite }) {
  const geometry = useMemo(() => {
    const segments = lite ? 98 : 164;
    const terrain = new PlaneGeometry(490, 490, segments, segments).rotateX(-Math.PI / 2);
    const position = terrain.attributes.position;
    const palette = ['#47563c', '#728058', '#97916a', '#5b6846'].map(value => new Color(value));
    const color = new Color();
    const vertexColors = [];
    for (let index = 0; index < position.count; index++) {
      const across = position.getX(index);
      const depth = position.getZ(index);
      const height = heightAt(across, depth);
      position.setY(index, height);
      const patch = Math.sin(across * 0.18 + Math.cos(depth * 0.17)) * Math.cos(depth * 0.11) * 0.25 + 0.5;
      color.copy(palette[0]).lerp(palette[1], patch).lerp(palette[2], seeded(index + 682) * 0.22).lerp(palette[3], Math.min(1, Math.abs(height) * 0.038));
      vertexColors.push(...color.toArray());
    }
    terrain.setAttribute('color', position.clone().copyArray(vertexColors));
    terrain.computeVertexNormals();
    return terrain;
  }, [lite]);
  return <mesh geometry={geometry} receiveShadow><meshStandardMaterial vertexColors roughness={1} map={grass} /></mesh>;
}

function getTrees(lite, garden) {
  if (garden) return Array.from({ length: 10 }, (_, row) => [-1, 1].flatMap(side => [
    [side * 4.7, 41 - row * 9.3, 0.55 + seeded(row * side) * 0.33],
    [side * 29.2, 42 - row * 9.15, 0.78 + seeded(row + side) * 0.4],
  ])).flat();
  return Array.from({ length: lite ? 260 : 560 }, (_, index) => {
    const across = (seeded(index * 3 + 12) - 0.5) * 296;
    const depth = (seeded(index * 3 + 13) - 0.5) * 280;
    return [across, depth, 0.55 + seeded(index * 3 + 14) ** 1.7 * 2.2];
  }).filter(([across, depth]) => Math.abs(across) > 32 || Math.abs(depth) > 55);
}

export function Trees({ lite, garden = false, progress }) {
  const wood = useRef();
  const crowns = useRef();
  const group = useRef();
  const treePositions = useMemo(() => getTrees(lite, garden), [lite, garden]);
  useLayoutEffect(() => {
    const dummy = new Object3D();
    const tint = new Color();
    const shades = ['#405136', '#5a6842', '#626f45', '#6e794e', '#454c33'];
    const crownCount = lite ? 2 : 3;
    treePositions.forEach(([across, depth, size], index) => {
      const base = heightAt(across, depth);
      dummy.position.set(across, base + size * 1.06, depth);
      dummy.scale.setScalar(size * 0.105);
      dummy.scale.y = size * 2.12;
      dummy.rotation.set(0, index, 0);
      dummy.updateMatrix();
      wood.current.setMatrixAt(index, dummy.matrix);
      for (let branch = 0; branch < crownCount; branch++) {
        const angle = branch * 2.4 + index;
        const offset = branch ? size * 0.67 : 0;
        dummy.position.set(across + Math.sin(angle) * offset, base + size * (2.3 - branch * 0.26), depth + Math.cos(angle) * offset);
        dummy.scale.set(size * (1.04 - branch * 0.09), size * (0.91 - branch * 0.11), size * (0.91 - branch * 0.07));
        dummy.rotation.set(0.12, angle, branch * 0.12);
        dummy.updateMatrix();
        const leafIndex = index * crownCount + branch;
        crowns.current.setMatrixAt(leafIndex, dummy.matrix);
        crowns.current.setColorAt(leafIndex, tint.set(shades[(index + branch) % shades.length]));
      }
    });
    for (const mesh of [wood.current, crowns.current]) {
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
    }
    crowns.current.instanceColor.needsUpdate = true;
  }, [lite, treePositions]);
  useFrame(() => {
    if (!garden) return;
    const amount = fadeBetween(progress.current, 1.36, 1.78);
    group.current.visible = amount > 0;
    group.current.scale.y = Math.max(0.001, amount);
  });
  return <group ref={group}>
    <instancedMesh ref={wood} args={[trunk, materials.walnut, treePositions.length]} castShadow={garden && !lite} />
    <instancedMesh ref={crowns} args={[foliage, undefined, treePositions.length * (lite ? 2 : 3)]} castShadow={garden && !lite} receiveShadow><meshStandardMaterial roughness={1} /></instancedMesh>
  </group>;
}

function fadeBetween(value, start, end) {
  const fraction = Math.max(0, Math.min(1, (value - start) / (end - start)));
  return fraction * fraction * (3 - 2 * fraction);
}

const rows = [39, 26, 13, 0, -13, -26, -39];
const sides = [-1, 1];

export function Survey({ progress }) {
  const model = useRef();
  useFrame(() => {
    const shot = progress.current;
    model.current.visible = (shot >= 0.7 && shot <= 1.49) || (shot >= 3.82 && shot <= 4.72);
    model.current.scale.y = Math.max(0.02, Math.max(fadeBetween(shot, 0.7, 0.95) * (1 - fadeBetween(shot, 1.3, 1.49)), fadeBetween(shot, 3.82, 4.01) * (1 - fadeBetween(shot, 4.45, 4.72))));
  });
  return <group ref={model}>
    {sides.flatMap(side => [6, 18, 30].map(across => <Block key={`${side}-${across}`} at={[side * across, 0.043, 0]} size={[0.045, 0.025, 91]} finish="survey" shadow={false} />))}
    {Array.from({ length: 8 }, (_, index) => sides.map(side => <Block key={`${side}-${index}`} at={[side * 18, 0.044, 45.5 - index * 13]} size={[24, 0.025, 0.045]} finish="survey" shadow={false} />))}
    {rows.filter((_, index) => index % 2 === 0).flatMap(depth => sides.map(side => <group key={`${side}-${depth}`} position={[side * 6, 0, depth - 5.8]}>
      <Tube at={[0, 0.36, 0]} size={[0.035, 0.72, 0.035]} finish="bronze" />
      <Block at={[0.14, 0.7, 0]} size={[0.28, 0.2, 0.035]} finish="survey" />
    </group>))}
  </group>;
}

export function Infrastructure({ progress, lite }) {
  const road = useRef();
  const utilities = useRef();
  useFrame(() => {
    const shot = progress.current;
    const roadSize = fadeBetween(shot, 1.06, 1.35);
    const utilitiesSize = fadeBetween(shot, 1.21, 1.53);
    road.current.visible = roadSize > 0;
    road.current.scale.z = Math.max(0.001, roadSize);
    utilities.current.visible = utilitiesSize > 0;
    utilities.current.scale.y = Math.max(0.001, utilitiesSize);
  });
  return <>
    <group ref={road}>
      <Block at={[0, -0.01, 0]} size={[7.5, 0.12, 103]} finish="tarmac" shadow={false} />
      {[-43, 43].map(depth => <Block key={depth} at={[0, -0.009, depth]} size={[59, 0.119, 5.2]} finish="tarmac" shadow={false} />)}
      {sides.map(side => <Block key={side} at={[side * 4.02, 0.018, 0]} size={[0.66, 0.15, 102]} finish="street" />)}
      {Array.from({ length: 25 }, (_, index) => <Block key={index} at={[0, 0.055, 50 - 4.15 * index]} size={[0.08, 0.014, 1.2]} finish="line" shadow={false} />)}
    </group>
    <group ref={utilities}>
      {rows.flatMap((depth, index) => sides.map(side => <group key={`${side}-${depth}`} position={[side * 3.6, 0, depth + 5]}>
        <Block at={[0, 1.42, 0]} size={[0.07, 2.84, 0.07]} finish="charcoal" shadow={!lite} />
        <Block at={[-side * 0.28, 2.8, 0]} size={[0.62, 0.08, 0.16]} finish="charcoal" />
        <Block at={[-side * 0.48, 2.75, 0]} size={[0.22, 0.034, 0.13]} finish="amber" shadow={false} />
        {index % 2 === 0 && <Block at={[side * 1.05, 0.26, -0.8]} size={[0.38, 0.46, 0.26]} finish="green" />}
      </group>))}
    </group>
  </>;
}

function Frame({ at, width, height, mode = 'glass', detailed = true }) {
  return <group position={at}>
    <Block at={[0, 0, 0]} size={[width, height, 0.09]} finish="charcoal" />
    <Block at={[0, 0, 0.049]} size={[width - 0.11, height - 0.11, 0.02]} finish={mode} shadow={false} />
    {detailed && width > 1.4 && [-0.24, 0.24].map(offset => <Block key={offset} at={[width * offset, 0, 0.072]} size={[0.043, height, 0.032]} finish="charcoal" shadow={false} />)}
  </group>;
}

export function Villa({ at, variant = 0, featured = false, lite = false, children }) {
  const body = variant % 3 === 1 ? 'cement' : 'limestone';
  return <group position={at}>
    <Block at={[0, -0.024, 0.27]} size={[8.6, 0.14, 8.15]} finish="turf" shadow={false} />
    <Block at={[0, 0.098, 0]} size={[7.8, 0.22, 6.8]} finish="cement" />
    <Block at={[0.65, 0.064, 3.83]} size={[4.18, 0.16, 1.36]} finish="street" />
    {featured ? <>
      <Block at={[-2.77, 1.57, 3.43]} size={[2.15, 2.72, 0.23]} finish={body} />
      <Block at={[3.54, 1.57, 3.43]} size={[0.62, 2.72, 0.23]} finish={body} />
      <Block at={[1.72, 0.42, 3.43]} size={[2.9, 0.42, 0.23]} finish={body} />
      <Block at={[1.72, 2.69, 3.43]} size={[2.9, 0.4, 0.23]} finish={body} />
      <Block at={[0, 2.82, 3.43]} size={[1.61, 0.44, 0.23]} finish="wood" />
      <Block at={[-0.83, 1.48, 3.5]} size={[0.1, 2.53, 0.13]} finish="charcoal" />
      <Block at={[0.8, 1.48, 3.5]} size={[0.1, 2.53, 0.13]} finish="charcoal" />
      <Block at={[3.82, 1.61, -1.34]} size={[0.22, 2.87, 4.16]} finish={body} />
      <Block at={[3.82, 1.61, 3.03]} size={[0.22, 2.87, 0.8]} finish={body} />
      <Block at={[3.82, 0.5, 1.68]} size={[0.22, 0.64, 1.9]} finish={body} />
      <Block at={[3.82, 2.74, 1.68]} size={[0.22, 0.6, 1.9]} finish={body} />
      <Block at={[3.82, 1.62, 1.68]} size={[0.13, 1.65, 0.054]} finish="charcoal" />
      <Block at={[3.82, 1.61, 1.68]} size={[0.13, 0.045, 1.9]} finish="charcoal" />
      <Block at={[-3.82, 1.61, 0]} size={[0.22, 2.87, 6.85]} finish={body} />
      <Block at={[0, 1.61, -3.43]} size={[7.7, 2.87, 0.22]} finish={body} />
      <Block at={[0, 0.218, 0]} size={[7.5, 0.026, 6.58]} finish="floor" />
      {children}
    </> : <Block at={[0, 1.58, 0]} size={[7.63, 2.74, 6.73]} finish={body} />}
    <Block at={[0, 3.02, 0.24]} size={[8.28, 0.3, 7.55]} finish="plaster" />
    <Block at={[0.68, 4.17, -0.65]} size={[5.8, 2.12, 5.16]} finish="plaster" />
    <Block at={[0.68, 5.33, -0.65]} size={[6.05, 0.24, 5.48]} finish="limestone" />
    <Frame at={[1.3, 4.16, 1.941]} width={3.32} height={1.51} detailed={!lite || featured} />
    {!featured && <Frame at={[1.7, 1.59, 3.415]} width={3.28} height={2.02} detailed={!lite} />}
    <Frame at={[-2.48, 1.58, 3.575]} width={1.24} height={1.82} detailed={false} />
    {!featured && <Frame at={[-0.42, 1.45, 3.413]} width={0.96} height={2.43} mode="wood" />}
    {!featured && <group position={[3.864, 1.64, 0.1]} rotation={[0, Math.PI / 2, 0]}><Frame at={[0, 0, 0]} width={2.4} height={1.38} /></group>}
    {(!lite || featured) && <>
      {Array.from({ length: 8 }, (_, index) => <Block key={index} at={[-1.65 + index * 0.125, 4.13, 1.984]} size={[0.061, 1.95, 0.096]} finish="wood" />)}
      <Block at={[1.38, 3.66, 2.67]} size={[4.28, 0.055, 0.055]} finish="charcoal" />
      <Block at={[1.38, 3.25, 2.67]} size={[4.28, 0.055, 0.055]} finish="charcoal" />
      {[-0.74, 0.62, 2.1, 3.5].map(across => <Block key={across} at={[across, 3.39, 2.67]} size={[0.045, 0.58, 0.045]} finish="charcoal" />)}
      <Block at={[3.62, 0.25, 3.75]} size={[0.4, 0.27, 0.65]} finish="clay" />
    </>}
  </group>;
}

export function Estate({ progress, lite, interior }) {
  const builds = useRef([]);
  const lots = rows.flatMap((depth, row) => sides.flatMap(side => [10.3, 23].map((offset, index) => ({ at: [side * offset, 0, depth], build: 1.22 + (row % 4) * 0.065 + index * 0.095, variant: row + index + side }))));
  useFrame(() => {
    lots.forEach(({ build }, index) => {
      const amount = fadeBetween(progress.current, build, build + 0.36);
      const lot = builds.current[index];
      lot.visible = amount > 0;
      lot.scale.y = Math.max(0.001, amount);
    });
  });
  return lots.map(({ at, variant }, index) => {
    const isHero = at[0] === 10.3 && at[2] === 0;
    return <group key={index} ref={model => { builds.current[index] = model; }}>
      <Villa at={at} variant={variant} featured={isHero} lite={lite || (!isHero && Math.abs(at[2]) > 14)}>{isHero && interior}</Villa>
    </group>;
  });
}

export function Pavilion({ progress }) {
  const entrance = useRef();
  useFrame(() => { entrance.current.visible = progress.current < 0.75; });
  return <group ref={entrance} position={[10, 0, -0.8]} rotation={[0, -0.33, 0]}>
    <Block at={[0, 0.11, 0.46]} size={[21.2, 0.26, 10.6]} finish="limestone" />
    <Block at={[0, 0.047, 5.84]} size={[18, 0.14, 0.84]} finish="street" />
    <Block at={[-0.7, 3.42, -0.7]} size={[20.2, 0.38, 8.35]} finish="limestone" />
    <Block at={[-0.7, 3.65, -0.7]} size={[19.7, 0.12, 7.9]} finish="charcoal" />
    <Block at={[0, 1.81, -4.03]} size={[18.5, 3.13, 0.36]} finish="plaster" />
    <Block at={[-7.8, 1.75, -0.37]} size={[4.35, 3.1, 7.6]} finish="limestone" />
    <Block at={[-4.8, 1.76, -0.4]} size={[0.2, 3, 6.5]} finish="walnut" />
    <Block at={[5.87, 1.75, -0.5]} size={[0.42, 3.08, 6.5]} finish="limestone" />
    <Block at={[8.34, 1.75, -0.42]} size={[0.34, 3.08, 7.3]} finish="charcoal" />
    <Block at={[0.16, 1.49, -2.2]} size={[10, 2.53, 0.22]} finish="wood" />
    <Block at={[0.1, 0.56, 0.65]} size={[5.2, 0.68, 1.31]} finish="cloth" round />
    <Block at={[-0.35, 0.43, 2.32]} size={[2.8, 0.39, 0.83]} finish="walnut" round />
    <Block at={[0.06, 2.78, 0.06]} size={[6.5, 0.044, 0.13]} finish="amber" shadow={false} />
    {Array.from({ length: 19 }, (_, index) => <Block key={index} at={[4.82 + index * 0.207, 1.76, 2.18]} size={[0.085, 3.05, 0.22]} finish="walnut" />)}
    {[-4.66, -2.05, 0.55, 3.15].map(across => <Block key={across} at={[across, 1.78, 2.93]} size={[0.083, 3.04, 0.1]} finish="charcoal" />)}
    <Block at={[2.3, 0.08, 8.25]} size={[12.7, 0.18, 3.28]} finish="street" />
    <Block at={[2.3, 0.175, 8.25]} size={[12.39, 0.025, 2.98]} finish="water" shadow={false} />
    {[-8.8, -7.1, 7.1, 8.8].map((across, index) => <group key={across} position={[across, 0, 6.85 + index % 2 * 1.2]}>
      <Tube at={[0, 0.64, 0]} size={[0.09, 1.25, 0.09]} finish="walnut" />
      <mesh position={[0, 1.35, 0]} geometry={foliage} material={materials.green} scale={[0.95, 0.75, 0.84]} castShadow />
    </group>)}
  </group>;
}

export function Wildlife({ progress, capture }) {
  const flock = useRef();
  useFrame(({ clock }) => {
    const time = capture ? 1 : clock.elapsedTime;
    flock.current.visible = progress.current < 0.8 || progress.current > 4.5;
    flock.current.position.set(12 + Math.sin(time * 0.18) * 8, 14 + Math.sin(time * 0.45) * 0.36, -39 + Math.cos(time * 0.18) * 5);
    flock.current.children.forEach((wing, index) => { wing.rotation.z = (index % 2 ? -1 : 1) * (1.58 + Math.sin(time * 5 + Math.floor(index / 2)) * 0.22); });
  });
  return <group ref={flock}>
    {Array.from({ length: 10 }, (_, index) => <mesh key={index} geometry={leaf} material={materials.dark} scale={[0.11, 0.39, 0.1]} position={[(index % 2 ? 0.17 : -0.17) + Math.floor(index / 2) * 1.2, Math.sin(index * 0.5) * 0.39, -Math.floor(index / 2) * 0.6]} />)}
  </group>;
}
