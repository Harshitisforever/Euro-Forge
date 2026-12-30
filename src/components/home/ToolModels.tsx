"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type ComponentType, type MutableRefObject, type ReactNode } from "react";
import * as THREE from "three";
import type { ShowcaseTool } from "@/components/home/showcaseTools";
import { bentBar, hexBore, hexRim, holeLip, holePatch, loft, type Section } from "@/components/home/toolGeometry";

/** 0 to 1: how far the tool's own movement (sliding bar, bending joint) has played. */
type Action = MutableRefObject<number>;
type Vec3 = [number, number, number];

const steel = new THREE.MeshStandardMaterial({ color: "#e4e8ec", metalness: 1, roughness: 0.24, envMapIntensity: 1.5 });
const bore = new THREE.MeshStandardMaterial({ color: "#8d9298", metalness: 1, roughness: 0.42, envMapIntensity: 0.7, side: THREE.BackSide });
const dark = new THREE.MeshStandardMaterial({ color: "#0b0c0e", metalness: 0.4, roughness: 0.8 });
const grip = new THREE.MeshPhysicalMaterial({ color: "#0d8fa6", metalness: 0, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.35 });

const ALONG_X: Vec3 = [0, 0, -Math.PI / 2];
const range = (value: number, from: number, to: number) => THREE.MathUtils.smoothstep(value, from, to);

/** A skin of steel along Y with a hexagon socket cut into its top end. */
function SocketEnd({ sections, hole, depth = 0.3, hexOutside = false, ...place }: { sections: Section[]; hole: number; depth?: number; hexOutside?: boolean; position?: Vec3; rotation?: Vec3 }) {
  const [top, radius] = sections[sections.length - 1];
  const parts = useMemo(() => ({ skin: loft(sections), rim: hexRim(radius, hole, hexOutside), walls: hexBore(hole, depth) }), [sections, radius, hole, depth, hexOutside]);
  return <group {...place}>
    <mesh castShadow geometry={parts.skin} material={steel} />
    <mesh geometry={parts.rim} material={steel} position={[0, top, 0]} />
    <mesh geometry={parts.walls} material={bore} position={[0, top, 0]} />
    <mesh material={dark} position={[0, top - depth, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[hole, 32]} /></mesh>
  </group>;
}

/** Plain turned part, closed at both ends. */
function Turned({ sections, material = steel, fillet, ...place }: { sections: Section[]; material?: THREE.Material; fillet?: number; position?: Vec3; rotation?: Vec3 }) {
  const geometry = useMemo(() => {
    const first = sections[0];
    const last = sections[sections.length - 1];
    return loft([[first[0], 0.0001], ...sections, [last[0], 0.0001]], fillet);
  }, [sections, fillet]);
  return <mesh castShadow geometry={geometry} material={material} {...place} />;
}

/** Opening drilled straight through a tube, seen on both sides. */
function ThroughHole({ tube, radius, y, turn = 0 }: { tube: number; radius: number; y: number; turn?: number }) {
  const parts = useMemo(() => ({ patch: holePatch(tube, radius), lip: holeLip(tube, radius) }), [tube, radius]);
  return <group position={[0, y, 0]} rotation={[0, turn, 0]}>
    {[0, Math.PI].map((side) => <group key={side} rotation={[0, side, 0]}>
      <mesh geometry={parts.patch} material={dark} />
      <mesh geometry={parts.lip} material={steel} />
    </group>)}
  </group>;
}

function Bar({ points, radius, bend, material = steel }: { points: Vec3[]; radius: number; bend: number; material?: THREE.Material }) {
  const geometry = useMemo(() => bentBar(points, radius, bend), [points, radius, bend]);
  return <mesh castShadow geometry={geometry} material={material} />;
}

/** Moves a child group from one spot to another as the action plays. */
function Slide({ action, from, to, start = 0, end = 1, children }: { action: Action; from: Vec3; to: Vec3; start?: number; end?: number; children: ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const ends = useMemo(() => [new THREE.Vector3(...from), new THREE.Vector3(...to)], [from, to]);
  useFrame(() => { group.current?.position.lerpVectors(ends[0], ends[1], range(action.current, start, end)); });
  return <group ref={group}>{children}</group>;
}

/* ---------- EF 104 cross wheel wrench ---------- */
const crossHeads = [0.17, 0.19, 0.21, 0.23].map((r) => ({
  hole: r * 0.72,
  sections: [[1.18, 0.068], [1.27, r * 0.9], [1.34, r], [1.64, r], [1.67, r * 0.94]] as Section[],
}));
const crossRod: Section[] = [[-1.3, 0.068], [1.3, 0.068]];

function CrossWheel() {
  return <group>
    <Turned rotation={[Math.PI / 2, 0, 0]} sections={crossRod} />
    <Turned rotation={ALONG_X} sections={crossRod} />
    <mesh castShadow material={steel} scale={[1, 0.8, 1]}><sphereGeometry args={[0.115, 32, 32]} /></mesh>
    {crossHeads.map((head, index) => <group key={head.hole} rotation={[0, (index * Math.PI) / 2, 0]}>
      <SocketEnd hole={head.hole} rotation={ALONG_X} sections={head.sections} />
    </group>)}
  </group>;
}

/* ---------- EF 100 heavy duty wheel nut wrench, with tommy bar ---------- */
const nutHead: Section[] = [[-0.01, 0.125], [0.95, 0.125], [1.03, 0.19], [1.28, 0.2], [1.36, 0.265], [1.76, 0.265], [1.79, 0.25]];
const tommyBar: Section[] = [[-0.92, 0.068], [-0.89, 0.082], [0.89, 0.082], [0.92, 0.068]];
const tommyFrom: Vec3 = [1.16, -0.75, 0];
const tommyTo: Vec3 = [1.16, -0.3, 0];

function WheelNut({ action }: { action: Action }) {
  return <group>
    <group rotation={ALONG_X}>
      <SocketEnd hole={0.19} sections={nutHead} />
      <SocketEnd hole={0.175} rotation={[Math.PI, 0, 0]} sections={nutHead} />
      <ThroughHole radius={0.098} tube={0.196} turn={Math.PI / 2} y={1.16} />
      <ThroughHole radius={0.098} tube={0.196} turn={0} y={-1.16} />
    </group>
    <Slide action={action} from={tommyFrom} to={tommyTo}><Turned sections={tommyBar} /></Slide>
  </group>;
}

/* ---------- EF 106 angle socket wrench ---------- */
const anglePath: Vec3[] = [[0.6, 0, 0], [-1.35, 0, 0], [-1.35, -0.5, 0]];
const angleShaft: Section[] = [[-1.05, 0.12], [-0.98, 0.155], [0.5, 0.155], [0.62, 0.205], [1.16, 0.205], [1.24, 0.25], [1.62, 0.25], [1.65, 0.235]];
const angleHead: Section[] = [[0.3, 0.12], [0.42, 0.235], [0.5, 0.25], [0.8, 0.25], [0.83, 0.235]];

function AngleSocket() {
  return <group position={[0, 0.2, 0]}>
    <Bar bend={0.34} points={anglePath} radius={0.125} />
    <SocketEnd hole={0.18} rotation={ALONG_X} sections={angleShaft} />
    <SocketEnd hole={0.18} position={[-1.35, 0, 0]} rotation={[Math.PI, 0, 0]} sections={angleHead} />
  </group>;
}

/* ---------- EF 108 L-shape spanner ---------- */
const lPath: Vec3[] = [[1.7, 0, 0], [-1.2, 0, 0], [-1.45, -0.62, 0]];
const lHead: Section[] = [[-0.12, 0.09], [0, 0.13], [0.09, 0.215], [0.47, 0.215], [0.5, 0.2]];
const lTip: Section[] = [[-0.02, 0.09], [0.03, 0.09], [0.06, 0.07]];

function LShape() {
  return <group position={[0, 0.2, 0]}>
    <Bar bend={0.3} points={lPath} radius={0.09} />
    <Turned position={[1.7, 0, 0]} rotation={ALONG_X} sections={lTip} fillet={0.01} />
    <SocketEnd hole={0.155} position={[-1.42, -0.55, 0]} rotation={[0, 0, Math.PI - Math.atan2(0.25, 0.62)]} sections={lHead} />
  </group>;
}

/* ---------- EF 111 tubular box spanner, with stepped tommy bar ---------- */
const boxEnd: Section[] = [[-0.01, 0.25], [0.95, 0.25], [1.2, 0.3, 1], [1.7, 0.3, 1]];
const boxBar: Section[] = [[-1.05, 0.085], [-1.02, 0.1], [0.55, 0.1], [0.57, 0.07], [0.9, 0.07], [0.92, 0.045], [1.15, 0.045], [1.17, 0.035]];
const boxFrom: Vec3 = [0.62, -0.75, 0];
const boxTo: Vec3 = [0.62, -0.2, 0];

function TubularBox({ action }: { action: Action }) {
  return <group>
    <group rotation={ALONG_X}>
      <SocketEnd depth={0.6} hexOutside hole={0.262} sections={boxEnd} />
      <SocketEnd depth={0.6} hexOutside hole={0.262} rotation={[Math.PI, 0, 0]} sections={boxEnd} />
      <ThroughHole radius={0.12} tube={0.25} turn={Math.PI / 2} y={0.62} />
      <ThroughHole radius={0.12} tube={0.25} turn={0} y={-0.62} />
    </group>
    <Slide action={action} from={boxFrom} to={boxTo}><Turned fillet={0.012} sections={boxBar} /></Slide>
  </group>;
}

/* ---------- EF 113 spark plug spanner with swivel handle ---------- */
const plugHandle: Section[] = [[-0.72, 0.07], [-0.68, 0.115], [0, 0.125], [0.68, 0.115], [0.72, 0.07]];
const plugStem: Section[] = [[0, 0.125], [1.2, 0.112], [1.23, 0.095]];
const plugFerrule: Section[] = [[1.15, 0.075], [1.36, 0.075], [1.42, 0.11], [1.62, 0.11], [1.64, 0.1]];
const plugSocket: Section[] = [[0.2, 0.12], [0.24, 0.135], [0.42, 0.14], [0.6, 0.24], [1.18, 0.24], [1.21, 0.225]];
const pin: Section[] = [[-0.135, 0.035], [-0.12, 0.045], [0.12, 0.045], [0.135, 0.035]];

function SparkPlug({ action }: { action: Action }) {
  const joint = useRef<THREE.Group>(null);
  useFrame(() => { if (joint.current) joint.current.rotation.z = -0.85 * range(action.current, 0, 1); });
  return <group position={[-1.5, 0.15, 0]}>
    <Turned material={grip} sections={plugHandle} />
    <group rotation={ALONG_X}>
      <Turned material={grip} sections={plugStem} />
      <Turned sections={plugFerrule} />
      {[-0.075, 0.075].map((z) => <mesh castShadow key={z} material={steel} position={[0, 1.72, z]}><boxGeometry args={[0.15, 0.26, 0.045]} /></mesh>)}
    </group>
    <group position={[1.78, 0, 0]} ref={joint}>
      <Turned fillet={0.01} rotation={[Math.PI / 2, 0, 0]} sections={pin} />
      <mesh castShadow material={steel} position={[0.11, 0, 0]}><boxGeometry args={[0.3, 0.13, 0.095]} /></mesh>
      <SocketEnd hole={0.18} rotation={ALONG_X} sections={plugSocket} />
    </group>
  </group>;
}

/* ---------- EF 116 sliding T-bar, with EF 120 socket ---------- */
const tBar: Section[] = [[-1.7, 0.08], [-1.67, 0.1], [-1.52, 0.1], [-1.5, 0.075], [-1.45, 0.075], [-1.43, 0.1], [1.43, 0.1], [1.45, 0.075], [1.5, 0.075], [1.52, 0.1], [1.67, 0.1], [1.7, 0.08]];
const tHead: Section[] = [[-0.24, 0.15], [-0.2, 0.18], [0.2, 0.18], [0.24, 0.15]];
const tSocket: Section[] = [[0, 0.17], [0.03, 0.19], [0.24, 0.19], [0.3, 0.27], [0.68, 0.27], [0.71, 0.255]];
const headFrom: Vec3 = [0, 0, 0];
const headTo: Vec3 = [-0.95, 0, 0];
const socketFrom: Vec3 = [0, -0.85, 0];
const socketTo: Vec3 = [0, -0.27, 0];

function SlidingTBar({ action }: { action: Action }) {
  return <group position={[0, 0.35, 0]}>
    <Turned fillet={0.012} rotation={ALONG_X} sections={tBar} />
    <Slide action={action} end={0.5} from={headFrom} to={headTo}>
      <Turned sections={tHead} />
      <mesh castShadow material={steel} position={[0, -0.36, 0]}><boxGeometry args={[0.19, 0.26, 0.19]} /></mesh>
      <mesh material={steel} position={[0, -0.39, 0.09]}><sphereGeometry args={[0.035, 20, 20]} /></mesh>
      <Slide action={action} from={socketFrom} start={0.45} to={socketTo}>
        <SocketEnd hole={0.2} rotation={[Math.PI, 0, 0]} sections={tSocket} />
        <mesh material={dark} position={[0, -0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.17, 40]} /></mesh>
      </Slide>
    </Slide>
  </group>;
}

type Pose = {
  Model: ComponentType<{ action: Action }>;
  /** Rotation [x, y, z] when the tool arrives and when it leaves. */
  from: Vec3;
  to: Vec3;
  /** Flat tools (the cross) keep their pose on narrow screens; long ones stand up diagonally. */
  long: boolean;
  size?: number;
};

export const toolPoses: Record<ShowcaseTool["id"], Pose> = {
  cross: { Model: CrossWheel, from: [0.2, 0, 0], to: [0.5, Math.PI * 0.8, 0], long: false, size: 0.9 },
  "wheel-nut": { Model: WheelNut, from: [0.7, -0.75, 0.2], to: [0.25, 0.55, 0.12], long: true },
  angle: { Model: AngleSocket, from: [-0.7, -0.8, 0.22], to: [0.35, 0.6, 0.1], long: true },
  "l-shape": { Model: LShape, from: [-0.8, 0.7, 0.25], to: [0.3, -0.55, 0.12], long: true },
  tubular: { Model: TubularBox, from: [0.9, -0.85, 0.2], to: [0.3, 0.6, 0.1], long: true },
  "spark-plug": { Model: SparkPlug, from: [0.5, -0.8, 0.15], to: [0.1, 0.4, 0.1], long: true },
  "t-bar": { Model: SlidingTBar, from: [-0.55, 0.6, 0.12], to: [-0.4, -0.5, 0.06], long: true },
};
