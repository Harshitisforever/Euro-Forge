"use client";

import { ContactShadows, Environment } from "@react-three/drei";

export function EnvironmentLighting() {
  return <>
    <Environment preset="studio" />
    <ContactShadows position={[0, -1.2, 0]} opacity={0.45} scale={8} blur={2.2} far={3} />
  </>;
}
