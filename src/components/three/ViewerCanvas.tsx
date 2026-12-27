"use client";

import { Canvas } from "@react-three/fiber";
import { Center, OrbitControls } from "@react-three/drei";
import { Suspense, useEffect, useRef } from "react";
import type { ComponentRef } from "react";
import { EnvironmentLighting } from "@/components/three/EnvironmentLighting";
import { ModelLoader } from "@/components/three/ModelLoader";

export function ViewerCanvas({ modelUrl, resetToken, modelScale = 1.2, modelRotation = [0, 0, 0], modelVariant, transparent = false, autoRotate = false, enableZoom = true }: {
  modelUrl: string;
  resetToken: number;
  modelScale?: number;
  modelRotation?: [number, number, number];
  modelVariant?: string;
  transparent?: boolean;
  autoRotate?: boolean;
  enableZoom?: boolean;
}) {
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null);
  useEffect(() => {
    if (resetToken > 0) controls.current?.reset();
  }, [resetToken]);
  return <Canvas camera={{ position: [0, 0, 4], fov: 40 }} dpr={[1, 1.5]} frameloop={autoRotate ? "always" : "demand"} gl={{ alpha: transparent, antialias: true, powerPreference: "low-power" }}>
    {!transparent && <color attach="background" args={["#23201c"]} />}
    <ambientLight intensity={0.5} />
    <directionalLight color="#ffffff" intensity={3} position={[3, 4, 4]} />
    <directionalLight color="#d7282f" intensity={1.2} position={[-4, 1, -3]} />
    <Suspense fallback={null}>
      {modelVariant
        ? <Center><ModelLoader rotation={modelRotation} scale={modelScale} url={modelUrl} variant={modelVariant} /></Center>
        : <ModelLoader rotation={modelRotation} scale={modelScale} url={modelUrl} />}
      <EnvironmentLighting />
    </Suspense>
    <OrbitControls autoRotate={autoRotate} autoRotateSpeed={0.55} ref={controls} enableDamping enableZoom={enableZoom} makeDefault minDistance={2} maxDistance={8} />
  </Canvas>;
}
