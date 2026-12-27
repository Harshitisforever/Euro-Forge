"use client";

import { useGLTF } from "@react-three/drei";
import { useMemo } from "react";
import type { ThreeElements } from "@react-three/fiber";
import type { Group } from "three";

export function ModelLoader({ url, variant, ...props }: { url: string; variant?: string } & ThreeElements["group"]) {
  const { scene } = useGLTF(url);
  const model = useMemo(() => {
    const clone = (scene as Group).clone(true);
    if (variant) {
      clone.traverse((object) => {
        if (object.name.startsWith("Wrench_")) object.visible = object.name === variant;
      });
    }
    return clone;
  }, [scene, variant]);
  return <primitive object={model} {...props} />;
}
