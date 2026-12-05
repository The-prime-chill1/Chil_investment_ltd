import { Block, Tube } from './model.jsx';

function Plant({ at, scale = 1 }) {
  return <group position={at} scale={scale}>
    <Tube at={[0, 0.15, 0]} size={[0.17, 0.3, 0.17]} finish="clay" />
    {[-0.2, -0.08, 0.06, 0.21].map((across, index) => <Block key={across} at={[across, 0.48 + index % 2 * 0.14, index % 2 * 0.12]} size={[0.15, 0.42, 0.07]} rotation={[index * 0.32, 0, -across * 3]} finish="green" round />)}
  </group>;
}

export default function Interiors() {
  return <group>
    <Block at={[0, 2.832, -0.08]} size={[7.56, 0.055, 6.68]} finish="white" />
    <Block at={[1.96, 0.247, 1.85]} size={[3.12, 0.032, 2.36]} finish="cloth" />
    <Block at={[3.18, 0.55, 1.95]} size={[0.84, 0.45, 2.48]} finish="cloth" round />
    <Block at={[3.49, 0.87, 1.95]} size={[0.22, 0.64, 2.48]} finish="cloth" round />
    {[0.79, 3.05].map(depth => <Block key={depth} at={[3.13, 0.78, depth]} size={[0.83, 0.31, 0.18]} finish="cloth" round />)}
    {[1.15, 1.72, 2.4].map((depth, index) => <Block key={depth} at={[3.22, 0.94, depth]} size={[0.24, 0.38, 0.42]} rotation={[0, 0, -0.29]} finish={index % 2 ? 'clay' : 'green'} round />)}
    <Tube at={[1.85, 0.62, 1.96]} size={[0.47, 0.095, 0.58]} finish="walnut" />
    <Tube at={[1.85, 0.427, 1.96]} size={[0.15, 0.36, 0.16]} finish="wood" />
    <Block at={[1.72, 0.69, 1.83]} size={[0.23, 0.032, 0.26]} finish="white" />
    <Plant at={[3.36, 0.24, 0.33]} scale={1.37} />
    <Tube at={[2, 2.52, 1.68]} size={[0.025, 0.57, 0.025]} />
    <Tube at={[2, 2.23, 1.68]} size={[0.32, 0.105, 0.32]} finish="charcoal" />
    <Tube at={[2, 2.166, 1.68]} size={[0.29, 0.035, 0.29]} finish="amber" />
    <Block at={[1.73, 1.64, 3.443]} size={[2.9, 2.07, 0.045]} finish="charcoal" />
    <Block at={[1.73, 1.64, 3.47]} size={[2.78, 1.95, 0.015]} finish="glass" shadow={false} />
    <Block at={[1.73, 1.63, 3.49]} size={[0.045, 2, 0.045]} finish="charcoal" />
    <Block at={[1.77, 0.68, -2.91]} size={[3.4, 0.9, 0.72]} finish="walnut" />
    <Block at={[1.77, 1.155, -2.88]} size={[3.51, 0.075, 0.79]} finish="limestone" />
    <Block at={[1.77, 1.51, -3.31]} size={[3.48, 0.73, 0.065]} finish="tile" />
    {[0.38, 1.08, 1.77, 2.46, 3.14].map((across, index) => <group key={across} position={[across, 0, 0]}>
      <Block at={[0, 0.68, -2.531]} size={[0.64, 0.8, 0.044]} finish={index === 2 ? 'charcoal' : 'wood'} />
      <Block at={[0.075, 0.95, -2.497]} size={[0.2, 0.026, 0.026]} finish="bronze" />
      <Block at={[0, 2.21, -3.06]} size={[0.65, 0.6, 0.45]} finish="cement" />
    </group>)}
    <Block at={[2.08, 0.69, -1.19]} size={[2.2, 0.9, 0.88]} finish="wood" />
    <Block at={[2.08, 1.166, -1.11]} size={[2.33, 0.08, 1.18]} finish="limestone" />
    <Tube at={[2.87, 1.31, -1.08]} size={[0.13, 0.23, 0.13]} finish="clay" />
    <Tube at={[0.62, 1.3, -2.99]} size={[0.026, 0.33, 0.026]} />
    <Block at={[0.62, 1.458, -2.89]} size={[0.05, 0.05, 0.22]} finish="bronze" />
    {[1.45, 2.6].map(across => <group key={across} position={[across, 0, -0.19]}>
      <Tube at={[0, 0.47, 0]} size={[0.037, 0.49, 0.037]} finish="charcoal" />
      <Tube at={[0, 0.735, 0]} size={[0.23, 0.1, 0.23]} finish="cloth" />
    </group>)}
    <Block at={[-0.92, 1.52, 2.56]} size={[0.12, 2.57, 1.42]} finish="plaster" />
    <Block at={[-0.92, 1.52, -2.54]} size={[0.12, 2.57, 1.57]} finish="plaster" />
    <Block at={[-2.95, 1.51, -1.56]} size={[1.52, 2.55, 0.12]} finish="plaster" />
    <Block at={[-1.24, 1.51, -1.56]} size={[0.72, 2.55, 0.12]} finish="plaster" />
    <Block at={[-2.52, 0.265, 0.73]} size={[2.07, 0.05, 2.12]} finish="cloth" />
    <Block at={[-2.53, 0.51, 0.16]} size={[1.43, 0.46, 2.07]} finish="walnut" round />
    <Block at={[-2.53, 0.78, 0.17]} size={[1.42, 0.26, 2.05]} finish="white" round />
    <Block at={[-2.53, 0.92, -0.89]} size={[1.65, 1.34, 0.17]} finish="green" round />
    <Block at={[-2.53, 0.921, 0.36]} size={[1.46, 0.12, 1.59]} finish="cloth" round />
    <Block at={[-2.53, 0.98, 0.89]} size={[1.49, 0.06, 0.41]} finish="clay" round />
    {[-2.89, -2.15].map(across => <Block key={across} at={[across, 0.991, -0.58]} size={[0.61, 0.16, 0.37]} finish="white" round />)}
    <Block at={[-3.48, 0.5, -0.56]} size={[0.37, 0.55, 0.49]} finish="wood" />
    <Tube at={[-3.48, 0.89, -0.56]} size={[0.035, 0.29, 0.035]} />
    <Tube at={[-3.48, 1.04, -0.56]} size={[0.13, 0.19, 0.13]} finish="amber" />
    <Block at={[-3.6, 1.81, 0.48]} size={[0.045, 0.72, 0.86]} finish="walnut" />
    <Block at={[-3.571, 1.81, 0.48]} size={[0.015, 0.63, 0.77]} finish="tile" />
    <Block at={[-3.56, 1.79, 0.48]} size={[0.014, 0.24, 0.37]} rotation={[0.27, 0, 0]} finish="clay" />
    <Block at={[-2.37, 0.255, -2.485]} size={[2.7, 0.054, 1.72]} finish="tile" />
    <Block at={[-2.71, 0.62, -3.03]} size={[1.72, 0.55, 0.61]} finish="wood" round />
    <Block at={[-2.71, 0.93, -3.024]} size={[1.8, 0.11, 0.67]} finish="limestone" round />
    <Tube at={[-2.72, 1.02, -2.95]} size={[0.2, 0.11, 0.16]} finish="white" />
    <Tube at={[-2.72, 1.016, -2.95]} size={[0.14, 0.117, 0.106]} finish="cement" />
    <Tube at={[-2.72, 1.09, -3.18]} size={[0.018, 0.27, 0.018]} />
    <Block at={[-2.72, 1.22, -3.115]} size={[0.04, 0.035, 0.15]} finish="bronze" />
    <Block at={[-2.7, 1.71, -3.29]} size={[1.26, 0.99, 0.047]} finish="bronze" round />
    <Block at={[-2.7, 1.71, -3.26]} size={[1.15, 0.87, 0.039]} finish="water" round />
    <Block at={[-2.7, 2.34, -3.15]} size={[0.75, 0.044, 0.065]} finish="amber" />
    <Plant at={[-3.3, 0.99, -3.025]} scale={0.48} />
    <pointLight color="#ffe2ae" intensity={24} distance={6} position={[1.9, 2.46, 1.68]} />
    <pointLight color="#ffcb91" intensity={14} distance={4} position={[1.9, 2.62, -2.11]} />
    <pointLight color="#ffdab0" intensity={10} distance={4} position={[-2.4, 2.51, -0.58]} />
    <pointLight color="#ffe4ba" intensity={8} distance={3} position={[-2.7, 2.28, -2.73]} />
  </group>;
}
