"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { useEffect, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { showcaseTools, type ShowcaseTool } from "@/components/home/showcaseTools";
import { toolPoses } from "@/components/home/ToolModels";

type SceneProps = {
  /** Scroll progress through the whole section, 0 to 1. */
  progress: MutableRefObject<number>;
  pointer: MutableRefObject<{ x: number; y: number }>;
  active: boolean;
  /** Reduced motion: show one posed tool at a time, with no travel or drift. */
  still: boolean;
  index: number;
};

const COUNT = showcaseTools.length;
/** Share of a tool's scroll range spent arriving, and again leaving. */
const EDGE = 0.2;
const { clamp, damp, lerp, smoothstep } = THREE.MathUtils;

function Tool({ id, order, stage, pointer, still }: { id: ShowcaseTool["id"]; order: number; stage: MutableRefObject<number> } & Pick<SceneProps, "pointer" | "still">) {
  const group = useRef<THREE.Group>(null);
  // Starts finished when still: that mode draws a single frame, so it cannot catch up.
  const action = useRef(still ? 1 : 0);
  const { Model, from, to, long, size = 1 } = toolPoses[id];

  useFrame((state) => {
    const g = group.current;
    if (!g) return;
    const { width, height } = state.viewport;
    const t = stage.current - order;
    const arriving = order === 0 ? 0 : 1 - clamp(t / EDGE, 0, 1);
    const leaving = order === COUNT - 1 ? 0 : clamp((t - 1 + EDGE) / EDGE, 0, 1);
    g.visible = still ? Math.floor(stage.current) === order : arriving < 1 && leaving < 1;
    if (!g.visible) return;

    const turn = clamp(t, 0, 1);
    action.current = still ? 1 : smoothstep(t, 0.3, 0.72);
    const portrait = width / height < 0.85;
    const fit = Math.min(1, width / (portrait && long ? 3.3 : 3.9));
    const travel = width * 0.5 + 1.9 * fit;
    const drift = still ? 0 : Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
    const look = still ? { x: 0, y: 0 } : pointer.current;

    g.position.x = (arriving ** 2 - leaving ** 2) * travel;
    g.rotation.set(
      lerp(from[0], to[0], turn) + look.y * 0.1,
      lerp(from[1], to[1], turn) + look.x * 0.18 + drift,
      lerp(from[2], to[2], turn) + (portrait && long ? 0.8 : 0),
    );
    g.scale.setScalar(fit * size * lerp(0.86, 0.96, turn));
  });

  return <group ref={group} visible={false}><Model action={action} /></group>;
}

function Stage({ progress, pointer, still, index }: Omit<SceneProps, "active">) {
  const stage = useRef(0);
  const look = useRef({ x: 0, y: 0 });
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => { invalidate(); }, [index, still, invalidate]);

  // Mounted before the tools, so every tool reads this frame's smoothed values.
  useFrame((_, delta) => {
    stage.current = still ? index + 0.6 : damp(stage.current, progress.current * COUNT, 7, delta);
    look.current.x = damp(look.current.x, pointer.current.x, 4, delta);
    look.current.y = damp(look.current.y, pointer.current.y, 4, delta);
  }, -1);

  return <>{showcaseTools.map((tool, order) => <Tool id={tool.id} key={tool.id} order={order} pointer={look} stage={stage} still={still} />)}</>;
}

export function ToolScene({ active, ...stage }: SceneProps) {
  return <Canvas camera={{ position: [0, 1.6, 5.6], fov: 38 }} dpr={[1, 1.75]} frameloop={active ? "always" : "demand"} gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }} shadows>
    <ambientLight intensity={0.25} />
    <directionalLight castShadow intensity={2.2} position={[3, 5, 4]} />
    <pointLight color="#d7282f" intensity={18} position={[-3, -0.5, -2]} />
    <group position={[0, -0.48, 0]}><Stage {...stage} /></group>
    <ContactShadows blur={2.6} far={3} opacity={0.55} position={[0, -1.6, 0]} scale={9} />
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
