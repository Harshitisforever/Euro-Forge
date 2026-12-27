"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";

const ARM_LENGTH = 1.55;
const SOCKETS = [0.17, 0.19, 0.215, 0.24];

function Socket({ angle, radius, chrome, dark }: { angle: number; radius: number; chrome: THREE.Material; dark: THREE.Material }) {
  const x = Math.cos(angle) * ARM_LENGTH;
  const z = Math.sin(angle) * ARM_LENGTH;
  return <group position={[x, 0, z]} rotation={[0, -angle, Math.PI / 2]}>
    <mesh castShadow material={chrome}><cylinderGeometry args={[radius, radius, 0.34, 6]} /></mesh>
    <mesh material={chrome} position={[0, 0.2, 0]}><cylinderGeometry args={[radius * 0.92, radius, 0.06, 6]} /></mesh>
    <mesh material={dark} position={[0, 0.231, 0]}><cylinderGeometry args={[radius * 0.62, radius * 0.62, 0.01, 6]} /></mesh>
  </group>;
}

function CrossWrench({ progress, pointer }: { progress: MutableRefObject<number>; pointer: MutableRefObject<{ x: number; y: number }> }) {
  const group = useRef<THREE.Group>(null);
  const fit = useThree((state) => Math.min(1, state.viewport.width / 3.9));
  const chrome = useMemo(() => new THREE.MeshStandardMaterial({ color: "#eef1f4", metalness: 1, roughness: 0.22, envMapIntensity: 1.6 }), []);
  const dark = useMemo(() => new THREE.MeshStandardMaterial({ color: "#121316", metalness: 0.6, roughness: 0.6 }), []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const p = progress.current;
    const targetY = p * Math.PI * 1.6 + pointer.current.x * 0.25 + state.clock.elapsedTime * 0.06;
    const targetX = 0.5 - p * 0.75 + pointer.current.y * 0.12;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 4, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 4, delta);
    const scale = THREE.MathUtils.lerp(0.82, 1.08, Math.min(p * 1.6, 1)) * fit;
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, scale, 4, delta));
  });

  return <group ref={group}>
    <mesh castShadow material={chrome} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.075, 0.075, ARM_LENGTH * 2, 32]} /></mesh>
    <mesh castShadow material={chrome} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.075, 0.075, ARM_LENGTH * 2, 32]} /></mesh>
    <mesh castShadow material={chrome}><sphereGeometry args={[0.16, 32, 32]} /></mesh>
    {SOCKETS.map((radius, index) => <Socket angle={(index * Math.PI) / 2} chrome={chrome} dark={dark} key={radius} radius={radius} />)}
  </group>;
}

export function WrenchScene({ progress, pointer, active }: { progress: MutableRefObject<number>; pointer: MutableRefObject<{ x: number; y: number }>; active: boolean }) {
  return <Canvas camera={{ position: [0, 1.6, 5.6], fov: 38 }} dpr={[1, 1.75]} frameloop={active ? "always" : "demand"} gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }} shadows>
    <ambientLight intensity={0.25} />
    <directionalLight castShadow intensity={2.2} position={[3, 5, 4]} />
    <pointLight color="#d7282f" intensity={18} position={[-3, -0.5, -2]} />
    <group position={[0, -0.35, 0]}><CrossWrench pointer={pointer} progress={progress} /></group>
    <ContactShadows blur={2.6} far={3} opacity={0.55} position={[0, -1.45, 0]} scale={9} />
    <Environment resolution={256}>
      <Lightformer form="rect" intensity={3} position={[0, 4, 2]} rotation-x={Math.PI / 2} scale={[8, 2, 1]} />
      <Lightformer form="rect" intensity={1.6} position={[-4, 1, 1]} rotation-y={Math.PI / 2} scale={[4, 2, 1]} />
      <Lightformer form="rect" intensity={1.2} position={[4, 0.5, -1]} rotation-y={-Math.PI / 2} scale={[4, 1.5, 1]} />
      <Lightformer form="rect" intensity={2.2} position={[0, 1, 6]} scale={[6, 3, 1]} />
      <Lightformer form="rect" intensity={1.4} position={[0, -3, 1]} rotation-x={-Math.PI / 2} scale={[6, 2, 1]} />
      <Lightformer color="#d7282f" form="ring" intensity={2.5} position={[0, -2, -4]} scale={3} />
    </Environment>
  </Canvas>;
}
